-- Database Optimization Script for Xurya PM
-- This script adds indexes to improve query performance for large datasets

-- =============================================
-- INDEXES FOR USERS TABLE
-- =============================================

-- Index for user authentication and role-based queries
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_department ON users(department);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- Composite index for user lookup by email and role
CREATE INDEX IF NOT EXISTS idx_users_email_role ON users(email, role);

-- =============================================
-- INDEXES FOR PROJECTS TABLE
-- =============================================

-- Index for project filtering and search
CREATE INDEX IF NOT EXISTS idx_projects_customer_id ON projects(customer_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_priority ON projects(priority);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at);
CREATE INDEX IF NOT EXISTS idx_projects_deadline ON projects(deadline);

-- Composite index for project filtering by customer and status
CREATE INDEX IF NOT EXISTS idx_projects_customer_status ON projects(customer_id, status);

-- Composite index for project search by name and location
CREATE INDEX IF NOT EXISTS idx_projects_name_location ON projects(name, location);

-- =============================================
-- INDEXES FOR TASKS TABLE
-- =============================================

-- Index for task assignment and filtering
CREATE INDEX IF NOT EXISTS idx_tasks_project_id ON tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_tasks_assigned_user_id ON tasks(assigned_user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at);

-- Composite index for task lookup by project and user
CREATE INDEX IF NOT EXISTS idx_tasks_project_user ON tasks(project_id, assigned_user_id);

-- Composite index for task filtering by project and status
CREATE INDEX IF NOT EXISTS idx_tasks_project_status ON tasks(project_id, status);

-- Composite index for task filtering by user and status
CREATE INDEX IF NOT EXISTS idx_tasks_user_status ON tasks(assigned_user_id, status);

-- =============================================
-- INDEXES FOR PROJECT_PHASES TABLE
-- =============================================

-- Index for phase tracking and filtering
CREATE INDEX IF NOT EXISTS idx_project_phases_project_id ON project_phases(project_id);
CREATE INDEX IF NOT EXISTS idx_project_phases_phase_id ON project_phases(phase_id);
CREATE INDEX IF NOT EXISTS idx_project_phases_status ON project_phases(status);
CREATE INDEX IF NOT EXISTS idx_project_phases_created_at ON project_phases(created_at);
CREATE INDEX IF NOT EXISTS idx_project_phases_updated_at ON project_phases(updated_at);

-- Composite index for phase lookup by project and phase
CREATE INDEX IF NOT EXISTS idx_project_phases_project_phase ON project_phases(project_id, phase_id);

-- Composite index for phase filtering by project and status
CREATE INDEX IF NOT EXISTS idx_project_phases_project_status ON project_phases(project_id, status);

-- =============================================
-- INDEXES FOR NOTIFICATIONS TABLE
-- =============================================

-- Index for notification filtering and user lookup
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(type);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON notifications(read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at);

-- Composite index for notification lookup by user and read status
CREATE INDEX IF NOT EXISTS idx_notifications_user_read ON notifications(user_id, read);

-- Composite index for notification filtering by user and type
CREATE INDEX IF NOT EXISTS idx_notifications_user_type ON notifications(user_id, type);

-- =============================================
-- INDEXES FOR VENDORS TABLE
-- =============================================

-- Index for vendor filtering and search
CREATE INDEX IF NOT EXISTS idx_vendors_category ON vendors(category);
CREATE INDEX IF NOT EXISTS idx_vendors_status ON vendors(status);
CREATE INDEX IF NOT EXISTS idx_vendors_rating ON vendors(rating);
CREATE INDEX IF NOT EXISTS idx_vendors_created_at ON vendors(created_at);

-- Composite index for vendor filtering by category and status
CREATE INDEX IF NOT EXISTS idx_vendors_category_status ON vendors(category, status);

-- =============================================
-- INDEXES FOR PURCHASE_REQUESTS TABLE
-- =============================================

-- Index for purchase request filtering
CREATE INDEX IF NOT EXISTS idx_purchase_requests_project_id ON purchase_requests(project_id);
CREATE INDEX IF NOT EXISTS idx_purchase_requests_vendor_id ON purchase_requests(vendor_id);
CREATE INDEX IF NOT EXISTS idx_purchase_requests_status ON purchase_requests(status);
CREATE INDEX IF NOT EXISTS idx_purchase_requests_priority ON purchase_requests(priority);
CREATE INDEX IF NOT EXISTS idx_purchase_requests_requested_date ON purchase_requests(requested_date);

-- Composite index for PR lookup by project and status
CREATE INDEX IF NOT EXISTS idx_purchase_requests_project_status ON purchase_requests(project_id, status);

-- =============================================
-- INDEXES FOR MATERIALS TABLE
-- =============================================

-- Index for material filtering and search
CREATE INDEX IF NOT EXISTS idx_materials_project_id ON materials(project_id);
CREATE INDEX IF NOT EXISTS idx_materials_category ON materials(category);
CREATE INDEX IF NOT EXISTS idx_materials_status ON materials(status);
CREATE INDEX IF NOT EXISTS idx_materials_supplier ON materials(supplier);
CREATE INDEX IF NOT EXISTS idx_materials_created_at ON materials(created_at);

-- Composite index for material lookup by project and status
CREATE INDEX IF NOT EXISTS idx_materials_project_status ON materials(project_id, status);

-- =============================================
-- INDEXES FOR MAINTENANCE_SCHEDULE TABLE
-- =============================================

-- Index for maintenance scheduling and filtering
CREATE INDEX IF NOT EXISTS idx_maintenance_schedule_project_id ON maintenance_schedule(project_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_schedule_assigned_to ON maintenance_schedule(assigned_to);
CREATE INDEX IF NOT EXISTS idx_maintenance_schedule_status ON maintenance_schedule(status);
CREATE INDEX IF NOT EXISTS idx_maintenance_schedule_priority ON maintenance_schedule(priority);
CREATE INDEX IF NOT EXISTS idx_maintenance_schedule_scheduled_date ON maintenance_schedule(scheduled_date);

-- Composite index for maintenance lookup by project and status
CREATE INDEX IF NOT EXISTS idx_maintenance_schedule_project_status ON maintenance_schedule(project_id, status);

-- Composite index for maintenance lookup by assigned user and date
CREATE INDEX IF NOT EXISTS idx_maintenance_schedule_user_date ON maintenance_schedule(assigned_to, scheduled_date);

-- =============================================
-- INDEXES FOR IRR_DATA TABLE
-- =============================================

-- Index for IRR data filtering and analysis
CREATE INDEX IF NOT EXISTS idx_irr_data_project_id ON irr_data(project_id);
CREATE INDEX IF NOT EXISTS idx_irr_data_year ON irr_data(year);
CREATE INDEX IF NOT EXISTS idx_irr_data_submitted_date ON irr_data(submitted_date);

-- Composite index for IRR data lookup by project and year
CREATE INDEX IF NOT EXISTS idx_irr_data_project_year ON irr_data(project_id, year);

-- =============================================
-- PERFORMANCE MONITORING QUERIES
-- =============================================

-- Query to analyze index usage (run periodically)
-- SELECT 
--     TABLE_NAME,
--     INDEX_NAME,
--     CARDINALITY,
--     INDEX_LENGTH
-- FROM information_schema.STATISTICS 
-- WHERE TABLE_SCHEMA = 'xurya_pm'
-- ORDER BY TABLE_NAME, INDEX_NAME;

-- Query to check slow queries (run periodically)
-- SELECT 
--     DIGEST_TEXT,
--     COUNT_STAR,
--     SUM_TIMER_WAIT/1000000000 AS total_time_sec,
--     AVG_TIMER_WAIT/1000000000 AS avg_time_sec
-- FROM performance_schema.events_statements_summary_by_digest 
-- WHERE SUM_TIMER_WAIT > 0
-- ORDER BY total_time_sec DESC
-- LIMIT 10;

-- =============================================
-- OPTIMIZATION NOTES
-- =============================================

-- 1. These indexes will significantly improve query performance for:
--    - Filtering tasks by project_id and assigned_user_id
--    - Filtering project phases by project_id and phase_id
--    - User-based data retrieval
--    - Status-based filtering
--    - Date-based queries

-- 2. Monitor index performance regularly and adjust as needed
-- 3. Consider adding composite indexes for frequently used query patterns
-- 4. Use EXPLAIN to analyze query execution plans

-- =============================================
-- INDEX MAINTENANCE
-- =============================================

-- Periodically rebuild indexes for optimal performance
-- ANALYZE TABLE users, projects, tasks, project_phases, notifications;

-- Update table statistics for better query optimization
-- OPTIMIZE TABLE users, projects, tasks, project_phases, notifications;
