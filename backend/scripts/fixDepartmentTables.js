const mysql = require('mysql2/promise');

async function fixDepartmentTables() {
    let connection;
    
    try {
        // Create database connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Checking and fixing department tables...');

        // Check and fix vendors table
        console.log('Checking vendors table...');
        try {
            const [columns] = await connection.execute('SHOW COLUMNS FROM vendors');
            const columnNames = columns.map(col => col.Field);
            console.log('Vendors columns:', columnNames);
            
            if (!columnNames.includes('vendor_name')) {
                console.log('Adding missing column vendor_name...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN vendor_name VARCHAR(255) NOT NULL AFTER id');
            }
            
            if (!columnNames.includes('vendor_code')) {
                console.log('Adding missing column vendor_code...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN vendor_code VARCHAR(50) UNIQUE NOT NULL AFTER vendor_name');
            }
            
            if (!columnNames.includes('contact_person')) {
                console.log('Adding missing column contact_person...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN contact_person VARCHAR(255) AFTER vendor_code');
            }
            
            if (!columnNames.includes('email')) {
                console.log('Adding missing column email...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN email VARCHAR(255) AFTER contact_person');
            }
            
            if (!columnNames.includes('phone')) {
                console.log('Adding missing column phone...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN phone VARCHAR(50) AFTER email');
            }
            
            if (!columnNames.includes('address')) {
                console.log('Adding missing column address...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN address TEXT AFTER phone');
            }
            
            if (!columnNames.includes('category')) {
                console.log('Adding missing column category...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN category VARCHAR(100) DEFAULT "general" AFTER address');
            }
            
            if (!columnNames.includes('status')) {
                console.log('Adding missing column status...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN status ENUM("active", "inactive", "blacklisted") DEFAULT "active" AFTER category');
            }
            
            if (!columnNames.includes('rating')) {
                console.log('Adding missing column rating...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN rating DECIMAL(3,2) DEFAULT 0.00 AFTER status');
            }
            
            console.log('Vendors table structure fixed');
        } catch (error) {
            console.log('Error checking vendors table:', error.message);
        }

        // Check and fix engineering_designs table
        console.log('Checking engineering_designs table...');
        try {
            const [columns] = await connection.execute('SHOW COLUMNS FROM engineering_designs');
            const columnNames = columns.map(col => col.Field);
            console.log('Engineering designs columns:', columnNames);
            
            if (!columnNames.includes('design_number')) {
                console.log('Adding missing column design_number...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN design_number VARCHAR(50) UNIQUE NOT NULL AFTER id');
            }
            
            if (!columnNames.includes('project_id')) {
                console.log('Adding missing column project_id...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN project_id INT NOT NULL AFTER design_number');
            }
            
            if (!columnNames.includes('design_name')) {
                console.log('Adding missing column design_name...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN design_name VARCHAR(255) NOT NULL AFTER project_id');
            }
            
            if (!columnNames.includes('design_type')) {
                console.log('Adding missing column design_type...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN design_type ENUM("preliminary", "detailed", "as_built") DEFAULT "preliminary" AFTER design_name');
            }
            
            if (!columnNames.includes('status')) {
                console.log('Adding missing column status...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN status ENUM("draft", "review", "approved", "completed", "archived") DEFAULT "draft" AFTER design_type');
            }
            
            if (!columnNames.includes('priority')) {
                console.log('Adding missing column priority...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN priority ENUM("low", "medium", "high", "critical") DEFAULT "medium" AFTER status');
            }
            
            if (!columnNames.includes('assigned_engineer_id')) {
                console.log('Adding missing column assigned_engineer_id...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN assigned_engineer_id INT AFTER priority');
            }
            
            if (!columnNames.includes('reviewer_id')) {
                console.log('Adding missing column reviewer_id...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN reviewer_id INT AFTER assigned_engineer_id');
            }
            
            if (!columnNames.includes('version')) {
                console.log('Adding missing column version...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN version VARCHAR(20) DEFAULT "1.0" AFTER reviewer_id');
            }
            
            if (!columnNames.includes('completion_percentage')) {
                console.log('Adding missing column completion_percentage...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN completion_percentage DECIMAL(5,2) DEFAULT 0.00 AFTER version');
            }
            
            if (!columnNames.includes('estimated_hours')) {
                console.log('Adding missing column estimated_hours...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN estimated_hours INT DEFAULT 0 AFTER completion_percentage');
            }
            
            if (!columnNames.includes('actual_hours')) {
                console.log('Adding missing column actual_hours...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN actual_hours INT DEFAULT 0 AFTER estimated_hours');
            }
            
            if (!columnNames.includes('start_date')) {
                console.log('Adding missing column start_date...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN start_date DATE AFTER actual_hours');
            }
            
            if (!columnNames.includes('due_date')) {
                console.log('Adding missing column due_date...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN due_date DATE AFTER start_date');
            }
            
            if (!columnNames.includes('completion_date')) {
                console.log('Adding missing column completion_date...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN completion_date DATE NULL AFTER due_date');
            }
            
            if (!columnNames.includes('description')) {
                console.log('Adding missing column description...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN description TEXT AFTER completion_date');
            }
            
            if (!columnNames.includes('requirements')) {
                console.log('Adding missing column requirements...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN requirements TEXT AFTER description');
            }
            
            if (!columnNames.includes('specifications')) {
                console.log('Adding missing column specifications...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN specifications TEXT AFTER requirements');
            }
            
            if (!columnNames.includes('created_by')) {
                console.log('Adding missing column created_by...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN created_by INT AFTER specifications');
            }
            
            console.log('Engineering designs table structure fixed');
        } catch (error) {
            console.log('Error checking engineering_designs table:', error.message);
        }

        // Check and fix documents table
        console.log('Checking documents table...');
        try {
            const [columns] = await connection.execute('SHOW COLUMNS FROM documents');
            const columnNames = columns.map(col => col.Field);
            console.log('Documents columns:', columnNames);
            
            if (!columnNames.includes('file_path')) {
                console.log('Adding missing column file_path...');
                await connection.execute('ALTER TABLE documents ADD COLUMN file_path VARCHAR(500) AFTER document_name');
            }
            
            console.log('Documents table structure fixed');
        } catch (error) {
            console.log('Error checking documents table:', error.message);
        }

        // Now seed the data
        console.log('Seeding sample data...');
        
        // Insert sample vendors
        try {
            await connection.execute(`
                INSERT IGNORE INTO vendors (vendor_name, vendor_code, contact_person, email, phone, category, status, rating) VALUES
                ('PT. Solar Tech Indonesia', 'VENDOR001', 'Budi Santoso', 'budi@solartech.id', '021-5551234', 'solar_panels', 'active', 4.5),
                ('PT. Renewable Energy Supplies', 'VENDOR002', 'Siti Nurhaliza', 'siti@renewable.id', '021-5555678', 'inverters', 'active', 4.2),
                ('CV. Maju Bersama', 'VENDOR003', 'Ahmad Fauzi', 'ahmad@maju.co.id', '021-5559012', 'mounting_systems', 'active', 3.8),
                ('PT. Power Components', 'VENDOR004', 'Diana Putri', 'diana@powercomp.id', '021-5553456', 'cables', 'active', 4.0),
                ('PT. Electrical Solutions', 'VENDOR005', 'Rudi Hartono', 'rudi@electrical.id', '021-5557890', 'electrical', 'active', 4.3)
            `);
            console.log('Sample vendors inserted successfully');
        } catch (error) {
            console.log('Vendors already seeded or error:', error.message);
        }

        // Insert sample engineering designs
        try {
            await connection.execute(`
                INSERT IGNORE INTO engineering_designs (design_number, project_id, design_name, design_type, status, priority, assigned_engineer_id, reviewer_id, version, completion_percentage, estimated_hours, actual_hours, start_date, due_date, description, created_by) VALUES
                ('DES-001', 1, 'Preliminary Design - PLTS Rooftop PT Maju Jaya', 'preliminary', 'approved', 'high', 3, 2, '1.0', 100.00, 80, 75, '2024-01-10', '2024-01-25', 'Preliminary engineering design for 500kW rooftop solar installation', 2),
                ('DES-002', 1, 'Detailed Engineering Design - PT Maju Jaya', 'detailed', 'in_progress', 'high', 3, 2, '2.1', 75.00, 120, 90, '2024-01-26', '2024-02-20', 'Detailed engineering design with complete specifications and calculations', 2),
                ('DES-003', 2, 'Preliminary Design - PLTS Ground Mounted PT Agro', 'preliminary', 'review', 'medium', 3, 2, '1.0', 90.00, 60, 55, '2024-02-01', '2024-02-15', 'Preliminary design for 1MW ground mounted solar system', 2),
                ('DES-004', 2, 'Structural Analysis - PT Agro Sejahtera', 'detailed', 'draft', 'medium', 3, 2, '1.0', 30.00, 100, 25, '2024-02-16', '2024-03-10', 'Structural analysis and foundation design for ground mounted system', 2),
                ('DES-005', 1, 'Electrical Design - PT Maju Jaya', 'detailed', 'completed', 'high', 3, 2, '3.0', 100.00, 60, 58, '2024-01-10', '2024-02-05', 'Complete electrical design including single line diagram and specifications', 2)
            `);
            console.log('Sample engineering designs inserted successfully');
        } catch (error) {
            console.log('Engineering designs already seeded or error:', error.message);
        }

        // Update documents table with engineering documents
        try {
            await connection.execute(`
                INSERT IGNORE INTO documents (project_id, document_name, document_type, file_path, status, uploaded_by, created_at) VALUES
                (1, 'Preliminary Design Report - PT Maju Jaya', 'preliminary_design', '/docs/preliminary_design_maju_jaya.pdf', 'approved', 3, '2024-01-25'),
                (1, 'Detailed Engineering Design - PT Maju Jaya', 'ded', '/docs/ded_maju_jaya_v2.1.pdf', 'review', 3, '2024-02-18'),
                (1, 'Electrical Single Line Diagram', 'technical_spec', '/docs/sld_maju_jaya.pdf', 'approved', 3, '2024-02-05'),
                (2, 'Preliminary Design - PT Agro Sejahtera', 'preliminary_design', '/docs/preliminary_design_agro.pdf', 'approved', 3, '2024-02-14'),
                (2, 'Structural Analysis Report', 'ded', '/docs/structural_analysis_agro.pdf', 'draft', 3, '2024-02-20'),
                (2, 'Foundation Design Specifications', 'technical_spec', '/docs/foundation_design_agro.pdf', 'draft', 3, '2024-02-22')
            `);
            console.log('Engineering documents inserted successfully');
        } catch (error) {
            console.log('Engineering documents already seeded or error:', error.message);
        }

        console.log('Department tables fixed and seeded successfully!');

    } catch (error) {
        console.error('Error fixing department tables:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run the function
fixDepartmentTables()
    .then(() => {
        console.log('Department tables fixed and seeded successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed to fix department tables:', error);
        process.exit(1);
    });
