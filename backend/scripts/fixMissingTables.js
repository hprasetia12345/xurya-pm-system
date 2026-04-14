const { pool } = require('../middleware/auth');

const createMissingTables = async () => {
    try {
        console.log('Creating missing tables...');

        // Create activity_log table
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS activity_log (
                id INT AUTO_INCREMENT PRIMARY KEY,
                project_id INT,
                user_id INT NOT NULL,
                action VARCHAR(100) NOT NULL,
                entity_type VARCHAR(50) NOT NULL,
                entity_id INT,
                old_values JSON,
                new_values JSON,
                description TEXT,
                ip_address VARCHAR(45),
                user_agent TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                -- FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                -- FOREIGN KEY (user_id) REFERENCES users_profile(id)
                INDEX idx_activity_log_project (project_id),
                INDEX idx_activity_log_user (user_id)
            )
        `);
        console.log('Table activity_log created successfully');

        // Create notifications table
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS notifications (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                title VARCHAR(255) NOT NULL,
                message TEXT NOT NULL,
                notification_type ENUM('task_assigned', 'task_updated', 'project_update', 'approval_required', 'deadline_reminder', 'system') NOT NULL,
                related_entity_type VARCHAR(50),
                related_entity_id INT,
                is_read BOOLEAN DEFAULT FALSE,
                is_sent BOOLEAN DEFAULT FALSE,
                sent_date TIMESTAMP NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                -- FOREIGN KEY (user_id) REFERENCES users_profile(id) ON DELETE CASCADE
                INDEX idx_notifications_user (user_id),
                INDEX idx_notifications_read (is_read)
            )
        `);
        console.log('Table notifications created successfully');

        // Create documents table
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS documents (
                id INT AUTO_INCREMENT PRIMARY KEY,
                project_id INT,
                task_id INT,
                design_id INT,
                document_name VARCHAR(255) NOT NULL,
                document_type ENUM('contract', 'drawing', 'report', 'certificate', 'invoice', 'permit', 'photo', 'other') NOT NULL,
                file_url TEXT NOT NULL,
                file_size BIGINT,
                file_format VARCHAR(20),
                description TEXT,
                uploaded_by INT NOT NULL,
                version VARCHAR(20) DEFAULT '1.0',
                is_latest BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                -- FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
                -- FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
                -- FOREIGN KEY (design_id) REFERENCES engineering_designs(id) ON DELETE CASCADE,
                -- FOREIGN KEY (uploaded_by) REFERENCES users_profile(id)
                INDEX idx_documents_project (project_id),
                INDEX idx_documents_task (task_id)
            )
        `);
        console.log('Table documents created successfully');

        // Create some sample activity log entries
        await pool.execute(`
            INSERT INTO activity_log (user_id, action, entity_type, entity_id, description) VALUES
            (1, 'created', 'project', 1, 'Created project: PLTS Rooftop - PT Maju Jaya'),
            (1, 'created', 'project', 2, 'Created project: PLTS Ground Mounted - PT Agro Sejahtera'),
            (1, 'created', 'task', 1, 'Created task: Site Survey and Measurement'),
            (1, 'created', 'task', 2, 'Created task: Structural Analysis Report'),
            (1, 'created', 'task', 3, 'Created task: Land Acquisition Survey')
        `);
        console.log('Sample activity log entries created');

        // Create some sample notifications
        await pool.execute(`
            INSERT INTO notifications (user_id, title, message, notification_type, related_entity_type, related_entity_id) VALUES
            (1, 'New Task Assigned', 'You have been assigned to task: Site Survey and Measurement', 'task_assigned', 'task', 1),
            (1, 'Task Deadline Approaching', 'Task "Site Survey and Measurement" is due soon', 'deadline_reminder', 'task', 1),
            (2, 'New Project Available', 'New project "PLTS Rooftop - PT Maju Jaya" is available for review', 'project_update', 'project', 1)
        `);
        console.log('Sample notifications created');

        console.log('Missing tables created successfully!');

    } catch (error) {
        console.error('Error creating missing tables:', error);
    } finally {
        process.exit(0);
    }
};

createMissingTables();
