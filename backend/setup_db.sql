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
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Phase Document Checklist Table
CREATE TABLE phase_document_checklist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    phase_name ENUM('Sales Lead', 'Sales Pitch', 'Feasibility Study', 'Negotiation', 'Due Diligence', 'DED', 'Construction', 'Commercial/BAST') NOT NULL,
    department ENUM('Sales & Marketing', 'Engineering', 'OPS/Project', 'SCM', 'O&M', 'Commercial', 'Legal', 'F&A', 'Gov''t Relation', 'E&S') NOT NULL,
    document_name VARCHAR(255) NOT NULL,
    is_required BOOLEAN DEFAULT TRUE,
    is_completed BOOLEAN DEFAULT FALSE,
    completed_by INT,
    completed_date DATE,
    file_url TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Task & Milestone Tables

-- Tasks Table
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    task_name VARCHAR(255) NOT NULL,
    description TEXT,
    assignee_id INT,
    reporter_id INT,
    department ENUM('Sales & Marketing', 'Engineering', 'OPS/Project', 'SCM', 'O&M', 'Commercial', 'Legal', 'F&A', 'Gov''t Relation', 'E&S'),
    task_type ENUM('design', 'procurement', 'construction', 'testing', 'documentation', 'meeting', 'inspection') DEFAULT 'documentation',
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    status ENUM('todo', 'in_progress', 'review', 'done', 'blocked', 'cancelled') DEFAULT 'todo',
    estimated_hours INT,
    actual_hours INT,
    start_date DATE,
    due_date DATE,
    completion_date DATE,
    progress_percentage INT DEFAULT 0,
    phase ENUM('Sales Lead', 'Sales Pitch', 'Feasibility Study', 'Negotiation', 'Due Diligence', 'DED', 'Construction', 'Commercial/BAST'),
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
    status ENUM('todo', 'in_progress', 'done', 'blocked') DEFAULT 'todo',
    due_date DATE,
    completion_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Comments Table
CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT,
    project_id INT,
    user_id INT NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Engineering Tables

-- Engineering Designs Table
CREATE TABLE engineering_designs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    design_code VARCHAR(50) NOT NULL,
    design_name VARCHAR(255) NOT NULL,
    design_type ENUM('preliminary', 'ded', 'construction', 'as_built', 'structural', 'electrical', 'single_line', '3d_model') NOT NULL,
    version VARCHAR(20) DEFAULT '1.0',
    status ENUM('draft', 'review', 'approved', 'rejected', 'revised', 'final') DEFAULT 'draft',
    designer_id INT,
    reviewer_id INT,
    approver_id INT,
    design_date DATE,
    review_date DATE,
    approval_date DATE,
    file_url TEXT,
    file_size BIGINT,
    file_format VARCHAR(20),
    description TEXT,
    specifications JSON,
    calculations JSON,
    materials_list JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Site Visit Reports Table
CREATE TABLE site_visit_reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    visit_date DATE NOT NULL,
    visit_type ENUM('preliminary', 'technical', 'structural', 'final') NOT NULL,
    conducted_by INT NOT NULL,
    weather_condition VARCHAR(100),
    site_condition TEXT,
    structural_data JSON,
    recommendations TEXT,
    next_steps TEXT,
    file_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Structural Analysis Table
CREATE TABLE structural_analysis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    analysis_type ENUM('preliminary', 'final') NOT NULL,
    analysis_date DATE NOT NULL,
    consultant_id INT,
    internal_engineer_id INT,
    load_capacity DECIMAL(10,2),
    safety_factor DECIMAL(5,2),
    recommendations TEXT,
    status ENUM('draft', 'review', 'approved', 'rejected') DEFAULT 'draft',
    report_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- EPC & Tender Tables

-- EPC Partners Table
CREATE TABLE epc_partners (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    company_type ENUM('pt', 'cv', 'firm', 'foreign', 'joint_venture') NOT NULL,
    legal_name VARCHAR(255),
    business_license_number VARCHAR(100),
    tax_id VARCHAR(50),
    siujk_number VARCHAR(100),
    qualification_level ENUM('m1', 'm2', 'm3', 'b1', 'b2', 'b3', 'k1', 'k2', 'k3'),
    expertise_areas JSON,
    max_project_value DECIMAL(15,2),
    address TEXT NOT NULL,
    city VARCHAR(100),
    province VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Indonesia',
    pic_name VARCHAR(255) NOT NULL,
    pic_title VARCHAR(100),
    pic_phone VARCHAR(20) NOT NULL,
    pic_email VARCHAR(255),
    website VARCHAR(255),
    established_year INT,
    employee_count INT,
    annual_revenue DECIMAL(15,2),
    certifications JSON,
    past_projects JSON,
    rating DECIMAL(3,2) CHECK (rating >= 0 AND rating <= 5),
    status ENUM('active', 'inactive', 'blacklisted', 'under_review') DEFAULT 'active',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- EPC Tenders Table
CREATE TABLE epc_tenders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    tender_code VARCHAR(50) NOT NULL UNIQUE,
    tender_name VARCHAR(255) NOT NULL,
    tender_type ENUM('open', 'limited', 'direct', 'emergency') NOT NULL,
    scope_of_work TEXT NOT NULL,
    estimated_value DECIMAL(15,2) NOT NULL,
    bid_bond_amount DECIMAL(15,2),
    performance_bond_amount DECIMAL(15,2),
    publication_date DATE,
    bid_submission_deadline DATE,
    bid_opening_date DATE,
    evaluation_period_days INT DEFAULT 30,
    status ENUM('preparation', 'published', 'evaluation', 'negotiation', 'awarded', 'cancelled', 'failed') DEFAULT 'preparation',
    awarded_to_epc_id INT,
    awarded_value DECIMAL(15,2),
    awarded_date DATE,
    contract_start_date DATE,
    contract_completion_date DATE,
    requirements JSON,
    evaluation_criteria JSON,
    tender_documents JSON,
    received_bids JSON,
    evaluation_results JSON,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- EPC Contracts Table
CREATE TABLE epc_contracts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    epc_partner_id INT NOT NULL,
    contract_number VARCHAR(100) NOT NULL UNIQUE,
    contract_value DECIMAL(15,2) NOT NULL,
    contract_date DATE NOT NULL,
    start_date DATE NOT NULL,
    completion_date DATE NOT NULL,
    contract_type ENUM('lump_sum', 'unit_price', 'cost_plus', 'time_material') NOT NULL,
    scope_of_work TEXT NOT NULL,
    payment_terms TEXT,
    penalty_clauses TEXT,
    warranty_period_months INT,
    status ENUM('draft', 'signed', 'active', 'completed', 'terminated') DEFAULT 'draft',
    file_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- SCM Tables

-- Purchase Requests Table
CREATE TABLE purchase_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pr_code VARCHAR(50) NOT NULL UNIQUE,
    project_id INT NOT NULL,
    requester_id INT NOT NULL,
    request_date DATE NOT NULL,
    required_date DATE NOT NULL,
    urgency_level ENUM('low', 'normal', 'high', 'urgent') DEFAULT 'normal',
    purpose TEXT NOT NULL,
    status ENUM('draft', 'submitted', 'approved', 'rejected', 'processed', 'cancelled') DEFAULT 'draft',
    approved_by INT,
    approved_date DATE,
    rejection_reason TEXT,
    items JSON NOT NULL,
    total_estimated_value DECIMAL(15,2),
    budget_code VARCHAR(50),
    cost_center VARCHAR(50),
    delivery_address TEXT,
    special_instructions TEXT,
    attachments JSON,
    approval_history JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Purchase Orders Table
CREATE TABLE purchase_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    po_code VARCHAR(50) NOT NULL UNIQUE,
    pr_id INT,
    vendor_id INT NOT NULL,
    order_date DATE NOT NULL,
    expected_delivery_date DATE,
    actual_delivery_date DATE,
    status ENUM('draft', 'sent', 'confirmed', 'partial_delivered', 'delivered', 'cancelled', 'disputed') DEFAULT 'draft',
    payment_terms VARCHAR(255),
    delivery_terms VARCHAR(255),
    currency VARCHAR(10) DEFAULT 'IDR',
    exchange_rate DECIMAL(10,4),
    subtotal DECIMAL(15,2) NOT NULL,
    tax_percentage DECIMAL(5,2) DEFAULT 11,
    tax_amount DECIMAL(15,2),
    shipping_cost DECIMAL(15,2) DEFAULT 0,
    other_costs DECIMAL(15,2) DEFAULT 0,
    total_amount DECIMAL(15,2) NOT NULL,
    discount_amount DECIMAL(15,2) DEFAULT 0,
    final_amount DECIMAL(15,2) NOT NULL,
    items JSON NOT NULL,
    delivery_address TEXT,
    billing_address TEXT,
    notes TEXT,
    attachments JSON,
    vendor_reference VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (pr_id) REFERENCES purchase_requests(id),
    -- FOREIGN KEY (vendor_id) REFERENCES vendors(id)
);

-- Vendors Table
CREATE TABLE vendors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    vendor_code VARCHAR(50) NOT NULL UNIQUE,
    company_name VARCHAR(255) NOT NULL,
    vendor_type ENUM('solar_panel', 'inverter', 'structure', 'cable', 'transformer', 'battery', 'monitoring', 'balance_of_system', 'service') NOT NULL,
    legal_name VARCHAR(255),
    business_license_number VARCHAR(100),
    tax_id VARCHAR(50),
    address TEXT NOT NULL,
    city VARCHAR(100),
    province VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Indonesia',
    pic_name VARCHAR(255) NOT NULL,
    pic_title VARCHAR(100),
    pic_phone VARCHAR(20) NOT NULL,
    pic_email VARCHAR(255),
    website VARCHAR(255),
    payment_terms VARCHAR(255),
    delivery_terms VARCHAR(255),
    warranty_period_months INT,
    certifications JSON,
    product_catalogue JSON,
    price_list JSON,
    rating DECIMAL(3,2) CHECK (rating >= 0 AND rating <= 5),
    status ENUM('active', 'inactive', 'blacklisted', 'under_review') DEFAULT 'active',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Warehouses Table
CREATE TABLE warehouses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    warehouse_code VARCHAR(50) NOT NULL UNIQUE,
    warehouse_name VARCHAR(255) NOT NULL,
    warehouse_type ENUM('main', 'site', 'temporary', 'vendor', 'partner') NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100),
    province VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Indonesia',
    coordinates POINT,
    contact_person VARCHAR(255),
    contact_phone VARCHAR(20),
    contact_email VARCHAR(255),
    capacity_sqm DECIMAL(10,2),
    used_capacity_sqm DECIMAL(10,2) DEFAULT 0,
    operating_hours VARCHAR(100),
    security_level ENUM('low', 'medium', 'high', 'maximum') DEFAULT 'medium',
    facilities JSON,
    storage_conditions JSON,
    status ENUM('active', 'inactive', 'maintenance', 'closed') DEFAULT 'active',
    manager_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (manager_id) REFERENCES users_profile(id)
);

-- Inventory Items Table
CREATE TABLE inventory_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_code VARCHAR(50) NOT NULL UNIQUE,
    item_name VARCHAR(255) NOT NULL,
    item_category ENUM('solar_panel', 'inverter', 'structure', 'cable', 'transformer', 'battery', 'monitoring', 'balance_of_system', 'tool', 'consumable') NOT NULL,
    item_type ENUM('material', 'equipment', 'tool', 'consumable', 'spare_part') NOT NULL,
    warehouse_id INT NOT NULL,
    unit_of_measure VARCHAR(20) NOT NULL,
    current_stock DECIMAL(10,2) DEFAULT 0,
    minimum_stock DECIMAL(10,2) DEFAULT 0,
    maximum_stock DECIMAL(10,2),
    reorder_point DECIMAL(10,2),
    unit_cost DECIMAL(15,2),
    average_cost DECIMAL(15,2),
    total_value DECIMAL(15,2) DEFAULT 0,
    brand VARCHAR(100),
    model VARCHAR(100),
    specifications JSON,
    serial_number VARCHAR(100),
    batch_number VARCHAR(100),
    manufacture_date DATE,
    expiry_date DATE,
    warranty_expiry_date DATE,
    storage_requirements JSON,
    item_condition ENUM('new', 'good', 'fair', 'poor', 'damaged') DEFAULT 'good',
    status ENUM('available', 'reserved', 'in_transit', 'in_use', 'maintenance', 'disposed') DEFAULT 'available',
    last_count_date DATE,
    last_movement_date DATE,
    location_in_warehouse VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (warehouse_id) REFERENCES warehouses(id)
);

-- Payment Requests Table
CREATE TABLE payment_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    payment_request_code VARCHAR(50) NOT NULL UNIQUE,
    project_id INT NOT NULL,
    requester_id INT NOT NULL,
    request_date DATE NOT NULL,
    payment_type ENUM('progress_payment', 'milestone_payment', 'final_payment', 'retention', 'variation', 'penalty') NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'IDR',
    payment_due_date DATE,
    purpose TEXT NOT NULL,
    status ENUM('draft', 'submitted', 'approved', 'rejected', 'processed', 'paid') DEFAULT 'draft',
    approved_by INT,
    approved_date DATE,
    rejection_reason TEXT,
    cost_allocation JSON,
    supporting_documents JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    -- FOREIGN KEY (requester_id) REFERENCES users_profile(id),
    -- FOREIGN KEY (approved_by) REFERENCES users_profile(id)
);

-- Sales & Commercial Tables

-- Customers Table
CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    company_type ENUM('individual', 'pt', 'cv', 'firm', 'foundation', 'cooperative', 'government') NOT NULL,
    pic_name VARCHAR(255) NOT NULL,
    pic_title VARCHAR(100),
    pic_phone VARCHAR(20) NOT NULL,
    pic_email VARCHAR(255),
    address TEXT NOT NULL,
    city VARCHAR(100),
    province VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Indonesia',
    tax_id VARCHAR(50),
    business_license_number VARCHAR(100),
    industry_type VARCHAR(100),
    annual_revenue_range VARCHAR(50),
    credit_limit DECIMAL(15,2),
    payment_terms VARCHAR(255),
    status ENUM('active', 'inactive', 'blacklisted') DEFAULT 'active',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sales Leads Table
CREATE TABLE sales_leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lead_code VARCHAR(50) NOT NULL UNIQUE,
    company_name VARCHAR(255) NOT NULL,
    pic_name VARCHAR(255) NOT NULL,
    pic_phone VARCHAR(20) NOT NULL,
    pic_email VARCHAR(255),
    lead_source ENUM('website', 'referral', 'cold_call', 'email', 'social_media', 'exhibition', 'partner') NOT NULL,
    lead_status ENUM('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost', 'dead') DEFAULT 'new',
    pipeline_stage ENUM('prospecting', 'qualification', 'needs_analysis', 'value_proposition', 'proposal', 'negotiation', 'closing') DEFAULT 'prospecting',
    estimated_value DECIMAL(15,2),
    probability_percentage INT DEFAULT 0 CHECK (probability_percentage >= 0 AND probability_percentage <= 100),
    expected_close_date DATE,
    location_address TEXT,
    capacity_kw_estimate DECIMAL(10,2),
    project_type ENUM('rooftop', 'ground_mounted', 'floating', 'hybrid', 'unknown'),
    assigned_sales_id INT,
    next_follow_up_date DATE,
    notes TEXT,
    activities JSON,
    converted_to_project BOOLEAN DEFAULT FALSE,
    converted_project_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (assigned_sales_id) REFERENCES users_profile(id),
    -- FOREIGN KEY (converted_project_id) REFERENCES projects(id)
);

-- Invoices Table
CREATE TABLE invoices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    invoice_number VARCHAR(50) NOT NULL UNIQUE,
    project_id INT NOT NULL,
    customer_id INT NOT NULL,
    invoice_type ENUM('down_payment', 'progress', 'milestone', 'final', 'retention', 'variation', 'penalty') NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    currency VARCHAR(10) DEFAULT 'IDR',
    exchange_rate DECIMAL(10,4),
    subtotal DECIMAL(15,2) NOT NULL,
    tax_percentage DECIMAL(5,2) DEFAULT 11,
    tax_amount DECIMAL(15,2),
    discount_amount DECIMAL(15,2) DEFAULT 0,
    total_amount DECIMAL(15,2) NOT NULL,
    paid_amount DECIMAL(15,2) DEFAULT 0,
    outstanding_amount DECIMAL(15,2) DEFAULT 0,
    status ENUM('draft', 'sent', 'overdue', 'partial_paid', 'paid', 'cancelled', 'disputed') DEFAULT 'draft',
    payment_terms VARCHAR(255),
    billing_address TEXT,
    work_completion_percentage DECIMAL(5,2),
    milestone_description TEXT,
    items JSON NOT NULL,
    attachments JSON,
    payment_schedule JSON,
    notes TEXT,
    sent_date DATE,
    paid_date DATE,
    overdue_days INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    -- FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Permits & Compliance Tables

-- Permits Table
CREATE TABLE permits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    permit_code VARCHAR(50) NOT NULL,
    permit_name VARCHAR(255) NOT NULL,
    permit_type ENUM('pln', 'esdm', 'local_government', 'environmental', 'building', 'electrical', 'land_use', 'other') NOT NULL,
    permit_authority VARCHAR(255) NOT NULL,
    permit_number VARCHAR(100),
    application_date DATE,
    submission_date DATE,
    issue_date DATE,
    expiry_date DATE,
    status ENUM('not_started', 'in_progress', 'submitted', 'under_review', 'approved', 'rejected', 'expired', 'renewed') DEFAULT 'not_started',
    priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    responsible_person_id INT,
    consultant_id INT,
    estimated_cost DECIMAL(15,2),
    actual_cost DECIMAL(15,2),
    processing_time_days INT,
    requirements JSON,
    submitted_documents JSON,
    received_documents JSON,
    conditions JSON,
    restrictions JSON,
    renewal_reminder_days INT DEFAULT 90,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    -- FOREIGN KEY (responsible_person_id) REFERENCES users_profile(id),
    -- FOREIGN KEY (consultant_id) REFERENCES users_profile(id)
);

-- HSE Audits Table
CREATE TABLE hse_audits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    audit_date DATE NOT NULL,
    audit_type ENUM('routine', 'special', 'incident') NOT NULL,
    auditor_id INT NOT NULL,
    audit_location VARCHAR(255),
    findings JSON,
    recommendations JSON,
    action_items JSON,
    follow_up_date DATE,
    status ENUM('scheduled', 'in_progress', 'completed', 'overdue') DEFAULT 'scheduled',
    report_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    -- FOREIGN KEY (auditor_id) REFERENCES users_profile(id)
);

-- Certifications Table
CREATE TABLE certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certification_name VARCHAR(255) NOT NULL,
    certification_type ENUM('iso', 'b_corp', 'safety', 'environmental', 'quality', 'other') NOT NULL,
    issuing_authority VARCHAR(255) NOT NULL,
    certificate_number VARCHAR(100) NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE,
    status ENUM('active', 'expired', 'suspended', 'revoked') DEFAULT 'active',
    scope TEXT,
    requirements JSON,
    audit_frequency_months INT,
    last_audit_date DATE,
    next_audit_date DATE,
    file_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Documents & Activity Tables

-- Documents Table
CREATE TABLE documents (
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
);

-- Activity Log Table
CREATE TABLE activity_log (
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
);

-- Notifications Table
CREATE TABLE notifications (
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
);

-- Insert initial data for departments
INSERT INTO departments (name, description) VALUES
('Sales & Marketing', 'Handles sales pipeline, customer acquisition, and marketing activities'),
('Engineering', 'Manages technical design, structural analysis, and engineering reviews'),
('OPS/Project', 'Oversees project execution, coordination, and construction management'),
('SCM', 'Handles procurement, warehousing, and supply chain management'),
('O&M', 'Manages operations, maintenance, and after-sales service'),
('Commercial', 'Reviews investment proposals, contracts, and financial analysis'),
('Legal', 'Handles legal reviews, contracts, and compliance'),
('F&A', 'Manages finance, accounting, invoicing, and collections'),
('Gov''t Relation', 'Handles permits, government relations, and regulatory compliance'),
('E&S', 'Manages environmental and social compliance and sustainability'),
('Management', 'Executive management and strategic oversight');

-- Create indexes for better performance
CREATE INDEX idx_projects_phase ON projects(phase);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_manager ON projects(project_manager_id);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_users_email ON users_profile(email);
CREATE INDEX idx_users_role ON users_profile(role);
CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_activity_log_project ON activity_log(project_id);
CREATE INDEX idx_activity_log_user ON activity_log(user_id);
CREATE INDEX idx_documents_project ON documents(project_id);
CREATE INDEX idx_documents_task ON documents(task_id);
