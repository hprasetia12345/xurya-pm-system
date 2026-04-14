const mysql = require('mysql2/promise');

async function fixProjectPhases() {
    let connection;
    
    try {
        // Create database connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Fixing project phases table structure...');

        // Check current structure
        const [columns] = await connection.execute('SHOW COLUMNS FROM project_phases');
        const columnNames = columns.map(col => col.Field);
        console.log('Current columns:', columnNames);

        // Add missing columns if they don't exist
        if (!columnNames.includes('phase_order')) {
            console.log('Adding phase_order column...');
            await connection.execute('ALTER TABLE project_phases ADD COLUMN phase_order INT NOT NULL DEFAULT 1');
        }

        if (!columnNames.includes('description')) {
            console.log('Adding description column...');
            await connection.execute('ALTER TABLE project_phases ADD COLUMN description TEXT');
        }

        if (!columnNames.includes('updated_by')) {
            console.log('Adding updated_by column...');
            await connection.execute('ALTER TABLE project_phases ADD COLUMN updated_by INT, ADD FOREIGN KEY (updated_by) REFERENCES users_profile(id)');
        }

        if (!columnNames.includes('started_at')) {
            console.log('Adding started_at column...');
            await connection.execute('ALTER TABLE project_phases ADD COLUMN started_at TIMESTAMP NULL');
        }

        if (!columnNames.includes('completed_at')) {
            console.log('Adding completed_at column...');
            await connection.execute('ALTER TABLE project_phases ADD COLUMN completed_at TIMESTAMP NULL');
        }

        // Initialize phases for existing projects
        console.log('Initializing phases for existing projects...');
        
        const [projects] = await connection.execute('SELECT id FROM projects');
        
        for (const project of projects) {
            // Check if phases already exist for this project
            const [existingPhases] = await connection.execute('SELECT COUNT(*) as count FROM project_phases WHERE project_id = ?', [project.id]);
            
            if (existingPhases[0].count === 0) {
                console.log(`Initializing phases for project ${project.id}...`);
                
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
                    await connection.execute(`
                        INSERT INTO project_phases (project_id, id, phase_name, description, phase_order, status)
                        VALUES (?, ?, ?, ?, ?, ?)
                    `, [project.id, phase.id, phase.name, phase.description, phase.order, 
                        phase.order === 1 ? 'active' : 'pending']);
                }
            }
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
                await connection.execute(`
                    INSERT IGNORE INTO phase_requirements (phase_id, document_name)
                    VALUES (?, ?)
                `, [req.phaseId, doc]);
            }
        }

        console.log('Project phases fixed successfully!');

    } catch (error) {
        console.error('Error fixing project phases:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run the function
fixProjectPhases()
    .then(() => {
        console.log('Project phases fixed and initialized successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed to fix project phases:', error);
        process.exit(1);
    });
