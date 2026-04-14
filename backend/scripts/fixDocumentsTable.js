const mysql = require('mysql2/promise');

async function fixDocumentsTable() {
    let connection;
    
    try {
        // Create database connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Checking and fixing documents table...');

        // Check if documents table exists
        const [tables] = await connection.execute("SHOW TABLES LIKE 'documents'");
        
        if (tables.length === 0) {
            console.log('Creating documents table...');
            await connection.execute(`
                CREATE TABLE documents (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    project_id INT NOT NULL,
                    document_number VARCHAR(50) NOT NULL,
                    document_name VARCHAR(255) NOT NULL,
                    document_type ENUM('preliminary_design', 'ded', 'technical_spec', 'contract', 'permit', 'report', 'manual') NOT NULL,
                    status ENUM('draft', 'review', 'approved', 'rejected', 'archived') DEFAULT 'draft',
                    version VARCHAR(20) DEFAULT '1.0',
                    file_url VARCHAR(500),
                    file_size BIGINT DEFAULT 0,
                    file_format VARCHAR(20),
                    uploaded_by INT NOT NULL,
                    reviewed_by INT,
                    approved_by INT,
                    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    review_date TIMESTAMP NULL,
                    approval_date TIMESTAMP NULL,
                    description TEXT,
                    requirements TEXT,
                    specifications TEXT,
                    notes TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                    FOREIGN KEY (uploaded_by) REFERENCES users_profile(id),
                    FOREIGN KEY (reviewed_by) REFERENCES users_profile(id),
                    FOREIGN KEY (approved_by) REFERENCES users_profile(id),
                    INDEX idx_project_id (project_id),
                    INDEX idx_document_type (document_type),
                    INDEX idx_status (status),
                    INDEX idx_uploaded_by (uploaded_by)
                )
            `);
        } else {
            console.log('Documents table exists, checking structure...');
            const [columns] = await connection.execute('SHOW COLUMNS FROM documents');
            const columnNames = columns.map(col => col.Field);
            console.log('Documents columns:', columnNames);
            
            // Add missing columns if they don't exist
            if (!columnNames.includes('document_type')) {
                console.log('Adding document_type column...');
                await connection.execute('ALTER TABLE documents ADD COLUMN document_type ENUM("preliminary_design", "ded", "technical_spec", "contract", "permit", "report", "manual") NOT NULL DEFAULT "preliminary_design"');
            }
            
            if (!columnNames.includes('status')) {
                console.log('Adding status column...');
                await connection.execute('ALTER TABLE documents ADD COLUMN status ENUM("draft", "review", "approved", "rejected", "archived") DEFAULT "draft"');
            }
        }

        // Seed sample documents data
        console.log('Seeding sample documents data...');
        try {
            const [docCount] = await connection.execute('SELECT COUNT(*) as count FROM documents');
            if (docCount[0].count === 0) {
                console.log('Seeding documents data...');
                await connection.execute(`
                    INSERT INTO documents (project_id, document_number, document_name, document_type, status, version, uploaded_by, description, requirements) VALUES
                    (1, 'DOC-PREL-001', 'Preliminary Design Report - PT Maju Jaya', 'preliminary_design', 'approved', '1.0', 2, 'Preliminary design report for 500kW rooftop solar installation', 'Site survey, load analysis, initial design calculations'),
                    (1, 'DOC-DED-001', 'Detailed Engineering Design - PT Maju Jaya', 'ded', 'review', '2.1', 2, 'Complete detailed engineering design with specifications', 'Structural calculations, electrical design, material specifications'),
                    (1, 'DOC-SPEC-001', 'Technical Specifications - Solar Panels', 'technical_spec', 'approved', '1.0', 2, 'Technical specifications for solar panels and inverters', 'Panel specifications, inverter requirements, performance data'),
                    (2, 'DOC-PREL-002', 'Preliminary Design Report - PT Agro Sejahtera', 'preliminary_design', 'approved', '1.0', 2, 'Preliminary design report for 1MW ground mounted solar', 'Site analysis, feasibility study, initial design'),
                    (2, 'DOC-DED-002', 'Detailed Engineering Design - PT Agro Sejahtera', 'ded', 'draft', '1.0', 2, 'Complete detailed engineering design for ground mounted system', 'Foundation design, structural analysis, electrical layout')
                `);
            }
        } catch (error) {
            console.log('Documents seeding error:', error.message);
        }

        console.log('Documents table fixed and seeded successfully!');

    } catch (error) {
        console.error('Error fixing documents table:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run the function
fixDocumentsTable()
    .then(() => {
        console.log('Documents table fixed and seeded successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed to fix documents table:', error);
        process.exit(1);
    });
