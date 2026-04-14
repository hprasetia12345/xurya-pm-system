const { pool } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads/projects');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept common document formats
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|xls|xlsx|ppt|pptx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only documents and images are allowed.'));
    }
  }
});

// Get project phases with documents
const getProjectPhases = async (req, res) => {
  try {
    const { projectId } = req.params;
    const user = req.user;

    // Check if user has access to this project
    let accessQuery = 'SELECT id FROM projects WHERE id = ?';
    let accessParams = [projectId];
    
    if (user.role !== 'super_admin') {
      if (user.role === 'project_manager') {
        accessQuery += ' AND project_manager_id = ?';
        accessParams.push(user.id);
      } else {
        accessQuery += ' AND id IN (SELECT DISTINCT project_id FROM tasks WHERE assignee_id = ?)';
        accessParams.push(user.id);
      }
    }

    const [accessCheck] = await pool.execute(accessQuery, accessParams);
    if (accessCheck.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found or access denied'
      });
    }

    // Get project phases
    const [phases] = await pool.execute(`
      SELECT * FROM project_phases 
      WHERE project_id = ? 
      ORDER BY phase_order ASC
    `, [projectId]);

    // Get phase documents
    const [documents] = await pool.execute(`
      SELECT pd.*, u.first_name, u.last_name
      FROM phase_documents pd
      LEFT JOIN users_profile u ON pd.uploaded_by = u.id
      WHERE pd.project_id = ?
      ORDER BY pd.phase_id, pd.document_name
    `, [projectId]);

    // Group documents by phase
    const documentsByPhase = {};
    documents.forEach(doc => {
      if (!documentsByPhase[doc.phase_id]) {
        documentsByPhase[doc.phase_id] = [];
      }
      documentsByPhase[doc.phase_id].push(doc);
    });

    // Phase name to ID mapping
    const phaseNameToId = {
      'Sales Lead': 'sales_lead',
      'Sales Pitch': 'sales_pitch',
      'Feasibility Study': 'feasibility_study',
      'Negotiation': 'negotiation',
      'Due Diligence': 'due_diligence',
      'DED': 'ded',
      'Construction': 'construction',
      'Commercial/BAST': 'commercial'
    };

    // Combine phases with documents and add phase_id
    const phasesWithDocuments = phases.map(phase => {
      const phaseId = phaseNameToId[phase.phase_name] || phase.phase_name.toLowerCase().replace(/[^a-z0-9]/g, '_');
      return {
        ...phase,
        id: phaseId,
        documents: documentsByPhase[phaseId] || []
      };
    });

    res.json({
      success: true,
      data: phasesWithDocuments
    });

  } catch (error) {
    console.error('Get project phases error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update project phase status
const updateProjectPhase = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { phaseId, status } = req.body;
    const user = req.user;

    // Validate status
    const validStatuses = ['pending', 'active', 'completed', 'on_hold'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value'
      });
    }

    // Check access
    const [accessCheck] = await pool.execute(`
      SELECT p.id, p.project_manager_id, p.current_phase
      FROM projects p
      WHERE p.id = ?
      ${user.role !== 'super_admin' ? 
        user.role === 'project_manager' ? 'AND p.project_manager_id = ?' : 
        'AND p.id IN (SELECT DISTINCT project_id FROM tasks WHERE assignee_id = ?)' : ''}
    `, user.role !== 'super_admin' ? [projectId, user.id] : [projectId]);

    if (accessCheck.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found or access denied'
      });
    }

    const project = accessCheck[0];

    // Check if user can update phase
    const canUpdate = user.role === 'super_admin' || 
                     (user.role === 'project_manager' && project.project_manager_id === user.id);

    if (!canUpdate) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions to update project phase'
      });
    }

    // Validate phase progression
    if (status === 'completed') {
      // Check if all required documents are uploaded
      const [requiredDocs] = await pool.execute(`
        SELECT COUNT(*) as total, SUM(CASE WHEN pd.uploaded_at IS NOT NULL THEN 1 ELSE 0 END) as uploaded
        FROM phase_requirements pr
        LEFT JOIN phase_documents pd ON pr.phase_id = pd.phase_id AND pr.document_name = pd.document_name AND pd.project_id = ?
        WHERE pr.phase_id = ?
      `, [projectId, phaseId]);

      const reqDocs = requiredDocs[0];
      if (reqDocs.total > reqDocs.uploaded) {
        return res.status(400).json({
          success: false,
          message: `Cannot complete phase. ${reqDocs.total - reqDocs.uploaded} required documents are missing.`
        });
      }
    }

    // Update phase status
    await pool.execute(`
      UPDATE project_phases 
      SET status = ?, 
          updated_at = CURRENT_TIMESTAMP,
          ${status === 'completed' ? 'completed_at = CURRENT_TIMESTAMP,' : ''}
          ${status === 'active' ? 'started_at = CURRENT_TIMESTAMP,' : ''}
          updated_by = ?
      WHERE project_id = ? AND id = ?
    `, [status, user.id, projectId, phaseId]);

    // Update project current phase if needed
    if (status === 'completed') {
      // Find next phase
      const [nextPhase] = await pool.execute(`
        SELECT id FROM project_phases 
        WHERE project_id = ? AND phase_order = (
          SELECT phase_order + 1 FROM project_phases 
          WHERE project_id = ? AND id = ?
        )
      `, [projectId, projectId, phaseId]);

      if (nextPhase.length > 0) {
        await pool.execute(`
          UPDATE project_phases 
          SET status = 'active', started_at = CURRENT_TIMESTAMP, updated_by = ?
          WHERE project_id = ? AND id = ?
        `, [user.id, projectId, nextPhase[0].id]);

        // Update project current phase
        await pool.execute(`
          UPDATE projects 
          SET current_phase = ?, updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `, [nextPhase[0].id, projectId]);
      }
    }

    // Log activity
    await pool.execute(`
      INSERT INTO activity_log (user_id, project_id, action, entity_type, created_at)
      VALUES (?, ?, 'phase_updated', 'project_phase', CURRENT_TIMESTAMP)
    `, [user.id, projectId]);

    res.json({
      success: true,
      message: 'Project phase updated successfully'
    });

  } catch (error) {
    console.error('Update project phase error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Approve project phase (Manager roles only)
const approveProjectPhase = async (req, res) => {
  try {
    const { projectId, phaseId } = req.params;
    const user = req.user;

    // Check if user has permission to approve phases (M1/M2 and above)
    const allowedRoles = ['super_admin', 'project_manager', 'head_of_project', 'vp'];
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions to approve phases'
      });
    }

    // Get current phase
    const [currentPhase] = await pool.execute(`
      SELECT * FROM project_phases 
      WHERE project_id = ? AND id = ?
    `, [projectId, phaseId]);

    if (currentPhase.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Phase not found'
      });
    }

    // Check if phase is already completed
    if (currentPhase[0].status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Phase is already completed'
      });
    }

    // Check if all required documents are uploaded
    const [requiredDocs] = await pool.execute(`
      SELECT COUNT(*) as required_count FROM phase_requirements 
      WHERE phase_id = ?
    `, [phaseId]);

    const [uploadedDocs] = await pool.execute(`
      SELECT COUNT(*) as uploaded_count FROM phase_documents 
      WHERE project_id = ? AND phase_id = ?
    `, [projectId, phaseId]);

    if (uploadedDocs[0].uploaded_count < requiredDocs[0].required_count) {
      return res.status(400).json({
        success: false,
        message: 'Cannot approve phase. All required documents must be uploaded first.'
      });
    }

    // Start transaction
    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // Mark current phase as completed
      await connection.execute(`
        UPDATE project_phases 
        SET status = 'completed', completed_at = CURRENT_TIMESTAMP, updated_by = ?
        WHERE project_id = ? AND id = ?
      `, [user.id, projectId, phaseId]);

      // Get next phase
      const phaseOrder = ['sales_lead', 'sales_pitch', 'feasibility_study', 'negotiation', 'due_diligence', 'ded', 'construction', 'commercial'];
      const currentPhaseIndex = phaseOrder.indexOf(phaseId);
      
      if (currentPhaseIndex < phaseOrder.length - 1) {
        const nextPhaseId = phaseOrder[currentPhaseIndex + 1];
        
        // Activate next phase
        await connection.execute(`
          UPDATE project_phases 
          SET status = 'active', started_at = CURRENT_TIMESTAMP, updated_by = ?
          WHERE project_id = ? AND id = ?
        `, [user.id, projectId, nextPhaseId]);

        // Update project current phase
        await connection.execute(`
          UPDATE projects 
          SET current_phase = ?, updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `, [nextPhaseId, projectId]);
      } else {
        // Project is complete
        await connection.execute(`
          UPDATE projects 
          SET status = 'completed', updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `, [projectId]);
      }

      // Log activity
      await connection.execute(`
        INSERT INTO activity_log (user_id, project_id, action, entity_type, description, created_at)
        VALUES (?, ?, 'phase_approved', 'project_phase', ?, CURRENT_TIMESTAMP)
      `, [user.id, projectId, `Approved phase: ${phaseId}`]);

      await connection.commit();

      res.json({
        success: true,
        message: 'Phase approved successfully'
      });

    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      await connection.release();
    }

  } catch (error) {
    console.error('Approve project phase error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Upload phase document
const uploadPhaseDocument = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { phaseId, documentName } = req.body;
    const user = req.user;
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    // Check access
    const [accessCheck] = await pool.execute(`
      SELECT p.id, p.project_manager_id
      FROM projects p
      WHERE p.id = ?
      ${user.role !== 'super_admin' ? 
        user.role === 'project_manager' ? 'AND p.project_manager_id = ?' : 
        'AND p.id IN (SELECT DISTINCT project_id FROM tasks WHERE assignee_id = ?)' : ''}
    `, user.role !== 'super_admin' ? [projectId, user.id] : [projectId]);

    if (accessCheck.length === 0) {
      // Clean up uploaded file
      fs.unlinkSync(file.path);
      return res.status(404).json({
        success: false,
        message: 'Project not found or access denied'
      });
    }

    const project = accessCheck[0];
    const canUpload = user.role === 'super_admin' || 
                     (user.role === 'project_manager' && project.project_manager_id === user.id);

    if (!canUpload) {
      // Clean up uploaded file
      fs.unlinkSync(file.path);
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions to upload documents'
      });
    }

    // Check if document is required for this phase
    const [requiredCheck] = await pool.execute(`
      SELECT * FROM phase_requirements 
      WHERE phase_id = ? AND document_name = ?
    `, [phaseId, documentName]);

    if (requiredCheck.length === 0) {
      // Clean up uploaded file
      fs.unlinkSync(file.path);
      return res.status(400).json({
        success: false,
        message: 'Document is not required for this phase'
      });
    }

    // Insert or update document
    const [existingDoc] = await pool.execute(`
      SELECT id FROM phase_documents 
      WHERE project_id = ? AND phase_id = ? AND document_name = ?
    `, [projectId, phaseId, documentName]);

    if (existingDoc.length > 0) {
      // Update existing document
      await pool.execute(`
        UPDATE phase_documents 
        SET file_name = ?, file_path = ?, file_size = ?, file_type = ?, uploaded_at = CURRENT_TIMESTAMP, uploaded_by = ?
        WHERE project_id = ? AND phase_id = ? AND document_name = ?
      `, [file.originalname, file.path, file.size, file.mimetype, user.id, projectId, phaseId, documentName]);
    } else {
      // Insert new document
      await pool.execute(`
        INSERT INTO phase_documents 
        (project_id, phase_id, document_name, file_name, file_path, file_size, file_type, uploaded_by, uploaded_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      `, [projectId, phaseId, documentName, file.originalname, file.path, file.size, file.mimetype, user.id]);
    }

    // Log activity
    await pool.execute(`
      INSERT INTO activity_log (user_id, project_id, action, entity_type, created_at)
      VALUES (?, ?, 'document_uploaded', 'phase_document', CURRENT_TIMESTAMP)
    `, [user.id, projectId]);

    res.json({
      success: true,
      message: 'Document uploaded successfully',
      data: {
        fileUrl: `/uploads/projects/${file.filename}`,
        fileName: file.originalname,
        fileSize: file.size
      }
    });

  } catch (error) {
    console.error('Upload phase document error:', error);
    
    // Clean up uploaded file if error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get phase document
const getPhaseDocument = async (req, res) => {
  try {
    const { projectId, documentId } = req.params;
    const user = req.user;

    // Check access
    const [accessCheck] = await pool.execute(`
      SELECT p.id
      FROM projects p
      WHERE p.id = ?
      ${user.role !== 'super_admin' ? 
        user.role === 'project_manager' ? 'AND p.project_manager_id = ?' : 
        'AND p.id IN (SELECT DISTINCT project_id FROM tasks WHERE assignee_id = ?)' : ''}
    `, user.role !== 'super_admin' ? [projectId, user.id] : [projectId]);

    if (accessCheck.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found or access denied'
      });
    }

    // Get document
    const [document] = await pool.execute(`
      SELECT * FROM phase_documents 
      WHERE id = ? AND project_id = ?
    `, [documentId, projectId]);

    if (document.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }

    const doc = document[0];

    // Check if file exists
    if (!fs.existsSync(doc.file_path)) {
      return res.status(404).json({
        success: false,
        message: 'File not found on server'
      });
    }

    // Send file
    res.sendFile(path.resolve(doc.file_path));

  } catch (error) {
    console.error('Get phase document error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Initialize project phases and requirements
const initializeProjectPhases = async (projectId) => {
  try {
    // Define 8 project phases
    const phases = [
      { id: 'sales_lead', name: 'Sales Lead', description: 'Initial lead identification and qualification', order: 1 },
      { id: 'sales_pitch', name: 'Sales Pitch', description: 'Presentation and proposal to potential customer', order: 2 },
      { id: 'feasibility_study', name: 'Feasibility Study', description: 'Technical and financial feasibility analysis', order: 3 },
      { id: 'negotiation', name: 'Negotiation', description: 'Contract negotiation and agreement finalization', order: 4 },
      { id: 'due_diligence', name: 'Due Diligence', description: 'Comprehensive due diligence and legal review', order: 5 },
      { id: 'ded', name: 'DED', description: 'Detailed Engineering Design development', order: 6 },
      { id: 'construction', name: 'Construction', description: 'Physical construction and installation', order: 7 },
      { id: 'commercial', name: 'Commercial', description: 'Commercial operation and maintenance', order: 8 }
    ];

    // Insert phases
    for (const phase of phases) {
      await pool.execute(`
        INSERT IGNORE INTO project_phases (project_id, id, phase_name, description, phase_order, status)
        VALUES (?, ?, ?, ?, ?, 'pending')
      `, [projectId, phase.id, phase.name, phase.description, phase.order]);
    }

    // Define required documents for each phase
    const requirements = [
      // Sales Lead
      { phaseId: 'sales_lead', documents: ['Lead Qualification Form', 'Initial Contact Report', 'Customer Requirements Document'] },
      
      // Sales Pitch
      { phaseId: 'sales_pitch', documents: ['Sales Presentation', 'Technical Proposal', 'Commercial Proposal', 'Preliminary BOQ'] },
      
      // Feasibility Study
      { phaseId: 'feasibility_study', documents: ['Feasibility Study Report', 'Site Assessment Report', 'Technical Feasibility Analysis', 'Financial Analysis', 'Risk Assessment'] },
      
      // Negotiation
      { phaseId: 'negotiation', documents: ['Negotiation Minutes', 'Term Sheet', 'Draft Contract', 'Commercial Terms Agreement'] },
      
      // Due Diligence
      { phaseId: 'due_diligence', documents: ['Due Diligence Report', 'Legal Review Document', 'Financial Due Diligence', 'Technical Due Diligence', 'Environmental Impact Assessment'] },
      
      // DED
      { phaseId: 'ded', documents: ['DED Signed by ENG & EPC', 'DED QC Checklist', 'Structural Design', 'Electrical Design', 'Mechanical Design', 'Civil Design', 'Safety Design'] },
      
      // Construction
      { phaseId: 'construction', documents: ['Construction Permit', 'Safety Plan', 'Quality Control Plan', 'Construction Schedule', 'Material Procurement Plan', 'Work Method Statement'] },
      
      // Commercial
      { phaseId: 'commercial', documents: ['Commercial Operation Permit', 'Operation & Maintenance Manual', 'Performance Test Report', 'Final Acceptance Certificate', 'Warranty Documents', 'Handover Documents'] }
    ];

    // Insert requirements
    for (const req of requirements) {
      for (const doc of req.documents) {
        await pool.execute(`
          INSERT IGNORE INTO phase_requirements (phase_id, document_name)
          VALUES (?, ?)
        `, [req.phaseId, doc]);
      }
    }

    console.log('Project phases initialized successfully');
  } catch (error) {
    console.error('Error initializing project phases:', error);
    throw error;
  }
};

module.exports = {
  getProjectPhases,
  updateProjectPhase,
  approveProjectPhase,
  uploadPhaseDocument: [upload.single('file'), uploadPhaseDocument],
  getPhaseDocument,
  initializeProjectPhases
};
