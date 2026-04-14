const fs = require('fs');
const path = require('path');

// Database App (1).json audit and synchronization script
class DataIntegrityAuditor {
    constructor() {
        this.dataFile = path.join(__dirname, 'Database App (1).json');
        this.backupDir = path.join(__dirname, 'infrastructure', 'backups');
        this.reportFile = path.join(__dirname, 'infrastructure', 'logs', 'data_audit_report.json');
        
        // Ensure directories exist
        this.ensureDirectories();
        
        // Required fields for each table
        this.requiredFields = {
            projects: [
                'id', 'project_name', 'client_name', 'project_type', 'location',
                'capacity_kwp', 'target_irr', 'base_electricity', 'project_value',
                'start_date', 'end_date', 'status', 'created_at', 'updated_at'
            ],
            tasks: [
                'id', 'project_id', 'task_name', 'task_type', 'assigned_to',
                'priority', 'status', 'start_date', 'end_date', 'created_at', 'updated_at'
            ],
            invoices: [
                'id', 'project_id', 'invoice_number', 'invoice_date', 'due_date',
                'amount', 'status', 'client_name', 'project_name', 'created_at', 'updated_at'
            ],
            users: [
                'id', 'email', 'first_name', 'last_name', 'role', 'department',
                'is_active', 'created_at', 'updated_at'
            ]
        };
        
        // Foreign key relationships
        this.foreignKeys = {
            tasks: ['project_id'],
            invoices: ['project_id'],
            project_phases: ['project_id'],
            notifications: ['user_id', 'project_id']
        };
        
        this.auditReport = {
            timestamp: new Date().toISOString(),
            summary: {},
            issues: [],
            fixes: [],
            statistics: {}
        };
    }
    
    ensureDirectories() {
        const dirs = [this.backupDir, path.dirname(this.reportFile)];
        dirs.forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
        });
    }
    
    async loadData() {
        try {
            if (!fs.existsSync(this.dataFile)) {
                throw new Error(`Data file not found: ${this.dataFile}`);
            }
            
            const rawData = fs.readFileSync(this.dataFile, 'utf8');
            return JSON.parse(rawData);
        } catch (error) {
            console.error('Error loading data:', error);
            throw error;
        }
    }
    
    async saveData(data) {
        try {
            // Create backup before saving
            const backupFile = path.join(this.backupDir, `backup_${Date.now()}.json`);
            fs.copyFileSync(this.dataFile, backupFile);
            
            // Save updated data
            fs.writeFileSync(this.dataFile, JSON.stringify(data, null, 2));
            
            console.log(`Data saved successfully. Backup created: ${backupFile}`);
        } catch (error) {
            console.error('Error saving data:', error);
            throw error;
        }
    }
    
    validateRequiredFields(data) {
        const issues = [];
        const statistics = {};
        
        Object.keys(this.requiredFields).forEach(table => {
            if (!data[table]) {
                issues.push({
                    type: 'missing_table',
                    table,
                    message: `Table '${table}' is missing from data`
                });
                return;
            }
            
            const records = data[table];
            statistics[table] = {
                total_records: records.length,
                valid_records: 0,
                invalid_records: 0,
                missing_fields: {}
            };
            
            records.forEach((record, index) => {
                const missingFields = [];
                
                this.requiredFields[table].forEach(field => {
                    if (record[field] === undefined || record[field] === null || record[field] === '') {
                        missingFields.push(field);
                        statistics[table].missing_fields[field] = (statistics[table].missing_fields[field] || 0) + 1;
                    }
                });
                
                if (missingFields.length > 0) {
                    issues.push({
                        type: 'missing_fields',
                        table,
                        record_index: index,
                        record_id: record.id || `index_${index}`,
                        missing_fields,
                        message: `Record in ${table} is missing required fields: ${missingFields.join(', ')}`
                    });
                    statistics[table].invalid_records++;
                } else {
                    statistics[table].valid_records++;
                }
            });
        });
        
        return { issues, statistics };
    }
    
    validateForeignKeys(data) {
        const issues = [];
        const statistics = {};
        
        Object.keys(this.foreignKeys).forEach(table => {
            if (!data[table]) return;
            
            const records = data[table];
            statistics[table] = {
                total_records: records.length,
                valid_foreign_keys: 0,
                invalid_foreign_keys: 0,
                broken_references: []
            };
            
            records.forEach((record, index) => {
                this.foreignKeys[table].forEach(fkField => {
                    const fkValue = record[fkField];
                    
                    if (fkValue === undefined || fkValue === null || fkValue === '') {
                        return; // Skip null/undefined foreign keys
                    }
                    
                    // Check if foreign key reference exists
                    let referenceExists = false;
                    
                    if (fkField === 'project_id') {
                        referenceExists = data.projects && data.projects.some(p => p.id === fkValue);
                    } else if (fkField === 'user_id') {
                        referenceExists = data.users && data.users.some(u => u.id === fkValue);
                    }
                    
                    if (!referenceExists) {
                        issues.push({
                            type: 'broken_foreign_key',
                            table,
                            record_index: index,
                            record_id: record.id || `index_${index}`,
                            foreign_key_field: fkField,
                            foreign_key_value: fkValue,
                            message: `Foreign key reference broken: ${table}.${fkField} = ${fkValue} does not exist in referenced table`
                        });
                        
                        statistics[table].invalid_foreign_keys++;
                        statistics[table].broken_references.push({
                            record_id: record.id || `index_${index}`,
                            field: fkField,
                            value: fkValue
                        });
                    } else {
                        statistics[table].valid_foreign_keys++;
                    }
                });
            });
        });
        
        return { issues, statistics };
    }
    
    validateDataTypes(data) {
        const issues = [];
        const statistics = {};
        
        // Check specific data types for critical fields
        const typeChecks = {
            projects: {
                capacity_kwp: 'number',
                target_irr: 'number',
                base_electricity: 'number',
                project_value: 'number'
            },
            invoices: {
                amount: 'number'
            }
        };
        
        Object.keys(typeChecks).forEach(table => {
            if (!data[table]) return;
            
            const records = data[table];
            statistics[table] = {
                total_records: records.length,
                type_errors: 0,
                corrected_fields: []
            };
            
            records.forEach((record, index) => {
                Object.keys(typeChecks[table]).forEach(field => {
                    const expectedType = typeChecks[table][field];
                    const value = record[field];
                    
                    if (value === undefined || value === null || value === '') {
                        return; // Skip empty values
                    }
                    
                    let isValidType = false;
                    let correctedValue = value;
                    
                    if (expectedType === 'number') {
                        // Try to convert to number
                        const numValue = parseFloat(value);
                        if (!isNaN(numValue)) {
                            isValidType = true;
                            correctedValue = numValue;
                            
                            // Update record if type conversion was needed
                            if (typeof value !== 'number') {
                                record[field] = correctedValue;
                                statistics[table].corrected_fields.push({
                                    record_id: record.id || `index_${index}`,
                                    field,
                                    old_value: value,
                                    new_value: correctedValue
                                });
                            }
                        }
                    }
                    
                    if (!isValidType) {
                        issues.push({
                            type: 'invalid_data_type',
                            table,
                            record_index: index,
                            record_id: record.id || `index_${index}`,
                            field,
                            expected_type: expectedType,
                            actual_value: value,
                            message: `Invalid data type for ${table}.${field}: expected ${expectedType}, got ${typeof value}`
                        });
                        statistics[table].type_errors++;
                    }
                });
            });
        });
        
        return { issues, statistics };
    }
    
    async fixDataIssues(data, issues) {
        const fixes = [];
        
        // Fix missing required fields with default values
        issues.filter(issue => issue.type === 'missing_fields').forEach(issue => {
            const { table, record_index, missing_fields } = issue;
            const record = data[table][record_index];
            
            missing_fields.forEach(field => {
                let defaultValue = '';
                
                // Set appropriate defaults based on field and table
                if (table === 'projects') {
                    if (field === 'capacity_kwp') defaultValue = 0;
                    else if (field === 'target_irr') defaultValue = 0;
                    else if (field === 'base_electricity') defaultValue = 0;
                    else if (field === 'project_value') defaultValue = 0;
                    else if (field === 'status') defaultValue = 'planning';
                    else if (field === 'created_at' || field === 'updated_at') defaultValue = new Date().toISOString();
                } else if (table === 'tasks') {
                    if (field === 'priority') defaultValue = 'medium';
                    else if (field === 'status') defaultValue = 'pending';
                    else if (field === 'created_at' || field === 'updated_at') defaultValue = new Date().toISOString();
                } else if (table === 'invoices') {
                    if (field === 'amount') defaultValue = 0;
                    else if (field === 'status') defaultValue = 'pending';
                    else if (field === 'created_at' || field === 'updated_at') defaultValue = new Date().toISOString();
                } else if (table === 'users') {
                    if (field === 'is_active') defaultValue = 0;
                    else if (field === 'created_at' || field === 'updated_at') defaultValue = new Date().toISOString();
                }
                
                record[field] = defaultValue;
                
                fixes.push({
                    type: 'missing_field_fix',
                    table,
                    record_id: record.id || `index_${record_index}`,
                    field,
                    default_value: defaultValue,
                    message: `Fixed missing field ${table}.${field} with default value: ${defaultValue}`
                });
            });
        });
        
        // Fix broken foreign keys by setting them to null
        issues.filter(issue => issue.type === 'broken_foreign_key').forEach(issue => {
            const { table, record_index, foreign_key_field, foreign_key_value } = issue;
            const record = data[table][record_index];
            
            record[foreign_key_field] = null;
            
            fixes.push({
                type: 'foreign_key_fix',
                table,
                record_id: record.id || `index_${record_index}`,
                field: foreign_key_field,
                old_value: foreign_key_value,
                new_value: null,
                message: `Fixed broken foreign key ${table}.${foreign_key_field} by setting to null`
            });
        });
        
        return fixes;
    }
    
    async performAudit() {
        console.log('Starting data integrity audit...');
        
        try {
            // Load data
            const data = await this.loadData();
            
            // Validate required fields
            const { issues: fieldIssues, statistics: fieldStats } = this.validateRequiredFields(data);
            
            // Validate foreign keys
            const { issues: fkIssues, statistics: fkStats } = this.validateForeignKeys(data);
            
            // Validate data types
            const { issues: typeIssues, statistics: typeStats } = this.validateDataTypes(data);
            
            // Combine all issues
            const allIssues = [...fieldIssues, ...fkIssues, ...typeIssues];
            
            // Fix data issues
            const fixes = await this.fixDataIssues(data, allIssues);
            
            // Save fixed data
            if (fixes.length > 0) {
                await this.saveData(data);
            }
            
            // Generate report
            this.auditReport = {
                timestamp: new Date().toISOString(),
                summary: {
                    total_issues: allIssues.length,
                    issues_fixed: fixes.length,
                    tables_audited: Object.keys(this.requiredFields).length
                },
                issues: allIssues,
                fixes: fixes,
                statistics: {
                    required_fields: fieldStats,
                    foreign_keys: fkStats,
                    data_types: typeStats
                }
            };
            
            // Save report
            fs.writeFileSync(this.reportFile, JSON.stringify(this.auditReport, null, 2));
            
            console.log('Data integrity audit completed successfully');
            console.log(`Total issues found: ${allIssues.length}`);
            console.log(`Issues fixed: ${fixes.length}`);
            console.log(`Report saved to: ${this.reportFile}`);
            
            return this.auditReport;
            
        } catch (error) {
            console.error('Data audit failed:', error);
            throw error;
        }
    }
    
    async generateSummaryReport() {
        const report = this.auditReport;
        
        console.log('\n=== DATA INTEGRITY AUDIT SUMMARY ===');
        console.log(`Timestamp: ${report.timestamp}`);
        console.log(`Total Issues: ${report.summary.total_issues}`);
        console.log(`Issues Fixed: ${report.summary.issues_fixed}`);
        console.log(`Tables Audited: ${report.summary.tables_audited}`);
        
        console.log('\n--- ISSUES BY TYPE ---');
        const issuesByType = {};
        report.issues.forEach(issue => {
            issuesByType[issue.type] = (issuesByType[issue.type] || 0) + 1;
        });
        
        Object.entries(issuesByType).forEach(([type, count]) => {
            console.log(`${type}: ${count}`);
        });
        
        console.log('\n--- STATISTICS ---');
        Object.entries(report.statistics).forEach(([category, stats]) => {
            console.log(`\n${category.toUpperCase()}:`);
            Object.entries(stats).forEach(([table, tableStats]) => {
                if (typeof tableStats === 'object' && tableStats !== null) {
                    console.log(`  ${table}:`);
                    Object.entries(tableStats).forEach(([key, value]) => {
                        console.log(`    ${key}: ${value}`);
                    });
                }
            });
        });
        
        if (report.fixes.length > 0) {
            console.log('\n--- FIXES APPLIED ---');
            report.fixes.forEach((fix, index) => {
                console.log(`${index + 1}. ${fix.message}`);
            });
        }
        
        console.log('\n=== END AUDIT SUMMARY ===');
    }
}

// Run the audit
async function runDataAudit() {
    const auditor = new DataIntegrityAuditor();
    
    try {
        await auditor.performAudit();
        await auditor.generateSummaryReport();
        
        console.log('\nData audit completed successfully!');
        console.log('Check the detailed report at: infrastructure/logs/data_audit_report.json');
        
    } catch (error) {
        console.error('Data audit failed:', error);
        process.exit(1);
    }
}

// Run if called directly
if (require.main === module) {
    runDataAudit();
}

module.exports = DataIntegrityAuditor;
