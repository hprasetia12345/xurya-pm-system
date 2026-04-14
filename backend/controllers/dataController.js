const { pool } = require('../middleware/auth');

// Get user projects with enhanced data security and department-specific filtering
const getUserProjects = async (req, res) => {
    try {
        const user = req.user;
        const { page = 1, limit = 10, search = '', status = '', phase = '' } = req.query;
        const projectsOffset = (page - 1) * limit;

        // Auth Check: Validate user authentication
        if (!user || !user.email || !user.role || !user.department) {
            return res.status(401).json({
                success: false,
                message: 'Invalid user authentication data'
            });
        }

        console.log(`Projects access: ${user.email} (${user.role} - ${user.department})`);

        let query = '';
        let params = [];
        let whereConditions = [];

        // Enhanced role-based filtering with department security
        if (user.role === 'super_admin') {
            // Super admin sees all projects
            query = `
                SELECT p.*, 
                       u.first_name, u.last_name,
                       COUNT(t.id) as task_count,
                       COUNT(CASE WHEN t.status = 'done' THEN 1 END) as completed_tasks
                FROM projects p
                LEFT JOIN users_profile u ON p.project_manager_id = u.id
                LEFT JOIN tasks t ON p.id = t.project_id
            `;
        } else {
            // Data Security: Users can only see projects from their department or assigned tasks
            if (user.department === 'Engineering') {
                // Engineering users see projects with engineering tasks
                query = `
                    SELECT DISTINCT p.*, 
                           u.first_name, u.last_name,
                           (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND department = 'Engineering') as task_count,
                           (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND department = 'Engineering' AND status = 'done') as completed_tasks
                    FROM projects p
                    LEFT JOIN users_profile u ON p.project_manager_id = u.id
                    LEFT JOIN tasks t ON p.id = t.project_id
                    WHERE (t.department = 'Engineering' AND t.assignee_id = ?) OR p.project_manager_id = ?
                `;
                params.push(user.id, user.id);
            } else if (user.department === 'SCM') {
                // SCM users see projects with procurement tasks
                query = `
                    SELECT DISTINCT p.*, 
                           u.first_name, u.last_name,
                           (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND department = 'SCM') as task_count,
                           (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND department = 'SCM' AND status = 'done') as completed_tasks
                    FROM projects p
                    LEFT JOIN users_profile u ON p.project_manager_id = u.id
                    LEFT JOIN tasks t ON p.id = t.project_id
                    WHERE (t.department = 'SCM' AND t.assignee_id = ?) OR p.project_manager_id = ?
                `;
                params.push(user.id, user.id);
            } else {
                // Other departments: only see assigned tasks
                query = `
                    SELECT DISTINCT p.*, 
                           u.first_name, u.last_name,
                           (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND assignee_id = ?) as task_count,
                           (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND assignee_id = ? AND status = 'done') as completed_tasks
                    FROM projects p
                    LEFT JOIN users_profile u ON p.project_manager_id = u.id
                    LEFT JOIN tasks t ON p.id = t.project_id
                    WHERE t.assignee_id = ?
                `;
                params.push(user.id, user.id, user.id);
            }
        }
        
        // Add additional filters
        if (status) {
            whereConditions.push(`p.status = ?`);
            params.push(status);
        }
        
        if (phase) {
            whereConditions.push(`p.phase = ?`);
            params.push(phase);
        }
        
        if (search) {
            whereConditions.push(`(p.project_name LIKE ? OR p.customer LIKE ? OR p.location LIKE ?)`);
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }
        
        // Combine WHERE conditions
        if (whereConditions.length > 0) {
            query += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        
        // Add GROUP BY and ORDER BY
        query += ` GROUP BY p.id ORDER BY p.created_at DESC`;
        
        // Add pagination
        const paginationOffset = (page - 1) * limit;
        query += ` LIMIT ? OFFSET ?`;
        params.push(parseInt(limit), paginationOffset);
        
        const [projects] = await pool.execute(query, params);
        
        // Get total count for pagination
        let countQuery = 'SELECT COUNT(DISTINCT p.id) as total FROM projects p';
        let countParams = [];
        let countWhereConditions = [];
        
        if (user.role === 'project_manager') {
            countQuery += ' WHERE p.project_manager_id = ?';
            countParams.push(user.id);
        } else if (user.role !== 'super_admin') {
            countQuery += ' LEFT JOIN tasks t ON p.id = t.project_id WHERE t.assignee_id = ? OR p.project_manager_id = ?';
            countParams.push(user.id, user.id);
        }
        
        if (status) {
            countWhereConditions.push(`p.status = ?`);
            countParams.push(status);
        }
        
        if (phase) {
            countWhereConditions.push(`p.phase = ?`);
            countParams.push(phase);
        }
        
        if (search) {
            countWhereConditions.push(`(p.project_name LIKE ? OR p.customer LIKE ? OR p.location LIKE ?)`);
            countParams.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }
        
        if (countWhereConditions.length > 0) {
            if (user.role === 'project_manager') {
                countQuery += ` AND ${countWhereConditions.join(' AND ')}`;
            } else if (user.role !== 'super_admin') {
                countQuery += ` AND ${countWhereConditions.join(' AND ')}`;
            } else {
                countQuery += ` WHERE ${countWhereConditions.join(' AND ')}`;
            }
        }
        
        const [countResult] = await pool.execute(countQuery, countParams);
        const totalProjects = countResult[0].total;
        
        res.json({
            success: true,
            data: {
                projects: projects,
                pagination: {
                    current_page: parseInt(page),
                    per_page: parseInt(limit),
                    total: totalProjects,
                    total_pages: Math.ceil(totalProjects / limit)
                }
            }
        });
        
    } catch (error) {
        console.error('Get user projects error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Get User's Tasks (with enhanced data security and department-specific filtering)
const getUserTasks = async (req, res) => {
    try {
        const user = req.user;
        const { page = 1, limit = 10, status, priority, project_id, search } = req.query;
        const tasksPaginationOffset = (page - 1) * limit;

        // Auth Check: Validate user authentication
        if (!user || !user.email || !user.role || !user.department) {
            return res.status(401).json({
                success: false,
                message: 'Invalid user authentication data'
            });
        }

        console.log(`Tasks access: ${user.email} (${user.role} - ${user.department})`);
        
        let query = `
            SELECT t.*, 
                   p.project_name, p.customer,
                   u.first_name as reporter_first_name, u.last_name as reporter_last_name,
                   a.first_name as assignee_first_name, a.last_name as assignee_last_name
            FROM tasks t
            LEFT JOIN projects p ON t.project_id = p.id
            LEFT JOIN users_profile u ON t.reporter_id = u.id
            LEFT JOIN users_profile a ON t.assignee_id = a.id
        `;
        
        let params = [];
        let whereConditions = [];
        
        // Build WHERE clause based on user role
        if (user.role === 'super_admin') {
            // Super admin can see all tasks
        } else if (user.role === 'project_manager') {
            // Project manager can see tasks for their projects
            whereConditions.push(`t.project_id IN (SELECT id FROM projects WHERE project_manager_id = ?)`);
            params.push(user.id);
        } else {
            // Other users can see tasks assigned to them
            whereConditions.push(`t.assignee_id = ?`);
            params.push(user.id);
        }
        
        // Add additional filters
        if (status) {
            whereConditions.push(`t.status = ?`);
            params.push(status);
        }
        
        if (priority) {
            whereConditions.push(`t.priority = ?`);
            params.push(priority);
        }
        
        if (project_id) {
            whereConditions.push(`t.project_id = ?`);
            params.push(project_id);
        }
        
        if (search) {
            whereConditions.push(`(t.task_name LIKE ? OR t.description LIKE ?)`);
            params.push(`%${search}%`, `%${search}%`);
        }
        
        // Combine WHERE conditions
        if (whereConditions.length > 0) {
            query += ` WHERE ${whereConditions.join(' AND ')}`;
        }
        
        // Add ORDER BY and pagination
        query += ` ORDER BY t.due_date ASC, t.priority DESC`;
        
        query += ` LIMIT ? OFFSET ?`;
        params.push(parseInt(limit), tasksPaginationOffset);
        
        const [tasks] = await pool.execute(query, params);
        
        // Get total count for pagination
        let countQuery = 'SELECT COUNT(*) as total FROM tasks t';
        let countParams = [];
        let countWhereConditions = [];
        
        if (user.role === 'project_manager') {
            countWhereConditions.push(`t.project_id IN (SELECT id FROM projects WHERE project_manager_id = ?)`);
            countParams.push(user.id);
        } else if (user.role !== 'super_admin') {
            countWhereConditions.push(`t.assignee_id = ?`);
            countParams.push(user.id);
        }
        
        if (status) {
            countWhereConditions.push(`t.status = ?`);
            countParams.push(status);
        }
        
        if (priority) {
            countWhereConditions.push(`t.priority = ?`);
            countParams.push(priority);
        }
        
        if (project_id) {
            countWhereConditions.push(`t.project_id = ?`);
            countParams.push(project_id);
        }
        
        if (search) {
            countWhereConditions.push(`(t.task_name LIKE ? OR t.description LIKE ?)`);
            countParams.push(`%${search}%`, `%${search}%`);
        }
        
        if (countWhereConditions.length > 0) {
            countQuery += ` WHERE ${countWhereConditions.join(' AND ')}`;
        }
        
        const [countResult] = await pool.execute(countQuery, countParams);
        const totalTasks = countResult[0].total;
        
        res.json({
            success: true,
            data: {
                tasks: tasks,
                pagination: {
                    current_page: parseInt(page),
                    per_page: parseInt(limit),
                    total: totalTasks,
                    total_pages: Math.ceil(totalTasks / limit)
                }
            }
        });
        
    } catch (error) {
        console.error('Get user tasks error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Get Project Details (with optimized queries)
const getProjectDetails = async (req, res) => {
    try {
        const { projectId } = req.params;
        const user = req.user;
        
        // Check if user has access to this project
        let accessQuery = 'SELECT id FROM projects WHERE id = ?';
        let accessParams = [projectId];
        
        if (user.role !== 'super_admin') {
            if (user.role === 'project_manager') {
                accessQuery += ' AND project_manager_id = ?';
                accessParams.push(user.id);
            } else {
                accessQuery += ' AND id IN (SELECT DISTINCT project_id FROM tasks WHERE assignee_id = ?)';
                accessParams.push(user.id);
            }
        }
        
        const [accessCheck] = await pool.execute(accessQuery, accessParams);
        
        if (accessCheck.length === 0) {
            return res.status(403).json({
                success: false,
                message: 'Access denied to this project'
            });
        }
        
        // Get project details with optimized query
        const [projects] = await pool.execute(`
            SELECT p.*, 
                   u.first_name, u.last_name,
                   (SELECT COUNT(*) FROM tasks WHERE project_id = p.id) as total_tasks,
                   (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND status = 'done') as completed_tasks,
                   (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND status = 'in_progress') as in_progress_tasks,
                   (SELECT COUNT(*) FROM tasks WHERE project_id = p.id AND due_date < CURDATE() AND status != 'done') as overdue_tasks
            FROM projects p
            LEFT JOIN users_profile u ON p.project_manager_id = u.id
            WHERE p.id = ?
        `, [projectId]);
        
        if (projects.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }
        
        const project = projects[0];
        
        // Get project phases
        const [phases] = await pool.execute(`
            SELECT * FROM project_phases 
            WHERE project_id = ? 
            ORDER BY start_date ASC
        `, [projectId]);
        
        // Get project tasks with assignee info
        const [tasks] = await pool.execute(`
            SELECT t.*, 
                   u.first_name, u.last_name
            FROM tasks t
            LEFT JOIN users_profile u ON t.assignee_id = u.id
            WHERE t.project_id = ?
            ORDER BY t.due_date ASC
        `, [projectId]);
        
        // Get project documents
        const [documents] = await pool.execute(`
            SELECT * FROM documents 
            WHERE project_id = ?
            ORDER BY created_at DESC
        `, [projectId]);
        
        res.json({
            success: true,
            data: {
                project: {
                    ...project,
                    phases,
                    tasks,
                    documents
                }
            }
        });
        
    } catch (error) {
        console.error('Get project details error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Get Dashboard Data (optimized for performance with department context)
const getDashboardData = async (req, res) => {
    try {
        const user = req.user;
        
        // Auth Check: Validate user email, role, and department
        if (!user || !user.email || !user.role || !user.department) {
            return res.status(401).json({
                success: false,
                message: 'Invalid user authentication data'
            });
        }
        
        console.log(`Dashboard access: ${user.email} (${user.role} - ${user.department})`);
        
        let dashboardData = {};
        
        // Get user-specific statistics with department context
        if (user.role === 'super_admin') {
            // Super admin sees all statistics
            const [projectStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_projects,
                    COUNT(CASE WHEN status = 'planning' THEN 1 END) as planning_projects,
                    COUNT(CASE WHEN status = 'construction' THEN 1 END) as construction_projects,
                    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_projects,
                    SUM(capacity_kw) as total_capacity
                FROM projects
            `);
            
            const [taskStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_tasks,
                    COUNT(CASE WHEN status = 'todo' THEN 1 END) as todo_tasks,
                    COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_tasks,
                    COUNT(CASE WHEN status = 'done' THEN 1 END) as done_tasks,
                    COUNT(CASE WHEN due_date < CURDATE() AND status != 'done' THEN 1 END) as overdue_tasks
                FROM tasks
            `);
            
            const [userStats] = await pool.execute(`
                SELECT COUNT(*) as total_users FROM users_profile WHERE is_active = 1
            `);
            
            dashboardData = {
                projects: projectStats[0],
                tasks: taskStats[0],
                users: userStats[0]
            };
            
        } else if (user.role === 'project_manager') {
            // Project manager sees their projects statistics
            const [projectStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_projects,
                    COUNT(CASE WHEN status = 'planning' THEN 1 END) as planning_projects,
                    COUNT(CASE WHEN status = 'construction' THEN 1 END) as construction_projects,
                    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_projects,
                    SUM(capacity_kw) as total_capacity
                FROM projects
                WHERE project_manager_id = ?
            `, [user.id]);
            
            const [taskStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_tasks,
                    COUNT(CASE WHEN status = 'todo' THEN 1 END) as todo_tasks,
                    COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_tasks,
                    COUNT(CASE WHEN status = 'done' THEN 1 END) as done_tasks,
                    COUNT(CASE WHEN due_date < CURDATE() AND status != 'done' THEN 1 END) as overdue_tasks
                FROM tasks t
                WHERE t.project_id IN (SELECT id FROM projects WHERE project_manager_id = ?)
            `, [user.id]);
            
            dashboardData = {
                projects: projectStats[0],
                tasks: taskStats[0]
            };
            
        } else if (user.department === 'SCM' || user.role === 'scm_manager' || user.role === 'procurement_staff') {
            // SCM Department - Focus on vendors, inventory, and purchase orders
            const [vendorStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_vendors,
                    COUNT(CASE WHEN status = 'active' THEN 1 END) as active_vendors,
                    COUNT(CASE WHEN status = 'inactive' THEN 1 END) as inactive_vendors
                FROM vendors
            `);
            
            const [inventoryStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_items,
                    SUM(quantity) as total_quantity,
                    COUNT(CASE WHEN quantity <= min_stock_level THEN 1 END) as low_stock_items,
                    SUM(CASE WHEN quantity > 0 THEN unit_cost * quantity ELSE 0 END) as total_value
                FROM inventory
            `);
            
            const [purchaseOrderStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_orders,
                    COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
                    COUNT(CASE WHEN status = 'approved' THEN 1 END) as approved_orders,
                    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders,
                    SUM(CASE WHEN status = 'pending' THEN total_amount ELSE 0 END) as pending_amount,
                    SUM(total_amount) as total_order_value
                FROM purchase_orders
            `);
            
            const [taskStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_tasks,
                    COUNT(CASE WHEN status = 'todo' THEN 1 END) as todo_tasks,
                    COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_tasks,
                    COUNT(CASE WHEN status = 'done' THEN 1 END) as done_tasks,
                    COUNT(CASE WHEN due_date < CURDATE() AND status != 'done' THEN 1 END) as overdue_tasks
                FROM tasks
                WHERE assignee_id = ?
            `, [user.id]);
            
            dashboardData = {
                vendors: vendorStats[0],
                inventory: inventoryStats[0],
                purchase_orders: purchaseOrderStats[0],
                tasks: taskStats[0]
            };
            
        } else if (user.department === 'Engineering' || user.role === 'engineering_lead') {
            // Engineering Department - Focus on designs and technical documents
            const [designStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_designs,
                    COUNT(CASE WHEN status = 'preliminary' THEN 1 END) as preliminary_designs,
                    COUNT(CASE WHEN status = 'detailed' THEN 1 END) as detailed_designs,
                    COUNT(CASE WHEN status = 'approved' THEN 1 END) as approved_designs,
                    COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_designs
                FROM engineering_designs
            `);
            
            const [documentStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_documents,
                    COUNT(CASE WHEN document_type = 'preliminary_design' THEN 1 END) as preliminary_docs,
                    COUNT(CASE WHEN document_type = 'ded' THEN 1 END) as ded_docs,
                    COUNT(CASE WHEN document_type = 'technical_spec' THEN 1 END) as technical_specs
                FROM documents
                WHERE document_type IN ('preliminary_design', 'ded', 'technical_spec')
            `);
            
            const [taskStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_tasks,
                    COUNT(CASE WHEN status = 'todo' THEN 1 END) as todo_tasks,
                    COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_tasks,
                    COUNT(CASE WHEN status = 'done' THEN 1 END) as done_tasks,
                    COUNT(CASE WHEN due_date < CURDATE() AND status != 'done' THEN 1 END) as overdue_tasks
                FROM tasks
                WHERE assignee_id = ?
            `, [user.id]);
            
            dashboardData = {
                designs: designStats[0],
                documents: documentStats[0],
                tasks: taskStats[0]
            };
            
        } else {
            // Other users see their assigned tasks statistics
            const [taskStats] = await pool.execute(`
                SELECT 
                    COUNT(*) as total_tasks,
                    COUNT(CASE WHEN status = 'todo' THEN 1 END) as todo_tasks,
                    COUNT(CASE WHEN status = 'in_progress' THEN 1 END) as in_progress_tasks,
                    COUNT(CASE WHEN status = 'done' THEN 1 END) as done_tasks,
                    COUNT(CASE WHEN due_date < CURDATE() AND status != 'done' THEN 1 END) as overdue_tasks
                FROM tasks
                WHERE assignee_id = ?
            `, [user.id]);
            
            const [projectCount] = await pool.execute(`
                SELECT COUNT(DISTINCT project_id) as assigned_projects
                FROM tasks
                WHERE assignee_id = ?
            `, [user.id]);
            
            dashboardData = {
                tasks: taskStats[0],
                assigned_projects: projectCount[0].assigned_projects
            };
        }
        
        // Get recent activities (optimized)
        let activityQuery = `
            SELECT al.action, al.entity_type, al.created_at,
                   u.first_name, u.last_name
            FROM activity_log al
            LEFT JOIN users_profile u ON al.user_id = u.id
        `;
        
        let activityParams = [];
        
        if (user.role !== 'super_admin') {
            if (user.role === 'project_manager') {
                activityQuery += ` WHERE al.project_id IN (SELECT id FROM projects WHERE project_manager_id = ?)`;
                activityParams.push(user.id);
            } else {
                activityQuery += ` WHERE al.user_id = ?`;
                activityParams.push(user.id);
            }
        }
        
        activityQuery += ` ORDER BY al.created_at DESC LIMIT 10`;
        
        const [recentActivities] = await pool.execute(activityQuery, activityParams);
        
        // Get upcoming deadlines
        let deadlineQuery = `
            SELECT t.task_name, t.due_date, p.project_name, p.customer,
                   u.first_name, u.last_name
            FROM tasks t
            LEFT JOIN projects p ON t.project_id = p.id
            LEFT JOIN users_profile u ON t.assignee_id = u.id
            WHERE t.due_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)
            AND t.status != 'done'
        `;
        
        let deadlineParams = [];
        
        if (user.role === 'project_manager') {
            deadlineQuery += ` AND t.project_id IN (SELECT id FROM projects WHERE project_manager_id = ?)`;
            deadlineParams.push(user.id);
        } else if (user.role !== 'super_admin') {
            deadlineQuery += ` AND t.assignee_id = ?`;
            deadlineParams.push(user.id);
        }
        
        deadlineQuery += ` ORDER BY t.due_date ASC LIMIT 5`;
        
        const [upcomingDeadlines] = await pool.execute(deadlineQuery, deadlineParams);
        
        res.json({
            success: true,
            data: {
                ...dashboardData,
                recent_activities: recentActivities,
                upcoming_deadlines: upcomingDeadlines
            }
        });
        
    } catch (error) {
        console.error('Get dashboard data error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Search functionality (optimized)
const searchGlobal = async (req, res) => {
    try {
        const user = req.user;
        const { q, type = 'all', page = 1, limit = 10 } = req.query;
        
        if (!q || q.length < 2) {
            return res.status(400).json({
                success: false,
                message: 'Search query must be at least 2 characters long'
            });
        }
        
        const searchTerm = `%${q}%`;
        let results = {};
        
        // Search Projects (if user has access)
        if (type === 'all' || type === 'projects') {
            let projectQuery = `
                SELECT p.id, p.project_name, p.customer, p.location, p.phase, p.status,
                       u.first_name, u.last_name
                FROM projects p
                LEFT JOIN users_profile u ON p.project_manager_id = u.id
                WHERE (p.project_name LIKE ? OR p.customer LIKE ? OR p.location LIKE ?)
            `;
            
            let projectParams = [searchTerm, searchTerm, searchTerm];
            
            if (user.role === 'project_manager') {
                projectQuery += ` AND p.project_manager_id = ?`;
                projectParams.push(user.id);
            } else if (user.role !== 'super_admin') {
                projectQuery += ` AND p.id IN (SELECT DISTINCT project_id FROM tasks WHERE assignee_id = ?)`;
                projectParams.push(user.id);
            }
            
            projectQuery += ` ORDER BY p.project_name LIMIT 5`;
            
            const [projects] = await pool.execute(projectQuery, projectParams);
            results.projects = projects;
        }
        
        // Search Tasks (if user has access)
        if (type === 'all' || type === 'tasks') {
            let taskQuery = `
                SELECT t.id, t.task_name, t.status, t.priority, t.due_date,
                       p.project_name, p.customer,
                       u.first_name, u.last_name
                FROM tasks t
                LEFT JOIN projects p ON t.project_id = p.id
                LEFT JOIN users_profile u ON t.assignee_id = u.id
                WHERE (t.task_name LIKE ? OR t.description LIKE ?)
            `;
            
            let taskParams = [searchTerm, searchTerm];
            
            if (user.role === 'project_manager') {
                taskQuery += ` AND t.project_id IN (SELECT id FROM projects WHERE project_manager_id = ?)`;
                taskParams.push(user.id);
            } else if (user.role !== 'super_admin') {
                taskQuery += ` AND t.assignee_id = ?`;
                taskParams.push(user.id);
            }
            
            taskQuery += ` ORDER BY t.due_date ASC LIMIT 5`;
            
            const [tasks] = await pool.execute(taskQuery, taskParams);
            results.tasks = tasks;
        }
        
        // Search Users (only for super admin and project managers)
        if ((type === 'all' || type === 'users') && (user.role === 'super_admin' || user.role === 'project_manager')) {
            let userQuery = `
                SELECT id, first_name, last_name, email, role, department, job_title
                FROM users_profile
                WHERE (first_name LIKE ? OR last_name LIKE ? OR email LIKE ?)
                AND is_active = 1
            `;
            
            let userParams = [searchTerm, searchTerm, searchTerm];
            
            if (user.role === 'project_manager') {
                userQuery += ` AND id IN (SELECT DISTINCT assignee_id FROM tasks WHERE project_id IN (SELECT id FROM projects WHERE project_manager_id = ?))`;
                userParams.push(user.id);
            }
            
            userQuery += ` ORDER BY first_name, last_name LIMIT 5`;
            
            const [users] = await pool.execute(userQuery, userParams);
            results.users = users;
        }
        
        res.json({
            success: true,
            data: {
                results,
                query: q,
                type
            }
        });
        
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Complete project
const completeProject = async (req, res) => {
    try {
        const { projectId } = req.params;
        const user = req.user;

        // Check if user has permission to complete project
        const allowedRoles = ['super_admin', 'project_manager', 'head_of_project', 'vp'];
        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Insufficient permissions to complete project'
            });
        }

        // Get project details
        const [project] = await pool.execute(`
            SELECT * FROM projects WHERE id = ?
        `, [projectId]);

        if (project.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        // Update project status to completed
        await pool.execute(`
            UPDATE projects 
            SET status = 'completed', updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `, [projectId]);

        // Log activity
        await pool.execute(`
            INSERT INTO activity_log (user_id, project_id, action, entity_type, description, created_at)
            VALUES (?, ?, 'project_completed', 'project', ?, CURRENT_TIMESTAMP)
        `, [user.id, projectId, `Project marked as completed`]);

        res.json({
            success: true,
            message: 'Project completed successfully'
        });

    } catch (error) {
        console.error('Complete project error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Delete project
const deleteProject = async (req, res) => {
    try {
        const { projectId } = req.params;
        const user = req.user;

        // Check if user has permission to delete project
        const allowedRoles = ['super_admin', 'project_manager', 'head_of_project', 'vp'];
        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Insufficient permissions to delete project'
            });
        }

        // Get project details
        const [project] = await pool.execute(`
            SELECT * FROM projects WHERE id = ?
        `, [projectId]);

        if (project.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        // Check if project manager is trying to delete their own project
        if (user.role === 'project_manager' && project[0].project_manager_id !== user.id) {
            return res.status(403).json({
                success: false,
                message: 'You can only delete your own projects'
            });
        }

        // Delete related data first (cascade delete)
        await pool.execute('DELETE FROM project_phases WHERE project_id = ?', [projectId]);
        await pool.execute('DELETE FROM tasks WHERE project_id = ?', [projectId]);

        // Delete the project
        await pool.execute('DELETE FROM projects WHERE id = ?', [projectId]);

        // Log activity
        await pool.execute(`
            INSERT INTO activity_log (user_id, project_id, action, entity_type, description, created_at)
            VALUES (?, ?, 'project_deleted', 'project', ?, CURRENT_TIMESTAMP)
        `, [user.id, projectId, `Project deleted: ${project[0].project_name}`]);

        res.json({
            success: true,
            message: 'Project deleted successfully'
        });

    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = {
    getUserProjects,
    getUserTasks,
    getProjectDetails,
    deleteProject,
    getDashboardData,
    completeProject,
    searchGlobal
};
