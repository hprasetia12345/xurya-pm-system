const mysql = require('mysql2/promise');

async function createDepartmentTables() {
    let connection;
    
    try {
        // Create database connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Creating department-specific tables...');

        // Create vendors table for SCM
        try {
            await connection.execute(`
                CREATE TABLE vendors (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    vendor_name VARCHAR(255) NOT NULL,
                    vendor_code VARCHAR(50) UNIQUE NOT NULL,
                    contact_person VARCHAR(255),
                    email VARCHAR(255),
                    phone VARCHAR(50),
                    address TEXT,
                    category VARCHAR(100) DEFAULT 'general',
                    status ENUM('active', 'inactive', 'blacklisted') DEFAULT 'active',
                    rating DECIMAL(3,2) DEFAULT 0.00,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            `);
            console.log('Vendors table created successfully');
        } catch (error) {
            if (error.code !== 'ER_TABLE_EXISTS_ERROR') {
                throw error;
            }
            console.log('Vendors table already exists');
        }

        // Create inventory table for SCM
        try {
            await connection.execute(`
                CREATE TABLE inventory (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    item_code VARCHAR(50) UNIQUE NOT NULL,
                    item_name VARCHAR(255) NOT NULL,
                    description TEXT,
                    category VARCHAR(100),
                    unit VARCHAR(50) DEFAULT 'pcs',
                    quantity INT DEFAULT 0,
                    min_stock_level INT DEFAULT 10,
                    max_stock_level INT DEFAULT 1000,
                    unit_cost DECIMAL(10,2) DEFAULT 0.00,
                    location VARCHAR(255),
                    vendor_id INT,
                    status ENUM('in_stock', 'out_of_stock', 'ordered') DEFAULT 'in_stock',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (vendor_id) REFERENCES vendors(id)
                )
            `);
            console.log('Inventory table created successfully');
        } catch (error) {
            if (error.code !== 'ER_TABLE_EXISTS_ERROR') {
                throw error;
            }
            console.log('Inventory table already exists');
        }

        // Create purchase_orders table for SCM
        try {
            await connection.execute(`
                CREATE TABLE purchase_orders (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    po_number VARCHAR(50) UNIQUE NOT NULL,
                    vendor_id INT NOT NULL,
                    project_id INT,
                    order_date DATE NOT NULL,
                    expected_delivery_date DATE,
                    status ENUM('draft', 'pending', 'approved', 'ordered', 'delivered', 'completed', 'cancelled') DEFAULT 'draft',
                    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
                    total_amount DECIMAL(12,2) DEFAULT 0.00,
                    currency VARCHAR(10) DEFAULT 'IDR',
                    payment_terms VARCHAR(255),
                    delivery_terms TEXT,
                    notes TEXT,
                    created_by INT,
                    approved_by INT,
                    approved_at TIMESTAMP NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (vendor_id) REFERENCES vendors(id),
                    FOREIGN KEY (project_id) REFERENCES projects(id),
                    FOREIGN KEY (created_by) REFERENCES users_profile(id),
                    FOREIGN KEY (approved_by) REFERENCES users_profile(id)
                )
            `);
            console.log('Purchase orders table created successfully');
        } catch (error) {
            if (error.code !== 'ER_TABLE_EXISTS_ERROR') {
                throw error;
            }
            console.log('Purchase orders table already exists');
        }

        // Create engineering_designs table for Engineering
        try {
            await connection.execute(`
                CREATE TABLE engineering_designs (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    design_number VARCHAR(50) UNIQUE NOT NULL,
                    project_id INT NOT NULL,
                    design_name VARCHAR(255) NOT NULL,
                    design_type ENUM('preliminary', 'detailed', 'as_built') DEFAULT 'preliminary',
                    status ENUM('draft', 'review', 'approved', 'completed', 'archived') DEFAULT 'draft',
                    priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
                    assigned_engineer_id INT,
                    reviewer_id INT,
                    version VARCHAR(20) DEFAULT '1.0',
                    completion_percentage DECIMAL(5,2) DEFAULT 0.00,
                    estimated_hours INT DEFAULT 0,
                    actual_hours INT DEFAULT 0,
                    start_date DATE,
                    due_date DATE,
                    completion_date DATE NULL,
                    description TEXT,
                    requirements TEXT,
                    specifications TEXT,
                    created_by INT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (project_id) REFERENCES projects(id),
                    FOREIGN KEY (assigned_engineer_id) REFERENCES users_profile(id),
                    FOREIGN KEY (reviewer_id) REFERENCES users_profile(id),
                    FOREIGN KEY (created_by) REFERENCES users_profile(id)
                )
            `);
            console.log('Engineering designs table created successfully');
        } catch (error) {
            if (error.code !== 'ER_TABLE_EXISTS_ERROR') {
                throw error;
            }
            console.log('Engineering designs table already exists');
        }

        console.log('All department tables created successfully!');

        // Seed sample data for SCM
        console.log('Seeding sample SCM data...');
        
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

        // Insert sample inventory items
        try {
            await connection.execute(`
                INSERT IGNORE INTO inventory (item_code, item_name, description, category, unit, quantity, min_stock_level, unit_cost, location, vendor_id, status) VALUES
                ('SP-001', 'Solar Panel 300W Monocrystalline', 'High efficiency monocrystalline solar panel', 'solar_panels', 'unit', 50, 20, 2500000, 'Warehouse A', 1, 'in_stock'),
                ('SP-002', 'Solar Panel 400W Polycrystalline', 'Standard polycrystalline solar panel', 'solar_panels', 'unit', 30, 15, 1800000, 'Warehouse A', 1, 'in_stock'),
                ('INV-001', 'Inverter 5kW Single Phase', 'Grid-tie inverter single phase', 'inverters', 'unit', 25, 10, 8500000, 'Warehouse B', 2, 'in_stock'),
                ('INV-002', 'Inverter 10kW Three Phase', 'Grid-tie inverter three phase', 'inverters', 'unit', 15, 5, 15000000, 'Warehouse B', 2, 'in_stock'),
                ('MS-001', 'Mounting System Roof Type', 'Aluminum mounting system for roof installation', 'mounting_systems', 'set', 40, 20, 1200000, 'Warehouse C', 3, 'in_stock'),
                ('CB-001', 'Circuit Breaker 32A', 'MCB circuit breaker 32 ampere', 'electrical', 'unit', 100, 50, 150000, 'Warehouse D', 4, 'in_stock'),
                ('CB-002', 'Circuit Breaker 63A', 'MCB circuit breaker 63 ampere', 'electrical', 'unit', 80, 40, 250000, 'Warehouse D', 4, 'in_stock')
            `);
            console.log('Sample inventory items inserted successfully');
        } catch (error) {
            console.log('Inventory items already seeded or error:', error.message);
        }

        // Insert sample purchase orders
        try {
            await connection.execute(`
                INSERT IGNORE INTO purchase_orders (po_number, vendor_id, project_id, order_date, expected_delivery_date, status, priority, total_amount, created_by) VALUES
                ('PO-2024-001', 1, 1, '2024-01-15', '2024-02-15', 'approved', 'high', 125000000, 2),
                ('PO-2024-002', 2, 2, '2024-01-20', '2024-02-20', 'pending', 'medium', 85000000, 2),
                ('PO-2024-003', 3, 1, '2024-01-25', '2024-02-25', 'completed', 'low', 48000000, 2),
                ('PO-2024-004', 1, 2, '2024-02-01', '2024-03-01', 'draft', 'medium', 150000000, 2),
                ('PO-2024-005', 4, 1, '2024-02-05', '2024-03-05', 'approved', 'high', 40000000, 2)
            `);
            console.log('Sample purchase orders inserted successfully');
        } catch (error) {
            console.log('Purchase orders already seeded or error:', error.message);
        }

        // Seed sample data for Engineering
        console.log('Seeding sample Engineering data...');
        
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

        console.log('All sample data seeded successfully!');

    } catch (error) {
        console.error('Error creating department tables:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run the function
createDepartmentTables()
    .then(() => {
        console.log('Department tables and sample data created successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed to create department tables:', error);
        process.exit(1);
    });
