const { pool } = require('../middleware/auth');

async function checkProjectPhasesTable() {
    try {
        console.log('Checking project_phases table structure...');

        // Check if table exists and get its structure
        const [tableInfo] = await pool.execute(`
            DESCRIBE project_phases
        `);

        console.log('project_phases table structure:');
        tableInfo.forEach(column => {
            console.log(`- ${column.Field}: ${column.Type} ${column.Null === 'YES' ? 'NULL' : 'NOT NULL'} ${column.Key ? 'KEY' : ''}`);
        });

        // Check if table exists
        const [tableExists] = await pool.execute(`
            SHOW TABLES LIKE 'project_phases'
        `);

        if (tableExists.length === 0) {
            console.log('Table project_phases does not exist. Creating it...');
            
            // Create table with correct structure
            await pool.execute(`
                CREATE TABLE project_phases (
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
            
            console.log('Table project_phases created successfully');
        } else {
            console.log('Table project_phases already exists');
        }

        // Check phase_documents table
        const [docTableExists] = await pool.execute(`
            SHOW TABLES LIKE 'phase_documents'
        `);

        if (docTableExists.length === 0) {
            console.log('Creating phase_documents table...');
            
            await pool.execute(`
                CREATE TABLE phase_documents (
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
            
            console.log('Table phase_documents created successfully');
        } else {
            console.log('Table phase_documents already exists');
        }

        process.exit(0);

    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

checkProjectPhasesTable();
