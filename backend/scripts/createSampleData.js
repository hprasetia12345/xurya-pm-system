const mysql = require('mysql2/promise');

async function createSampleData() {
    let connection;
    
    try {
        // Create database connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Connected to database successfully');

        // Clear existing data
        console.log('Clearing existing data...');
        await connection.execute('SET FOREIGN_KEY_CHECKS = 0');
        await connection.execute('DELETE FROM tasks');
        await connection.execute('DELETE FROM projects');
        await connection.execute('DELETE FROM users_profile');
        await connection.execute('SET FOREIGN_KEY_CHECKS = 1');

        // Insert Users data based on Xurya-OPS-Team-JobDesc
        console.log('Seeding users data...');
        const users = [
            {
                email: 'admin@xurya.com',
                first_name: 'Super',
                last_name: 'Admin',
                role: 'super_admin',
                department: 'Management',
                phone: '021-5550001',
                password: 'admin123'
            },
            {
                email: 'masviki.agam@xurya.com',
                first_name: 'Masviki',
                last_name: 'Agam',
                role: 'project_manager',
                department: 'OPS/Project',
                phone: '021-5550002',
                password: 'password123'
            },
            {
                email: 'monika.adriani@xurya.com',
                first_name: 'Monika',
                last_name: 'Adriani',
                role: 'engineering_lead',
                department: 'Engineering',
                phone: '021-5550003',
                password: 'password123'
            },
            {
                email: 'iqbal.januari@xurya.com',
                first_name: 'Iqbal',
                last_name: 'Januari',
                role: 'scm_manager',
                department: 'SCM',
                phone: '021-5550004',
                password: 'password123'
            },
            {
                email: 'budi.santoso@xurya.com',
                first_name: 'Budi',
                last_name: 'Santoso',
                role: 'procurement_staff',
                department: 'SCM',
                phone: '021-5550005',
                password: 'password123'
            },
            {
                email: 'siti.nurhaliza@xurya.com',
                first_name: 'Siti',
                last_name: 'Nurhaliza',
                role: 'engineering_staff',
                department: 'Engineering',
                phone: '021-5550006',
                password: 'password123'
            },
            {
                email: 'ahmad.fauzi@xurya.com',
                first_name: 'Ahmad',
                last_name: 'Fauzi',
                role: 'engineering_staff',
                department: 'Engineering',
                phone: '021-5550007',
                password: 'password123'
            },
            {
                email: 'diana.putri@xurya.com',
                first_name: 'Diana',
                last_name: 'Putri',
                role: 'sales_marketing',
                department: 'Sales & Marketing',
                phone: '021-5550008',
                password: 'password123'
            },
            {
                email: 'rudi.hartono@xurya.com',
                first_name: 'Rudi',
                last_name: 'Hartono',
                role: 'finance_accounting',
                department: 'F&A',
                phone: '021-5550009',
                password: 'password123'
            },
            {
                email: 'andika.wijaya@xurya.com',
                first_name: 'Andika',
                last_name: 'Wijaya',
                role: 'government_relation',
                department: "Gov't Relation",
                phone: '021-5550010',
                password: 'password123'
            }
        ];

        for (const user of users) {
            await connection.execute(`
                INSERT INTO users_profile (email, first_name, last_name, role, department, phone, password, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            `, [user.email, user.first_name, user.last_name, user.role, user.department, user.phone, user.password]);
            console.log(`User inserted: ${user.email} - ${user.role}`);
        }

        // Get user IDs for foreign key references
        const [userIds] = await connection.execute('SELECT id, email, role FROM users_profile');
        const userIdMap = {};
        userIds.forEach(user => {
            userIdMap[user.email] = user.id;
        });

        // Insert Projects data
        console.log('Seeding projects data...');
        const projects = [
            {
                project_name: 'PLTS Rooftop - PT Maju Jaya',
                description: '500kW rooftop solar installation for PT Maju Jaya manufacturing facility',
                location: 'Jakarta, Indonesia',
                customer: 'PT Maju Jaya',
                capacity_kw: 500,
                status: 'construction',
                phase: 'Construction',
                start_date: '2024-01-15',
                target_completion_date: '2024-06-30',
                project_manager_email: 'masviki.agam@xurya.com'
            },
            {
                project_name: 'PLTS Ground Mounted - PT Agro Sejahtera',
                description: '1MW ground mounted solar system for PT Agro Sejahtera agricultural facility',
                location: 'Bogor, Indonesia',
                customer: 'PT Agro Sejahtera',
                capacity_kw: 1000,
                status: 'design',
                phase: 'Feasibility Study',
                start_date: '2024-02-01',
                target_completion_date: '2024-12-31',
                project_manager_email: 'masviki.agam@xurya.com'
            },
            {
                project_name: 'PLTS Rooftop - PT Teknologi Indonesia',
                description: '300kW rooftop solar installation for PT Teknologi Indonesia office building',
                location: 'Tangerang, Indonesia',
                customer: 'PT Teknologi Indonesia',
                capacity_kw: 300,
                status: 'planning',
                phase: 'Sales Pitch',
                start_date: '2024-03-01',
                target_completion_date: '2024-08-31',
                project_manager_email: 'masviki.agam@xurya.com'
            },
            {
                project_name: 'PLTS Carport - PT Retail Maju',
                description: '200kW solar carport for PT Retail Maju shopping center',
                location: 'Surabaya, Indonesia',
                customer: 'PT Retail Maju',
                capacity_kw: 200,
                status: 'planning',
                phase: 'Sales Lead',
                start_date: '2024-04-01',
                target_completion_date: '2024-09-30',
                project_manager_email: 'masviki.agam@xurya.com'
            },
            {
                project_name: 'PLTS Floating - PT Energy Solutions',
                description: '750kW floating solar system for PT Energy Solutions reservoir',
                location: 'Bandung, Indonesia',
                customer: 'PT Energy Solutions',
                capacity_kw: 750,
                status: 'design',
                phase: 'Negotiation',
                start_date: '2024-05-01',
                target_completion_date: '2025-03-31',
                project_manager_email: 'masviki.agam@xurya.com'
            }
        ];

        const projectIds = [];
        for (const project of projects) {
            const projectManagerId = userIdMap[project.project_manager_email] || null;
            const [result] = await connection.execute(`
                INSERT INTO projects (project_name, description, location, customer, capacity_kw, status, phase, start_date, target_completion_date, project_manager_id, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            `, [
                project.project_name,
                project.description,
                project.location,
                project.customer,
                project.capacity_kw,
                project.status,
                project.phase,
                project.start_date,
                project.target_completion_date,
                projectManagerId
            ]);
            projectIds.push(result.insertId);
            console.log(`Project inserted: ${project.project_name}`);
        }

        // Insert Tasks data
        console.log('Seeding tasks data...');
        const tasks = [
            // Tasks for Project 1 - PT Maju Jaya
            {
                task_name: 'Site Survey and Assessment',
                description: 'Conduct detailed site survey and technical assessment',
                project_index: 0,
                assignee_email: 'monika.adriani@xurya.com',
                status: 'completed',
                priority: 'high',
                due_date: '2024-01-20',
                estimated_hours: 40
            },
            {
                task_name: 'Structural Analysis',
                description: 'Perform structural analysis for roof mounting system',
                project_index: 0,
                assignee_email: 'siti.nurhaliza@xurya.com',
                status: 'completed',
                priority: 'high',
                due_date: '2024-01-25',
                estimated_hours: 60
            },
            {
                task_name: 'Electrical Design',
                description: 'Design electrical system and single line diagram',
                project_index: 0,
                assignee_email: 'ahmad.fauzi@xurya.com',
                status: 'in_progress',
                priority: 'high',
                due_date: '2024-02-10',
                estimated_hours: 80
            },
            {
                task_name: 'Procurement of Solar Panels',
                description: 'Procure 500kW solar panels from approved vendors',
                project_index: 0,
                assignee_email: 'iqbal.januari@xurya.com',
                status: 'in_progress',
                priority: 'high',
                due_date: '2024-02-15',
                estimated_hours: 40
            },
            {
                task_name: 'Installation Planning',
                description: 'Create detailed installation schedule and methodology',
                project_index: 0,
                assignee_email: 'masviki.agam@xurya.com',
                status: 'todo',
                priority: 'medium',
                due_date: '2024-02-20',
                estimated_hours: 30
            },
            
            // Tasks for Project 2 - PT Agro Sejahtera
            {
                task_name: 'Feasibility Study',
                description: 'Conduct comprehensive feasibility study for 1MW system',
                project_index: 1,
                assignee_email: 'monika.adriani@xurya.com',
                status: 'in_progress',
                priority: 'high',
                due_date: '2024-03-15',
                estimated_hours: 120
            },
            {
                task_name: 'Land Survey',
                description: 'Survey land area and topography for installation',
                project_index: 1,
                assignee_email: 'siti.nurhaliza@xurya.com',
                status: 'in_progress',
                priority: 'high',
                due_date: '2024-03-20',
                estimated_hours: 60
            },
            {
                task_name: 'Environmental Impact Assessment',
                description: 'Prepare EIA report for ground mounted system',
                project_index: 1,
                assignee_email: 'andika.wijaya@xurya.com',
                status: 'todo',
                priority: 'medium',
                due_date: '2024-04-01',
                estimated_hours: 80
            },
            
            // Tasks for Project 3 - PT Teknologi Indonesia
            {
                task_name: 'Initial Site Visit',
                description: 'Conduct initial site visit and preliminary assessment',
                project_index: 2,
                assignee_email: 'diana.putri@xurya.com',
                status: 'completed',
                priority: 'high',
                due_date: '2024-03-05',
                estimated_hours: 20
            },
            {
                task_name: 'Load Analysis',
                description: 'Analyze electrical load and consumption patterns',
                project_index: 2,
                assignee_email: 'ahmad.fauzi@xurya.com',
                status: 'in_progress',
                priority: 'high',
                due_date: '2024-03-25',
                estimated_hours: 40
            },
            {
                task_name: 'Cost Estimation',
                description: 'Prepare detailed cost estimation and ROI analysis',
                project_index: 2,
                assignee_email: 'rudi.hartono@xurya.com',
                status: 'todo',
                priority: 'medium',
                due_date: '2024-04-10',
                estimated_hours: 30
            },
            
            // Tasks for Project 4 - PT Retail Maju
            {
                task_name: 'Customer Meeting',
                description: 'Initial meeting with customer to discuss requirements',
                project_index: 3,
                assignee_email: 'diana.putri@xurya.com',
                status: 'completed',
                priority: 'high',
                due_date: '2024-04-05',
                estimated_hours: 10
            },
            {
                task_name: 'Proposal Preparation',
                description: 'Prepare technical and commercial proposal',
                project_index: 3,
                assignee_email: 'diana.putri@xurya.com',
                status: 'in_progress',
                priority: 'high',
                due_date: '2024-04-15',
                estimated_hours: 30
            },
            
            // Tasks for Project 5 - PT Energy Solutions
            {
                task_name: 'Technical Assessment',
                description: 'Assess technical feasibility of floating solar',
                project_index: 4,
                assignee_email: 'monika.adriani@xurya.com',
                status: 'in_progress',
                priority: 'high',
                due_date: '2024-05-15',
                estimated_hours: 80
            },
            {
                task_name: 'Negotiation Support',
                description: 'Provide technical support during contract negotiation',
                project_index: 4,
                assignee_email: 'masviki.agam@xurya.com',
                status: 'todo',
                priority: 'high',
                due_date: '2024-05-20',
                estimated_hours: 40
            }
        ];

        for (const task of tasks) {
            const projectId = projectIds[task.project_index];
            const assigneeId = userIdMap[task.assignee_email] || null;
            
            await connection.execute(`
                INSERT INTO tasks (task_name, description, project_id, assignee_id, status, priority, due_date, estimated_hours, actual_hours, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
            `, [
                task.task_name,
                task.description,
                projectId,
                assigneeId,
                task.status,
                task.priority,
                task.due_date,
                task.estimated_hours,
                0 // actual_hours starts at 0
            ]);
            console.log(`Task inserted: ${task.task_name}`);
        }

        // Display summary
        const [userCount] = await connection.execute('SELECT COUNT(*) as count FROM users_profile');
        const [projectCount] = await connection.execute('SELECT COUNT(*) as count FROM projects');
        const [taskCount] = await connection.execute('SELECT COUNT(*) as count FROM tasks');

        console.log('\n=== Database Seeding Summary ===');
        console.log(`Users: ${userCount[0].count}`);
        console.log(`Projects: ${projectCount[0].count}`);
        console.log(`Tasks: ${taskCount[0].count}`);
        console.log('================================\n');

        console.log('Sample data created successfully!');

    } catch (error) {
        console.error('Error creating sample data:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run the function
createSampleData()
    .then(() => {
        console.log('Sample data creation completed successfully!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('Failed to create sample data:', error);
        process.exit(1);
    });
