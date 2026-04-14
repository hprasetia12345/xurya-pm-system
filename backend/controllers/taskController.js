const { pool } = require('../middleware/auth');

// Update task status with real-time sync
const updateTaskStatus = async (req, res) => {
    try {
        const { taskId } = req.params;
        const { status, notes } = req.body;
        const user = req.user;

        // Validate status
        const validStatuses = ['todo', 'in_progress', 'done', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            });
        }

        // Check if user has access to this task
        let accessQuery = 'SELECT id, project_id, assignee_id FROM tasks WHERE id = ?';
        let accessParams = [taskId];

        if (user.role !== 'super_admin') {
            if (user.role === 'project_manager') {
                accessQuery += ' AND project_id IN (SELECT id FROM projects WHERE project_manager_id = ?)';
                accessParams.push(user.id);
            } else {
                accessQuery += ' AND assignee_id = ?';
                accessParams.push(user.id);
            }
        }

        const [taskCheck] = await pool.execute(accessQuery, accessParams);

        if (taskCheck.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found or access denied'
            });
        }

        const task = taskCheck[0];

        // Get previous status for activity log
        const [currentTask] = await pool.execute('SELECT status FROM tasks WHERE id = ?', [taskId]);
        const previousStatus = currentTask[0].status;

        // Update task status
        const updateQuery = `
            UPDATE tasks 
            SET status = ?, 
                updated_at = CURRENT_TIMESTAMP,
                ${notes ? 'notes = ?,' : ''}
                completed_at = CASE WHEN ? = 'done' THEN CURRENT_TIMESTAMP ELSE completed_at END
            WHERE id = ?
        `;
        
        const updateParams = notes ? [status, notes, status, taskId] : [status, status, taskId];
        
        await pool.execute(updateQuery, updateParams);

        // Log activity
        await pool.execute(`
            INSERT INTO activity_log (user_id, project_id, task_id, action, entity_type, created_at)
            VALUES (?, ?, ?, 'status_changed', 'task', CURRENT_TIMESTAMP)
        `, [user.id, task.project_id, taskId]);

        // Get updated task details
        const [updatedTask] = await pool.execute(`
            SELECT t.*, p.project_name, u.first_name, u.last_name
            FROM tasks t
            LEFT JOIN projects p ON t.project_id = p.id
            LEFT JOIN users_profile u ON t.assignee_id = u.id
            WHERE t.id = ?
        `, [taskId]);

        // Create notification for relevant users
        if (status === 'done' && previousStatus !== 'done') {
            // Notify project manager
            await pool.execute(`
                INSERT INTO notifications (user_id, title, message, type, entity_id, created_at)
                SELECT pm.id, 
                       'Task Completed', 
                       CONCAT('Task "', t.task_name, '" has been marked as completed by ', ?, '.'),
                       'task_completion',
                       t.id,
                       CURRENT_TIMESTAMP
                FROM tasks t
                JOIN projects p ON t.project_id = p.id
                JOIN users_profile pm ON p.project_manager_id = pm.id
                WHERE t.id = ? AND pm.id != ?
            `, [`${user.first_name} ${user.last_name}`, taskId, user.id]);

            // Notify assignee if someone else completed their task
            if (task.assignee_id !== user.id) {
                await pool.execute(`
                    INSERT INTO notifications (user_id, title, message, type, entity_id, created_at)
                    VALUES (?, 'Task Status Updated', ?, 'task_status', ?, CURRENT_TIMESTAMP)
                `, [task.assignee_id, 
                    `Your task "${updatedTask[0].task_name}" status was changed to ${status} by ${user.first_name} ${user.last_name}`,
                    taskId]);
            }
        }

        // Emit real-time update (if using WebSocket)
        // This would be implemented with Socket.io or similar
        // io.to(`project_${task.project_id}`).emit('task_updated', updatedTask[0]);

        res.json({
            success: true,
            message: 'Task status updated successfully',
            data: updatedTask[0]
        });

    } catch (error) {
        console.error('Update task status error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Get task details with real-time updates
const getTaskDetails = async (req, res) => {
    try {
        const { taskId } = req.params;
        const user = req.user;

        // Check access
        let accessQuery = `
            SELECT t.*, p.project_name, u.first_name, u.last_name,
                   pm.first_name as pm_first_name, pm.last_name as pm_last_name
            FROM tasks t
            LEFT JOIN projects p ON t.project_id = p.id
            LEFT JOIN users_profile u ON t.assignee_id = u.id
            LEFT JOIN users_profile pm ON p.project_manager_id = pm.id
            WHERE t.id = ?
        `;

        if (user.role !== 'super_admin') {
            if (user.role === 'project_manager') {
                accessQuery += ' AND p.project_manager_id = ?';
            } else {
                accessQuery += ' AND t.assignee_id = ?';
            }
        }

        let params = [taskId];
        if (user.role !== 'super_admin') {
            params.push(user.id);
        }

        const [task] = await pool.execute(accessQuery, params);

        if (task.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found or access denied'
            });
        }

        // Get task history/activities
        const [activities] = await pool.execute(`
            SELECT al.action, al.created_at, u.first_name, u.last_name
            FROM activity_log al
            LEFT JOIN users_profile u ON al.user_id = u.id
            WHERE al.task_id = ? AND al.entity_type = 'task'
            ORDER BY al.created_at DESC
            LIMIT 10
        `, [taskId]);

        // Get task comments/notes
        const [comments] = await pool.execute(`
            SELECT c.*, u.first_name, u.last_name
            FROM task_comments c
            LEFT JOIN users_profile u ON c.user_id = u.id
            WHERE c.task_id = ?
            ORDER BY c.created_at DESC
        `, [taskId]);

        res.json({
            success: true,
            data: {
                task: task[0],
                activities: activities,
                comments: comments
            }
        });

    } catch (error) {
        console.error('Get task details error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Add task comment
const addTaskComment = async (req, res) => {
    try {
        const { taskId } = req.params;
        const { comment } = req.body;
        const user = req.user;

        // Validate comment
        if (!comment || comment.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Comment cannot be empty'
            });
        }

        // Check access
        const [taskCheck] = await pool.execute(`
            SELECT t.id, t.project_id, t.assignee_id, p.project_manager_id
            FROM tasks t
            LEFT JOIN projects p ON t.project_id = p.id
            WHERE t.id = ?
        `, [taskId]);

        if (taskCheck.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        const task = taskCheck[0];
        const hasAccess = user.role === 'super_admin' || 
                        (user.role === 'project_manager' && task.project_manager_id === user.id) ||
                        task.assignee_id === user.id;

        if (!hasAccess) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }

        // Add comment
        const [result] = await pool.execute(`
            INSERT INTO task_comments (task_id, user_id, comment, created_at)
            VALUES (?, ?, ?, CURRENT_TIMESTAMP)
        `, [taskId, user.id, comment.trim()]);

        // Get the added comment
        const [newComment] = await pool.execute(`
            SELECT c.*, u.first_name, u.last_name
            FROM task_comments c
            LEFT JOIN users_profile u ON c.user_id = u.id
            WHERE c.id = ?
        `, [result.insertId]);

        // Log activity
        await pool.execute(`
            INSERT INTO activity_log (user_id, project_id, task_id, action, entity_type, created_at)
            VALUES (?, ?, ?, 'comment_added', 'task', CURRENT_TIMESTAMP)
        `, [user.id, task.project_id, taskId]);

        // Notify relevant users
        if (task.assignee_id !== user.id) {
            await pool.execute(`
                INSERT INTO notifications (user_id, title, message, type, entity_id, created_at)
                VALUES (?, 'New Comment', ?, 'task_comment', ?, CURRENT_TIMESTAMP)
            `, [task.assignee_id, 
                `New comment on task "${taskCheck[0].task_name}" from ${user.first_name} ${user.last_name}`,
                taskId]);
        }

        res.json({
            success: true,
            message: 'Comment added successfully',
            data: newComment[0]
        });

    } catch (error) {
        console.error('Add task comment error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Create task_comments table if not exists

async function createTaskCommentsTable() {
    try {
        const connection = await pool.getConnection();
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS task_comments (
                id INT AUTO_INCREMENT PRIMARY KEY,
                task_id INT NOT NULL,
                user_id INT NOT NULL,
                comment TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
                FOREIGN KEY (user_id) REFERENCES users_profile(id),
                INDEX idx_task_id (task_id),
                INDEX idx_user_id (user_id),
                INDEX idx_created_at (created_at)
            )
        `);

        await connection.release();
        console.log('Task comments table created successfully');
    } catch (error) {
        console.error('Error creating task comments table:', error);
    }
};

module.exports = {
    updateTaskStatus,
    getTaskDetails,
    addTaskComment,
    createTaskCommentsTable
};
