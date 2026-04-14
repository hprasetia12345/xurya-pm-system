const express = require('express');
const { authenticateToken, requireRole } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '..', 'uploads', 'epc');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx|xls|xlsx|dwg|dxf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, PDF, DOC, DOCX, XLS, XLSX, DWG, DXF files are allowed.'));
    }
  }
});

// Mock data for EPC Portal
const mockEPCData = {
  projects: [
    {
      id: 1,
      projectName: 'Solar Panel Installation - Jakarta',
      clientName: 'PT. Jakarta Renewable Energy',
      location: 'Jakarta, Indonesia',
      projectType: 'Solar PV',
      capacityKwp: 500,
      startDate: '2025-01-01',
      endDate: '2025-06-30',
      status: 'in_progress',
      overallProgress: 65,
      assignedTo: 'EPC Contractor A',
      contractValue: 2500000000,
      milestones: [
        { id: 1, name: 'Site Preparation', status: 'completed', progress: 100, dueDate: '2025-01-15' },
        { id: 2, name: 'Foundation Work', status: 'completed', progress: 100, dueDate: '2025-02-15' },
        { id: 3, name: 'Panel Installation', status: 'in_progress', progress: 75, dueDate: '2025-03-30' },
        { id: 4, name: 'Electrical Work', status: 'pending', progress: 0, dueDate: '2025-04-30' }
      ],
      tasks: [
        {
          id: 1,
          taskName: 'Site Survey and Preparation',
          taskType: 'preparation',
          status: 'completed',
          progress: 100,
          assignedTo: 'John Doe',
          startDate: '2025-01-01',
          endDate: '2025-01-15',
          deliverables: ['site_survey_report.pdf', 'preparation_photos.zip']
        },
        {
          id: 2,
          taskName: 'Foundation Installation',
          taskType: 'construction',
          status: 'completed',
          progress: 100,
          assignedTo: 'Jane Smith',
          startDate: '2025-01-16',
          endDate: '2025-02-15',
          deliverables: ['foundation_certificate.pdf', 'inspection_report.pdf']
        },
        {
          id: 3,
          taskName: 'Solar Panel Mounting',
          taskType: 'installation',
          status: 'in_progress',
          progress: 75,
          assignedTo: 'Mike Johnson',
          startDate: '2025-02-16',
          endDate: '2025-03-30',
          deliverables: ['mounting_progress_report.pdf']
        }
      ]
    },
    {
      id: 2,
      projectName: 'Wind Turbine Installation - Surabaya',
      clientName: 'PT. Surabaya Wind Power',
      location: 'Surabaya, Indonesia',
      projectType: 'Wind',
      capacityKwp: 750,
      startDate: '2025-02-01',
      endDate: '2025-08-31',
      status: 'in_progress',
      overallProgress: 35,
      assignedTo: 'EPC Contractor A',
      contractValue: 3500000000,
      milestones: [
        { id: 1, name: 'Turbine Foundation', status: 'completed', progress: 100, dueDate: '2025-02-28' },
        { id: 2, name: 'Turbine Installation', status: 'in_progress', progress: 45, dueDate: '2025-04-30' },
        { id: 3, name: 'Grid Connection', status: 'pending', progress: 0, dueDate: '2025-06-30' }
      ],
      tasks: [
        {
          id: 4,
          taskName: 'Turbine Foundation Construction',
          taskType: 'construction',
          status: 'completed',
          progress: 100,
          assignedTo: 'Robert Chen',
          startDate: '2025-02-01',
          endDate: '2025-02-28',
          deliverables: ['foundation_completion_report.pdf']
        },
        {
          id: 5,
          taskName: 'Turbine Assembly',
          taskType: 'installation',
          status: 'in_progress',
          progress: 45,
          assignedTo: 'Lisa Wong',
          startDate: '2025-03-01',
          endDate: '2025-04-30',
          deliverables: []
        }
      ]
    }
  ],
  documents: [
    {
      id: 1,
      projectId: 1,
      taskId: 1,
      documentName: 'Site Survey Report',
      documentType: 'deliverable',
      fileName: 'site_survey_report.pdf',
      uploadedBy: 'John Doe',
      uploadedDate: '2025-01-15T00:00:00.000Z',
      fileSize: '2.5 MB',
      status: 'approved'
    },
    {
      id: 2,
      projectId: 1,
      taskId: 2,
      documentName: 'Foundation Certificate',
      documentType: 'deliverable',
      fileName: 'foundation_certificate.pdf',
      uploadedBy: 'Jane Smith',
      uploadedDate: '2025-02-15T00:00:00.000Z',
      fileSize: '1.8 MB',
      status: 'approved'
    },
    {
      id: 3,
      projectId: 1,
      taskId: 3,
      documentName: 'Mounting Progress Report',
      documentType: 'progress_report',
      fileName: 'mounting_progress_report.pdf',
      uploadedBy: 'Mike Johnson',
      uploadedDate: '2025-03-15T00:00:00.000Z',
      fileSize: '3.2 MB',
      status: 'pending_review'
    }
  ]
};

// Get EPC portal data
router.get('/portal-data', authenticateToken, requireRole(['epc_contractor']), (req, res) => {
  try {
    res.json({
      success: true,
      message: 'EPC portal data retrieved successfully',
      data: mockEPCData
    });
  } catch (error) {
    console.error('Error fetching EPC portal data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update task progress
router.post('/update-progress', authenticateToken, requireRole(['epc_contractor']), (req, res) => {
  try {
    const { taskId, projectId, progressPercentage, status, notes, completionDate, issues, nextSteps } = req.body;
    
    // Validate required fields
    if (!taskId || !projectId || progressPercentage === undefined || !status) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: taskId, projectId, progressPercentage, status'
      });
    }
    
    // Find the project and task
    const project = mockEPCData.projects.find(p => p.id === parseInt(projectId));
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    const task = project.tasks.find(t => t.id === parseInt(taskId));
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    // Update task progress
    task.progress = parseInt(progressPercentage);
    task.status = status;
    task.notes = notes;
    task.completionDate = completionDate;
    task.issues = issues;
    task.nextSteps = nextSteps;
    task.updatedBy = req.user.first_name + ' ' + req.user.last_name;
    task.updatedDate = new Date().toISOString();
    
    // Update project overall progress
    const totalProgress = project.tasks.reduce((sum, t) => sum + t.progress, 0);
    project.overallProgress = Math.round(totalProgress / project.tasks.length);
    
    res.json({
      success: true,
      message: 'Task progress updated successfully',
      data: {
        task: task,
        projectProgress: project.overallProgress
      }
    });
  } catch (error) {
    console.error('Error updating task progress:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Upload deliverable document
router.post('/upload-document', authenticateToken, requireRole(['epc_contractor']), upload.single('documentFile'), (req, res) => {
  try {
    const { projectId, taskId, documentType, documentName, documentDescription } = req.body;
    
    // Validate required fields
    if (!projectId || !taskId || !documentType || !documentName) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: projectId, taskId, documentType, documentName'
      });
    }
    
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }
    
    // Create document record
    const newDocument = {
      id: mockEPCData.documents.length + 1,
      projectId: parseInt(projectId),
      taskId: parseInt(taskId),
      documentName: documentName,
      documentType: documentType,
      fileName: req.file.filename,
      uploadedBy: req.user.first_name + ' ' + req.user.last_name,
      uploadedDate: new Date().toISOString(),
      fileSize: (req.file.size / 1024 / 1024).toFixed(2) + ' MB',
      status: 'pending_review',
      documentDescription: documentDescription
    };
    
    // Add to documents array
    mockEPCData.documents.push(newDocument);
    
    // Update task deliverables
    const project = mockEPCData.projects.find(p => p.id === parseInt(projectId));
    if (project) {
      const task = project.tasks.find(t => t.id === parseInt(taskId));
      if (task) {
        if (!task.deliverables) {
          task.deliverables = [];
        }
        task.deliverables.push(req.file.filename);
      }
    }
    
    res.json({
      success: true,
      message: 'Document uploaded successfully',
      data: newDocument
    });
  } catch (error) {
    console.error('Error uploading document:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get documents for a project
router.get('/documents/:projectId', authenticateToken, requireRole(['epc_contractor']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const documents = mockEPCData.documents.filter(doc => doc.projectId === projectId);
    
    res.json({
      success: true,
      message: 'Documents retrieved successfully',
      data: documents
    });
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get tasks for a project
router.get('/tasks/:projectId', authenticateToken, requireRole(['epc_contractor']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockEPCData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: project.tasks
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get project milestones
router.get('/milestones/:projectId', authenticateToken, requireRole(['epc_contractor']), (req, res) => {
  try {
    const projectId = parseInt(req.params.projectId);
    
    const project = mockEPCData.projects.find(p => p.id === projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Milestones retrieved successfully',
      data: project.milestones
    });
  } catch (error) {
    console.error('Error fetching milestones:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Download document
router.get('/download/:documentId', authenticateToken, requireRole(['epc_contractor']), (req, res) => {
  try {
    const documentId = parseInt(req.params.documentId);
    
    const document = mockEPCData.documents.find(doc => doc.id === documentId);
    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }
    
    const filePath = path.join(__dirname, '..', 'uploads', 'epc', document.fileName);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }
    
    res.download(filePath, document.documentName);
  } catch (error) {
    console.error('Error downloading document:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
