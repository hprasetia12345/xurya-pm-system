const fs = require('fs');
const path = require('path');

// Data integrity checker for Database App (1).json
class DataIntegrityChecker {
    constructor() {
        this.jsonPath = path.join(__dirname, 'Database App (1).json');
        this.duplicates = [];
        this.missingFields = [];
        this.invalidData = [];
        this.stats = {
            totalRecords: 0,
            duplicateRecords: 0,
            validRecords: 0,
            invalidRecords: 0
        };
    }

    // Check if a value is empty or null
    isEmpty(value) {
        return value === null || value === undefined || value === '' || 
               (Array.isArray(value) && value.length === 0) ||
               (typeof value === 'object' && Object.keys(value).length === 0);
    }

    // Generate unique key for record identification
    generateKey(record, type) {
        switch (type) {
            case 'users':
                return `${record.email}_${record.first_name}_${record.last_name}`;
            case 'projects':
                return `${record.name}_${record.customer_id}_${record.location}`;
            case 'tasks':
                return `${record.title}_${record.project_id}_${record.assigned_user_id}`;
            case 'project_phases':
                return `${record.project_id}_${record.phase_id}`;
            default:
                return JSON.stringify(record);
        }
    }

    // Validate required fields for different data types
    validateRequiredFields(record, type) {
        const requiredFields = {
            users: ['id', 'first_name', 'last_name', 'email', 'role'],
            projects: ['id', 'name', 'customer_id', 'location', 'capacity'],
            tasks: ['id', 'title', 'project_id', 'assigned_user_id', 'status'],
            project_phases: ['id', 'project_id', 'phase_id', 'status']
        };

        const fields = requiredFields[type] || [];
        const missing = fields.filter(field => this.isEmpty(record[field]));
        
        if (missing.length > 0) {
            this.missingFields.push({
                type,
                id: record.id,
                missingFields: missing,
                record
            });
            return false;
        }

        return true;
    }

    // Check for duplicate records
    checkDuplicates(data, type) {
        const seen = new Map();
        const duplicates = [];

        data.forEach(record => {
            const key = this.generateKey(record, type);
            
            if (seen.has(key)) {
                duplicates.push({
                    type,
                    key,
                    original: seen.get(key),
                    duplicate: record
                });
            } else {
                seen.set(key, record);
            }
        });

        return duplicates;
    }

    // Validate data integrity
    validateData(record, type) {
        // Check required fields
        if (!this.validateRequiredFields(record, type)) {
            return false;
        }

        // Type-specific validations
        switch (type) {
            case 'users':
                return this.validateUser(record);
            case 'projects':
                return this.validateProject(record);
            case 'tasks':
                return this.validateTask(record);
            case 'project_phases':
                return this.validateProjectPhase(record);
            default:
                return true;
        }
    }

    validateUser(user) {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(user.email)) {
            this.invalidData.push({
                type: 'users',
                id: user.id,
                issue: 'Invalid email format',
                record: user
            });
            return false;
        }

        // Validate role
        const validRoles = ['super_admin', 'project_manager', 'engineering_lead', 'scm_manager', 'procurement_staff'];
        if (!validRoles.includes(user.role)) {
            this.invalidData.push({
                type: 'users',
                id: user.id,
                issue: 'Invalid role',
                record: user
            });
            return false;
        }

        return true;
    }

    validateProject(project) {
        // Validate capacity format
        if (project.capacity && !/^\d+(\.\d+)?\s*(kWp|MW|GW)$/.test(project.capacity)) {
            this.invalidData.push({
                type: 'projects',
                id: project.id,
                issue: 'Invalid capacity format',
                record: project
            });
            return false;
        }

        // Validate status
        const validStatuses = ['planning', 'in_progress', 'completed', 'on_hold', 'cancelled'];
        if (!validStatuses.includes(project.status)) {
            this.invalidData.push({
                type: 'projects',
                id: project.id,
                issue: 'Invalid status',
                record: project
            });
            return false;
        }

        return true;
    }

    validateTask(task) {
        // Validate status
        const validStatuses = ['pending', 'in_progress', 'completed', 'cancelled', 'on_hold'];
        if (!validStatuses.includes(task.status)) {
            this.invalidData.push({
                type: 'tasks',
                id: task.id,
                issue: 'Invalid status',
                record: task
            });
            return false;
        }

        // Validate priority
        const validPriorities = ['low', 'medium', 'high', 'critical'];
        if (task.priority && !validPriorities.includes(task.priority)) {
            this.invalidData.push({
                type: 'tasks',
                id: task.id,
                issue: 'Invalid priority',
                record: task
            });
            return false;
        }

        return true;
    }

    validateProjectPhase(phase) {
        // Validate phase_id format
        const validPhases = [
            'sales_lead', 'sales_pitch', 'feasibility_study', 'preliminary_design',
            'detailed_engineering', 'procurement', 'construction', 'commissioning',
            'operation_maintenance'
        ];
        
        if (!validPhases.includes(phase.phase_id)) {
            this.invalidData.push({
                type: 'project_phases',
                id: phase.id,
                issue: 'Invalid phase_id',
                record: phase
            });
            return false;
        }

        // Validate status
        const validStatuses = ['not_started', 'in_progress', 'completed', 'blocked'];
        if (!validStatuses.includes(phase.status)) {
            this.invalidData.push({
                type: 'project_phases',
                id: phase.id,
                issue: 'Invalid status',
                record: phase
            });
            return false;
        }

        return true;
    }

    // Remove duplicates and return clean data
    removeDuplicates(data, type) {
        const seen = new Map();
        const cleanData = [];

        data.forEach(record => {
            const key = this.generateKey(record, type);
            
            if (!seen.has(key)) {
                seen.set(key, record);
                cleanData.push(record);
            } else {
                this.duplicates.push({
                    type,
                    key,
                    removed: record
                });
                this.stats.duplicateRecords++;
            }
        });

        return cleanData;
    }

    // Process and clean data
    processData() {
        try {
            if (!fs.existsSync(this.jsonPath)) {
                console.error('Database App (1).json file not found');
                return false;
            }

            const rawData = fs.readFileSync(this.jsonPath, 'utf8');
            const jsonData = JSON.parse(rawData);

            const cleanedData = {};
            let totalProcessed = 0;

            // Process each data type
            Object.keys(jsonData).forEach(type => {
                if (Array.isArray(jsonData[type])) {
                    console.log(`Processing ${type}...`);
                    
                    // Remove duplicates
                    const withoutDuplicates = this.removeDuplicates(jsonData[type], type);
                    
                    // Validate each record
                    const validRecords = withoutDuplicates.filter(record => {
                        totalProcessed++;
                        this.stats.totalRecords++;
                        
                        if (this.validateData(record, type)) {
                            this.stats.validRecords++;
                            return true;
                        } else {
                            this.stats.invalidRecords++;
                            return false;
                        }
                    });

                    cleanedData[type] = validRecords;
                    console.log(`${type}: ${validRecords.length} valid records, ${jsonData[type].length - validRecords.length} duplicates removed`);
                } else {
                    cleanedData[type] = jsonData[type];
                }
            });

            // Create backup of original file
            const backupPath = this.jsonPath.replace('.json', '_backup.json');
            fs.writeFileSync(backupPath, rawData);
            console.log(`Backup created: ${backupPath}`);

            // Write cleaned data back to file
            fs.writeFileSync(this.jsonPath, JSON.stringify(cleanedData, null, 2));
            console.log(`Clean data written to: ${this.jsonPath}`);

            return true;
        } catch (error) {
            console.error('Error processing data:', error);
            return false;
        }
    }

    // Generate integrity report
    generateReport() {
        const report = {
            timestamp: new Date().toISOString(),
            summary: this.stats,
            duplicates: this.duplicates,
            missingFields: this.missingFields,
            invalidData: this.invalidData,
            recommendations: this.getRecommendations()
        };

        const reportPath = path.join(__dirname, 'data_integrity_report.json');
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        console.log(`Integrity report generated: ${reportPath}`);

        return report;
    }

    // Get recommendations based on findings
    getRecommendations() {
        const recommendations = [];

        if (this.stats.duplicateRecords > 0) {
            recommendations.push({
                type: 'duplicates',
                message: `Found ${this.stats.duplicateRecords} duplicate records. Consider implementing unique constraints in the database.`,
                priority: 'high'
            });
        }

        if (this.stats.invalidRecords > 0) {
            recommendations.push({
                type: 'invalid_data',
                message: `Found ${this.stats.invalidRecords} invalid records. Review and fix data validation rules.`,
                priority: 'medium'
            });
        }

        if (this.missingFields.length > 0) {
            recommendations.push({
                type: 'missing_fields',
                message: `Found ${this.missingFields.length} records with missing required fields. Implement data validation at the application level.`,
                priority: 'medium'
            });
        }

        if (this.stats.validRecords === this.stats.totalRecords && this.stats.duplicateRecords === 0) {
            recommendations.push({
                type: 'success',
                message: 'Data integrity is perfect. No issues found.',
                priority: 'low'
            });
        }

        return recommendations;
    }

    // Run complete integrity check
    async runIntegrityCheck() {
        console.log('Starting data integrity check...\n');
        
        const startTime = Date.now();
        
        // Process and clean data
        const success = this.processData();
        
        if (success) {
            // Generate report
            const report = this.generateReport();
            
            const endTime = Date.now();
            const duration = (endTime - startTime) / 1000;
            
            console.log('\n=== Data Integrity Check Complete ===');
            console.log(`Duration: ${duration} seconds`);
            console.log(`Total Records Processed: ${this.stats.totalRecords}`);
            console.log(`Valid Records: ${this.stats.validRecords}`);
            console.log(`Invalid Records: ${this.stats.invalidRecords}`);
            console.log(`Duplicate Records Removed: ${this.stats.duplicateRecords}`);
            console.log(`Missing Field Issues: ${this.missingFields.length}`);
            console.log(`Data Validation Issues: ${this.invalidData.length}`);
            
            if (this.stats.duplicateRecords === 0 && this.stats.invalidRecords === 0) {
                console.log('\nStatus: PASSED - Data integrity is perfect!');
            } else {
                console.log('\nStatus: ISSUES FOUND - See report for details');
            }
            
            return report;
        } else {
            console.log('Data integrity check failed');
            return null;
        }
    }
}

// Run the integrity check
if (require.main === module) {
    const checker = new DataIntegrityChecker();
    checker.runIntegrityCheck().catch(console.error);
}

module.exports = DataIntegrityChecker;
