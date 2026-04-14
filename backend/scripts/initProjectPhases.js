const { pool } = require('../middleware/auth');

async function initProjectPhases() {
    try {
        console.log('Creating project phases tables...');

        // Create project_phases table
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS project_phases (
                id INT AUTO_INCREMENT PRIMARY KEY,
                project_id INT NOT NULL,
                phase_id VARCHAR(50) NOT NULL,
                phase_name VARCHAR(100) NOT NULL,
                phase_order INT NOT NULL,
                status ENUM('pending', 'active', 'completed', 'blocked') DEFAULT 'pending',
                started_at TIMESTAMP NULL,
                completed_at TIMESTAMP NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                updated_by INT NULL,
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                FOREIGN KEY (updated_by) REFERENCES users_profile(id) ON DELETE SET NULL,
                INDEX idx_project_phase (project_id, phase_id),
                INDEX idx_phase_order (phase_order)
            )
        `);

        // Create phase_documents table
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS phase_documents (
                id INT AUTO_INCREMENT PRIMARY KEY,
                project_id INT NOT NULL,
                phase_id VARCHAR(50) NOT NULL,
                document_name VARCHAR(255) NOT NULL,
                file_name VARCHAR(255) NOT NULL,
                file_path VARCHAR(500) NOT NULL,
                file_size INT NOT NULL,
                file_type VARCHAR(50) NOT NULL,
                uploaded_by INT NOT NULL,
                uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                FOREIGN KEY (uploaded_by) REFERENCES users_profile(id) ON DELETE SET NULL,
                INDEX idx_project_phase_doc (project_id, phase_id)
            )
        `);

        console.log('Tables created successfully');

        // Get all projects
        const [projects] = await pool.execute('SELECT id, phase FROM projects');
        console.log(`Found ${projects.length} projects`);

        const phaseDefinitions = [
            { id: 'sales_lead', name: 'Sales Lead', order: 1 },
            { id: 'sales_pitch', name: 'Sales Pitch', order: 2 },
            { id: 'feasibility_study', name: 'Feasibility Study', order: 3 },
            { id: 'negotiation', name: 'Negotiation', order: 4 },
            { id: 'due_diligence', name: 'Due Diligence', order: 5 },
            { id: 'ded', name: 'DED', order: 6 },
            { id: 'construction', name: 'Construction', order: 7 },
            { id: 'commercial', name: 'Commercial', order: 8 }
        ];

        for (const project of projects) {
            // Check if phases already exist for this project
            const [existingPhases] = await pool.execute(
                'SELECT COUNT(*) as count FROM project_phases WHERE project_id = ?',
                [project.id]
            );

            if (existingPhases[0].count === 0) {
                // Insert all phases for this project
                for (const phaseDef of phaseDefinitions) {
                    const status = phaseDef.id === project.phase ? 'active' : 'pending';
                    const startedAt = phaseDef.id === project.phase ? new Date() : null;

                    await pool.execute(`
                        INSERT INTO project_phases 
                        (project_id, phase_id, phase_name, phase_order, status, started_at)
                        VALUES (?, ?, ?, ?, ?, ?)
                    `, [project.id, phaseDef.id, phaseDef.name, phaseDef.order, status, startedAt]);
                }
                console.log(`Phases initialized for project ${project.id}`);
            }
        }

        console.log('Project phases initialization completed');
        process.exit(0);

    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

initProjectPhases();
