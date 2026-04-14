-- Xurya Project Management System Database Schema
-- MySQL Database Setup Script
-- Created for XAMPP MySQL (user: root, password: '')

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS xurya_pm CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE xurya_pm;

-- Drop existing tables (for clean setup)
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS activity_log;
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS documents;
DROP TABLE IF EXISTS comments;
DROP TABLE IF EXISTS sub_tasks;
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS phase_document_checklist;
DROP TABLE IF EXISTS project_phases;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS users_profile;
DROP TABLE IF EXISTS departments;
DROP TABLE IF EXISTS sales_leads;
DROP TABLE IF EXISTS customers;
DROP TABLE IF EXISTS engineering_designs;
DROP TABLE IF EXISTS site_visit_reports;
DROP TABLE IF EXISTS structural_analysis;
DROP TABLE IF EXISTS epc_partners;
DROP TABLE IF EXISTS epc_tenders;
DROP TABLE IF EXISTS epc_contracts;
DROP TABLE IF EXISTS purchase_requests;
DROP TABLE IF EXISTS purchase_orders;
DROP TABLE IF EXISTS vendors;
DROP TABLE IF EXISTS inventory_items;
DROP TABLE IF EXISTS warehouses;
DROP TABLE IF EXISTS payment_requests;
DROP TABLE IF EXISTS invoices;
DROP TABLE IF EXISTS permits;
DROP TABLE IF EXISTS hse_audits;
DROP TABLE IF EXISTS certifications;
SET FOREIGN_KEY_CHECKS = 1;

-- Core Tables

-- Departments Table (No dependencies)
CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Users Profile Table (Dependencies: departments)
CREATE TABLE users_profile (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'super_admin', 'vp', 'head_of_project', 'project_manager', 'project_coordinator', 'engineering_lead', 'engineering_staff', 'scm_manager', 'procurement_staff', 'warehouse_supervisor', 'payment_control', 'sales_marketing', 'commercial', 'legal', 'finance_accounting', 'operations_maintenance', 'government_relation', 'environmental_social', 'epc_contractor', 'client_stakeholder', 'vendor_supplier') NOT NULL,
    department ENUM('Sales & Marketing', 'Engineering', 'OPS/Project', 'SCM', 'O&M', 'Commercial', 'Legal', 'F&A', 'Gov\'t Relation', 'E&S', 'Management') NOT NULL,
    job_title VARCHAR(100),
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Projects Table (Dependencies: users_profile)
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_name VARCHAR(255) NOT NULL,
    customer VARCHAR(255) NOT NULL,
    location TEXT NOT NULL,
    capacity_kw DECIMAL(10,2) NOT NULL,
    phase ENUM('Sales Lead', 'Sales Pitch', 'Feasibility Study', 'Negotiation', 'Due Diligence', 'DED', 'Construction', 'Commercial/BAST') DEFAULT 'Sales Lead',
    status ENUM('planning', 'design', 'procurement', 'construction', 'commissioning', 'operation', 'completed', 'cancelled', 'on_hold') DEFAULT 'planning',
    target_irr DECIMAL(5,2),
    actual_irr DECIMAL(5,2),
    project_manager_id INT,
    start_date DATE,
    target_completion_date DATE,
    actual_completion_date DATE,
    estimated_cost DECIMAL(15,2),
    actual_cost DECIMAL(15,2),
    progress_percentage INT DEFAULT 0,
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Project Phases Table
CREATE TABLE project_phases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    phase_name ENUM('Sales Lead', 'Sales Pitch', 'Feasibility Study', 'Negotiation', 'Due Diligence', 'DED', 'Construction', 'Commercial/BAST') NOT NULL,
    start_date DATE,
    end_date DATE,
    actual_start_date DATE,
    actual_end_date DATE,
    status ENUM('not_started', 'in_progress', 'completed', 'delayed') DEFAULT 'not_started',
    progress_percentage INT DEFAULT 0,
    phase_manager_id INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tasks Table
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    phase_id INT,
    task_name VARCHAR(255) NOT NULL,
    description TEXT,
    assignee_id INT,
    task_type ENUM('design', 'procurement', 'construction', 'testing', 'documentation', 'review', 'meeting', 'inspection') NOT NULL,
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    status ENUM('not_started', 'in_progress', 'completed', 'on_hold', 'cancelled') DEFAULT 'not_started',
    start_date DATE,
    due_date DATE,
    completion_date DATE,
    estimated_hours DECIMAL(5,2),
    actual_hours DECIMAL(5,2),
    progress_percentage INT DEFAULT 0,
    deliverables JSON,
    dependencies JSON,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sub Tasks Table
CREATE TABLE sub_tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    sub_task_name VARCHAR(255) NOT NULL,
    description TEXT,
    assignee_id INT,
    status ENUM('not_started', 'in_progress', 'completed', 'on_hold', 'cancelled') DEFAULT 'not_started',
    start_date DATE,
    due_date DATE,
    completion_date DATE,
    estimated_hours DECIMAL(5,2),
    actual_hours DECIMAL(5,2),
    progress_percentage INT DEFAULT 0,
    deliverables JSON,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Phase Document Checklist Table
CREATE TABLE phase_document_checklist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    phase_id INT NOT NULL,
    document_name VARCHAR(255) NOT NULL,
    document_type ENUM('technical', 'commercial', 'legal', 'environmental', 'safety', 'quality', 'permits', 'certifications') NOT NULL,
    required BOOLEAN DEFAULT TRUE,
    status ENUM('not_started', 'in_progress', 'completed', 'missing') DEFAULT 'not_started',
    upload_date DATE,
    expiry_date DATE,
    uploaded_by INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Comments Table
CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id INT NOT NULL,
    comment_text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Documents Table
CREATE TABLE documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT,
    task_id INT,
    phase_id INT,
    document_name VARCHAR(255) NOT NULL,
    document_type ENUM('technical', 'commercial', 'legal', 'environmental', 'safety', 'quality', 'permits', 'certifications', 'correspondence', 'photos', 'videos') NOT NULL,
    file_url TEXT,
    file_size VARCHAR(50),
    uploaded_by INT,
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    version INT DEFAULT 1,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Notifications Table
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('info', 'warning', 'error', 'success', 'task_assigned', 'task_completed', 'project_update', 'system') NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    action_url TEXT,
    sent_date TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Activity Log Table
CREATE TABLE activity_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    project_id INT,
    action VARCHAR(100) NOT NULL,
    details TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial data for departments
INSERT INTO departments (name, description) VALUES
('Sales & Marketing', 'Handles sales leads, marketing campaigns, and customer relationships'),
('Engineering', 'Technical design, engineering calculations, and project specifications'),
('OPS/Project', 'Project management, coordination, and execution'),
('SCM', 'Supply chain management, procurement, and vendor relationships'),
('O&M', 'Operations and maintenance activities'),
('Commercial', 'Commercial operations, contracts, and financial management'),
('Legal', 'Legal compliance, contracts, and regulatory affairs'),
('F&A', 'Finance and accounting operations'),
('Gov\'t Relation', 'Government relations, permits, and regulatory compliance'),
('E&S', 'Environmental and social responsibility programs'),
('Management', 'Executive management and strategic planning');

-- Insert initial admin user (password: admin123)
INSERT INTO users_profile (email, password, first_name, last_name, role, department, is_active) VALUES
('admin@xurya.com', '$2b$12$SomeSaltedHashHere...', 'System', 'Administrator', 'super_admin', 'Management', TRUE);

-- Create indexes for performance
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_users_email ON users_profile(email);
CREATE INDEX idx_users_role ON users_profile(role);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_activity_log_project ON activity_log(project_id);
