const mysql = require('mysql2/promise');

async function createProjectPhaseTables() {
    let connection;
    
    try {
        // Create database connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Creating project phase tables...');

        // Create project_phases table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS project_phases (
                id VARCHAR(50) NOT NULL,
                project_id INT NOT NULL,
                phase_name VARCHAR(255) NOT NULL,
                description TEXT,
                phase_order INT NOT NULL,
                status ENUM('pending', 'active', 'completed', 'on_hold') DEFAULT 'pending',
                started_at TIMESTAMP NULL,
                completed_at TIMESTAMP NULL,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                updated_by INT,
                PRIMARY KEY (project_id, id),
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                FOREIGN KEY (updated_by) REFERENCES users_profile(id),
                INDEX idx_project_id (project_id),
                INDEX idx_phase_order (phase_order),
                INDEX idx_status (status)
            )
        `);
        console.log('Project phases table created successfully');

        // Create phase_requirements table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS phase_requirements (
                id INT AUTO_INCREMENT PRIMARY KEY,
                phase_id VARCHAR(50) NOT NULL,
                document_name VARCHAR(255) NOT NULL,
                description TEXT,
                is_required BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_phase_id (phase_id),
                INDEX idx_document_name (document_name)
            )
        `);
        console.log('Phase requirements table created successfully');

        // Create phase_documents table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS phase_documents (
                id INT AUTO_INCREMENT PRIMARY KEY,
                project_id INT NOT NULL,
                phase_id VARCHAR(50) NOT NULL,
                document_name VARCHAR(255) NOT NULL,
                file_name VARCHAR(255) NOT NULL,
                file_path VARCHAR(500) NOT NULL,
                file_size BIGINT DEFAULT 0,
                file_type VARCHAR(100),
                uploaded_by INT NOT NULL,
                uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                FOREIGN KEY (uploaded_by) REFERENCES users_profile(id),
                INDEX idx_project_id (project_id),
                INDEX idx_phase_id (phase_id),
                INDEX idx_document_name (document_name),
                INDEX idx_uploaded_by (uploaded_by),
                INDEX idx_uploaded_at (uploaded_at)
            )
        `);
        console.log('Phase documents table created successfully');

        // Add current_phase column to projects table if not exists
        try {
            await connection.execute(`
                ALTER TABLE projects 
                ADD COLUMN current_phase VARCHAR(50) DEFAULT 'sales_lead' AFTER status,
                ADD INDEX idx_current_phase (current_phase)
            `);
            console.log('Added current_phase column to projects table');
        } catch (error) {
            if (error.code !== 'ER_DUP_FIELDNAME') {
                console.log('Error adding current_phase column:', error.message);
            }
        }

        console.log('All project phase tables created successfully!');

    } catch (error) {
        console.error('Error creating project phase tables:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run the function
createProjectPhaseTables()
    .then(() => {
        console.log('Project phase tables created successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed to create project phase tables:', error);
        process.exit(1);
    });
