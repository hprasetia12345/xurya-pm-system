const mysql = require('mysql2/promise');

async function fixDashboardQueries() {
    let connection;
    
    try {
        // Create database connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Checking and fixing dashboard queries...');

        // Check vendors table structure
        console.log('Checking vendors table structure...');
        try {
            const [vendorColumns] = await connection.execute('SHOW COLUMNS FROM vendors');
            const vendorColumnNames = vendorColumns.map(col => col.Field);
            console.log('Vendors columns:', vendorColumnNames);
            
            // If status column doesn't exist, add it
            if (!vendorColumnNames.includes('status')) {
                console.log('Adding status column to vendors table...');
                await connection.execute('ALTER TABLE vendors ADD COLUMN status ENUM("active", "inactive", "blacklisted") DEFAULT "active"');
            }
        } catch (error) {
            console.log('Vendors table check error:', error.message);
        }

        // Check inventory table structure
        console.log('Checking inventory table structure...');
        try {
            const [inventoryColumns] = await connection.execute('SHOW COLUMNS FROM inventory');
            const inventoryColumnNames = inventoryColumns.map(col => col.Field);
            console.log('Inventory columns:', inventoryColumnNames);
            
            // Add missing columns if they don't exist
            if (!inventoryColumnNames.includes('quantity')) {
                console.log('Adding quantity column to inventory table...');
                await connection.execute('ALTER TABLE inventory ADD COLUMN quantity INT DEFAULT 0');
            }
            if (!inventoryColumnNames.includes('min_stock_level')) {
                console.log('Adding min_stock_level column to inventory table...');
                await connection.execute('ALTER TABLE inventory ADD COLUMN min_stock_level INT DEFAULT 10');
            }
            if (!inventoryColumnNames.includes('unit_cost')) {
                console.log('Adding unit_cost column to inventory table...');
                await connection.execute('ALTER TABLE inventory ADD COLUMN unit_cost DECIMAL(10,2) DEFAULT 0.00');
            }
        } catch (error) {
            console.log('Inventory table check error:', error.message);
        }

        // Check purchase_orders table structure
        console.log('Checking purchase_orders table structure...');
        try {
            const [poColumns] = await connection.execute('SHOW COLUMNS FROM purchase_orders');
            const poColumnNames = poColumns.map(col => col.Field);
            console.log('Purchase Orders columns:', poColumnNames);
            
            // Add missing columns if they don't exist
            if (!poColumnNames.includes('status')) {
                console.log('Adding status column to purchase_orders table...');
                await connection.execute('ALTER TABLE purchase_orders ADD COLUMN status ENUM("draft", "pending", "approved", "ordered", "delivered", "completed", "cancelled") DEFAULT "draft"');
            }
            if (!poColumnNames.includes('total_amount')) {
                console.log('Adding total_amount column to purchase_orders table...');
                await connection.execute('ALTER TABLE purchase_orders ADD COLUMN total_amount DECIMAL(12,2) DEFAULT 0.00');
            }
        } catch (error) {
            console.log('Purchase Orders table check error:', error.message);
        }

        // Check engineering_designs table structure
        console.log('Checking engineering_designs table structure...');
        try {
            const [designColumns] = await connection.execute('SHOW COLUMNS FROM engineering_designs');
            const designColumnNames = designColumns.map(col => col.Field);
            console.log('Engineering Designs columns:', designColumnNames);
            
            // Add missing columns if they don't exist
            if (!designColumnNames.includes('status')) {
                console.log('Adding status column to engineering_designs table...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN status ENUM("draft", "review", "approved", "completed", "archived") DEFAULT "draft"');
            }
            if (!designColumnNames.includes('design_type')) {
                console.log('Adding design_type column to engineering_designs table...');
                await connection.execute('ALTER TABLE engineering_designs ADD COLUMN design_type ENUM("preliminary", "detailed", "as_built") DEFAULT "preliminary"');
            }
        } catch (error) {
            console.log('Engineering Designs table check error:', error.message);
        }

        // Seed some sample data if tables are empty
        console.log('Seeding sample data for dashboard...');

        // Seed vendors data
        try {
            const [vendorCount] = await connection.execute('SELECT COUNT(*) as count FROM vendors');
            if (vendorCount[0].count === 0) {
                console.log('Seeding vendors data...');
                await connection.execute(`
                    INSERT INTO vendors (vendor_name, vendor_code, contact_person, email, phone, category, status, rating) VALUES
                    ('PT. Solar Tech Indonesia', 'VENDOR001', 'Budi Santoso', 'budi@solartech.id', '021-5551234', 'solar_panels', 'active', 4.5),
                    ('PT. Renewable Energy Supplies', 'VENDOR002', 'Siti Nurhaliza', 'siti@renewable.id', '021-5555678', 'inverters', 'active', 4.2),
                    ('CV. Maju Bersama', 'VENDOR003', 'Ahmad Fauzi', 'ahmad@maju.co.id', '021-5559012', 'mounting_systems', 'inactive', 3.8),
                    ('PT. Power Components', 'VENDOR004', 'Diana Putri', 'diana@powercomp.id', '021-5553456', 'cables', 'active', 4.0),
                    ('PT. Electrical Solutions', 'VENDOR005', 'Rudi Hartono', 'rudi@electrical.id', '021-5557890', 'electrical', 'active', 4.3)
                `);
            }
        } catch (error) {
            console.log('Vendors seeding error:', error.message);
        }

        // Seed inventory data
        try {
            const [inventoryCount] = await connection.execute('SELECT COUNT(*) as count FROM inventory');
            if (inventoryCount[0].count === 0) {
                console.log('Seeding inventory data...');
                await connection.execute(`
                    INSERT INTO inventory (item_code, item_name, description, category, unit, quantity, min_stock_level, unit_cost, location, vendor_id, status) VALUES
                    ('SP-001', 'Solar Panel 300W Monocrystalline', 'High efficiency monocrystalline solar panel', 'solar_panels', 'unit', 50, 20, 2500000, 'Warehouse A', 1, 'in_stock'),
                    ('SP-002', 'Solar Panel 400W Polycrystalline', 'Standard polycrystalline solar panel', 'solar_panels', 'unit', 30, 15, 1800000, 'Warehouse A', 1, 'in_stock'),
                    ('INV-001', 'Inverter 5kW Single Phase', 'Grid-tie inverter single phase', 'inverters', 'unit', 25, 10, 8500000, 'Warehouse B', 2, 'in_stock'),
                    ('INV-002', 'Inverter 10kW Three Phase', 'Grid-tie inverter three phase', 'inverters', 'unit', 15, 5, 15000000, 'Warehouse B', 2, 'in_stock'),
                    ('MS-001', 'Mounting System Roof Type', 'Aluminum mounting system for roof installation', 'mounting_systems', 'set', 40, 20, 1200000, 'Warehouse C', 3, 'in_stock')
                `);
            }
        } catch (error) {
            console.log('Inventory seeding error:', error.message);
        }

        // Seed purchase orders data
        try {
            const [poCount] = await connection.execute('SELECT COUNT(*) as count FROM purchase_orders');
            if (poCount[0].count === 0) {
                console.log('Seeding purchase orders data...');
                await connection.execute(`
                    INSERT INTO purchase_orders (po_number, vendor_id, project_id, order_date, expected_delivery_date, status, priority, total_amount, created_by) VALUES
                    ('PO-2024-001', 1, 1, '2024-01-15', '2024-02-15', 'approved', 'high', 125000000, 2),
                    ('PO-2024-002', 2, 2, '2024-01-20', '2024-02-20', 'pending', 'medium', 85000000, 2),
                    ('PO-2024-003', 3, 1, '2024-01-25', '2024-02-25', 'completed', 'low', 48000000, 2),
                    ('PO-2024-004', 1, 2, '2024-02-01', '2024-03-01', 'draft', 'medium', 150000000, 2),
                    ('PO-2024-005', 4, 1, '2024-02-05', '2024-03-05', 'approved', 'high', 40000000, 2)
                `);
            }
        } catch (error) {
            console.log('Purchase orders seeding error:', error.message);
        }

        // Seed engineering designs data
        try {
            const [designCount] = await connection.execute('SELECT COUNT(*) as count FROM engineering_designs');
            if (designCount[0].count === 0) {
                console.log('Seeding engineering designs data...');
                await connection.execute(`
                    INSERT INTO engineering_designs (design_number, project_id, design_name, design_type, status, priority, assigned_engineer_id, reviewer_id, version, completion_percentage, estimated_hours, actual_hours, start_date, due_date, description, created_by) VALUES
                    ('DES-001', 1, 'Preliminary Design - PLTS Rooftop PT Maju Jaya', 'preliminary', 'approved', 'high', 3, 2, '1.0', 100.00, 80, 75, '2024-01-10', '2024-01-25', 'Preliminary engineering design for 500kW rooftop solar installation', 2),
                    ('DES-002', 1, 'Detailed Engineering Design - PT Maju Jaya', 'detailed', 'in_progress', 'high', 3, 2, '2.1', 75.00, 120, 90, '2024-01-26', '2024-02-20', 'Detailed engineering design with complete specifications and calculations', 2),
                    ('DES-003', 2, 'Preliminary Design - PLTS Ground Mounted PT Agro', 'preliminary', 'review', 'medium', 3, 2, '1.0', 90.00, 60, 55, '2024-02-01', '2024-02-15', 'Preliminary design for 1MW ground mounted solar system', 2),
                    ('DES-004', 2, 'Structural Analysis - PT Agro Sejahtera', 'detailed', 'draft', 'medium', 3, 2, '1.0', 30.00, 100, 25, '2024-02-16', '2024-03-10', 'Structural analysis and foundation design for ground mounted system', 2),
                    ('DES-005', 1, 'Electrical Design - PT Maju Jaya', 'detailed', 'completed', 'high', 3, 2, '3.0', 100.00, 60, 58, '2024-01-10', '2024-02-05', 'Complete electrical design including single line diagram and specifications', 2)
                `);
            }
        } catch (error) {
            console.log('Engineering designs seeding error:', error.message);
        }

        console.log('Dashboard queries fixed and data seeded successfully!');

    } catch (error) {
        console.error('Error fixing dashboard queries:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run the function
fixDashboardQueries()
    .then(() => {
        console.log('Dashboard queries fixed and data seeded successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed to fix dashboard queries:', error);
        process.exit(1);
    });
