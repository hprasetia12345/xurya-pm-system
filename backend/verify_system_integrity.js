const fs = require('fs');
const path = require('path');

// System Integrity Verification Script
class SystemIntegrityVerifier {
    constructor() {
        this.frontendDir = path.join(__dirname, '..', 'frontend', 'src');
        this.backendDir = path.join(__dirname);
        this.issues = [];
        this.warnings = [];
        this.fixes = [];
        
        this.report = {
            timestamp: new Date().toISOString(),
            summary: {},
            issues: [],
            warnings: [],
            fixes: [],
            statistics: {}
        };
    }
    
    async verifySystemIntegrity() {
        console.log('Starting System Integrity Verification...');
        
        try {
            // 1. Verify Frontend Routing
            await this.verifyFrontendRouting();
            
            // 2. Verify Backend API Routes
            await this.verifyBackendRoutes();
            
            // 3. Verify File Names and Imports
            await this.verifyFileNamesAndImports();
            
            // 4. Verify Database Configuration
            await this.verifyDatabaseConfiguration();
            
            // 5. Verify Middleware and Authentication
            await this.verifyMiddlewareAndAuth();
            
            // 6. Verify Component Imports and Exports
            await this.verifyComponentImports();
            
            // 7. Verify Environment Variables
            await this.verifyEnvironmentVariables();
            
            // Generate report
            this.generateReport();
            
            console.log('System Integrity Verification completed');
            return this.report;
            
        } catch (error) {
            console.error('System verification failed:', error);
            throw error;
        }
    }
    
    async verifyFrontendRouting() {
        console.log('Verifying Frontend Routing...');
        
        const appFile = path.join(this.frontendDir, 'App.jsx');
        
        if (!fs.existsSync(appFile)) {
            this.issues.push({
                type: 'missing_file',
                file: 'App.jsx',
                message: 'Main App.jsx file not found'
            });
            return;
        }
        
        const appContent = fs.readFileSync(appFile, 'utf8');
        
        // Check required imports
        const requiredImports = [
            'react',
            'react-router-dom',
            './contexts/AuthContext',
            './contexts/DataCacheContext',
            './components/ProtectedRoute'
        ];
        
        requiredImports.forEach(importItem => {
            if (!appContent.includes(importItem)) {
                this.issues.push({
                    type: 'missing_import',
                    file: 'App.jsx',
                    import: importItem,
                    message: `Missing import: ${importItem}`
                });
            }
        });
        
        // Check page imports
        const pageImports = [
            './pages/Landing',
            './pages/Login',
            './pages/Register',
            './pages/Dashboard',
            './pages/Projects',
            './pages/GovernmentRelations',
            './pages/ESandQHSE'
        ];
        
        pageImports.forEach(pageImport => {
            if (!appContent.includes(pageImport)) {
                this.warnings.push({
                    type: 'missing_page_import',
                    file: 'App.jsx',
                    import: pageImport,
                    message: `Missing page import: ${pageImport}`
                });
            }
        });
        
        // Check route consistency
        const expectedRoutes = [
            { path: '/dashboard', component: 'Dashboard' },
            { path: '/projects', component: 'Projects' },
            { path: '/government-relations', component: 'GovernmentRelations' },
            { path: '/es-qhse', component: 'ESandQHSE' }
        ];
        
        expectedRoutes.forEach(route => {
            if (!appContent.includes(`path="${route.path}"`)) {
                this.issues.push({
                    type: 'missing_route',
                    file: 'App.jsx',
                    path: route.path,
                    message: `Missing route: ${route.path}`
                });
            }
        });
        
        console.log('Frontend routing verification completed');
    }
    
    async verifyBackendRoutes() {
        console.log('Verifying Backend API Routes...');
        
        const serverFile = path.join(this.backendDir, 'server.js');
        
        if (!fs.existsSync(serverFile)) {
            this.issues.push({
                type: 'missing_file',
                file: 'server.js',
                message: 'Main server.js file not found'
            });
            return;
        }
        
        const serverContent = fs.readFileSync(serverFile, 'utf8');
        
        // Check required route imports
        const requiredRouteImports = [
            './routes/auth',
            './routes/data',
            './routes/tasks',
            './routes/governmentRelations',
            './routes/esQHSE'
        ];
        
        requiredRouteImports.forEach(routeImport => {
            if (!serverContent.includes(routeImport)) {
                this.issues.push({
                    type: 'missing_route_import',
                    file: 'server.js',
                    import: routeImport,
                    message: `Missing route import: ${routeImport}`
                });
            }
        });
        
        // Check route usage
        const expectedRouteUsages = [
            { path: '/api/auth', import: 'authRoutes' },
            { path: '/api/data', import: 'dataRoutes' },
            { path: '/api/tasks', import: 'taskRoutes' },
            { path: '/government-relations', import: 'governmentRelationsRoutes' },
            { path: '/es-qhse', import: 'esQHSERoutes' }
        ];
        
        expectedRouteUsages.forEach(route => {
            if (!serverContent.includes(`app.use('${route.path}', ${route.import})`)) {
                this.issues.push({
                    type: 'missing_route_usage',
                    file: 'server.js',
                    path: route.path,
                    message: `Missing route usage: ${route.path}`
                });
            }
        });
        
        console.log('Backend routes verification completed');
    }
    
    async verifyFileNamesAndImports() {
        console.log('Verifying File Names and Imports...');
        
        // Check frontend pages directory
        const pagesDir = path.join(this.frontendDir, 'pages');
        
        if (fs.existsSync(pagesDir)) {
            const pages = fs.readdirSync(pagesDir);
            
            const expectedPages = [
                'Landing.jsx',
                'Login.jsx',
                'Register.jsx',
                'Dashboard.jsx',
                'Projects.jsx',
                'GovernmentRelations.jsx',
                'ESandQHSE.jsx'
            ];
            
            expectedPages.forEach(page => {
                const pagePath = path.join(pagesDir, page);
                if (!fs.existsSync(pagePath)) {
                    this.issues.push({
                        type: 'missing_page_file',
                        file: page,
                        message: `Missing page file: ${page}`
                    });
                }
            });
        }
        
        // Check backend routes directory
        const routesDir = path.join(this.backendDir, 'routes');
        
        if (fs.existsSync(routesDir)) {
            const routes = fs.readdirSync(routesDir);
            
            const expectedRoutes = [
                'auth.js',
                'data.js',
                'tasks.js',
                'governmentRelations.js',
                'esQHSE.js'
            ];
            
            expectedRoutes.forEach(route => {
                const routePath = path.join(routesDir, route);
                if (!fs.existsSync(routePath)) {
                    this.issues.push({
                        type: 'missing_route_file',
                        file: route,
                        message: `Missing route file: ${route}`
                    });
                }
            });
        }
        
        console.log('File names and imports verification completed');
    }
    
    async verifyDatabaseConfiguration() {
        console.log('Verifying Database Configuration...');
        
        // Check database config file
        const dbConfigFile = path.join(this.backendDir, 'config', 'database.js');
        
        if (!fs.existsSync(dbConfigFile)) {
            this.issues.push({
                type: 'missing_file',
                file: 'config/database.js',
                message: 'Database configuration file not found'
            });
            return;
        }
        
        const dbConfigContent = fs.readFileSync(dbConfigFile, 'utf8');
        
        // Check required database functions
        const requiredDbFunctions = [
            'getDatabaseConfig',
            'createConnection',
            'getConnection',
            'healthCheck'
        ];
        
        requiredDbFunctions.forEach(func => {
            if (!dbConfigContent.includes(func)) {
                this.issues.push({
                    type: 'missing_db_function',
                    file: 'config/database.js',
                    function: func,
                    message: `Missing database function: ${func}`
                });
            }
        });
        
        // Check .env file
        const envFile = path.join(this.backendDir, '.env');
        
        if (!fs.existsSync(envFile)) {
            this.warnings.push({
                type: 'missing_env_file',
                file: '.env',
                message: '.env file not found'
            });
        } else {
            const envContent = fs.readFileSync(envFile, 'utf8');
            
            const requiredEnvVars = [
                'DB_HOST_LOCAL',
                'DB_USER_LOCAL',
                'DB_NAME_LOCAL',
                'JWT_SECRET',
                'FRONTEND_URL'
            ];
            
            requiredEnvVars.forEach(envVar => {
                if (!envContent.includes(envVar)) {
                    this.issues.push({
                        type: 'missing_env_var',
                        file: '.env',
                        variable: envVar,
                        message: `Missing environment variable: ${envVar}`
                    });
                }
            });
        }
        
        console.log('Database configuration verification completed');
    }
    
    async verifyMiddlewareAndAuth() {
        console.log('Verifying Middleware and Authentication...');
        
        // Check auth middleware
        const authMiddlewareFile = path.join(this.backendDir, 'middleware', 'auth.js');
        
        if (!fs.existsSync(authMiddlewareFile)) {
            this.issues.push({
                type: 'missing_file',
                file: 'middleware/auth.js',
                message: 'Authentication middleware file not found'
            });
            return;
        }
        
        const authContent = fs.readFileSync(authMiddlewareFile, 'utf8');
        
        // Check required auth functions
        const requiredAuthFunctions = [
            'hashPassword',
            'comparePassword',
            'generateToken',
            'verifyToken',
            'authenticateToken'
        ];
        
        requiredAuthFunctions.forEach(func => {
            if (!authContent.includes(func)) {
                this.issues.push({
                    type: 'missing_auth_function',
                    file: 'middleware/auth.js',
                    function: func,
                    message: `Missing auth function: ${func}`
                });
            }
        });
        
        // Check auth controller
        const authControllerFile = path.join(this.backendDir, 'controllers', 'authController.js');
        
        if (!fs.existsSync(authControllerFile)) {
            this.issues.push({
                type: 'missing_file',
                file: 'controllers/authController.js',
                message: 'Auth controller file not found'
            });
        }
        
        console.log('Middleware and authentication verification completed');
    }
    
    async verifyComponentImports() {
        console.log('Verifying Component Imports...');
        
        // Check ProtectedRoute component
        const protectedRouteFile = path.join(this.frontendDir, 'components', 'ProtectedRoute.jsx');
        
        if (!fs.existsSync(protectedRouteFile)) {
            this.issues.push({
                type: 'missing_file',
                file: 'components/ProtectedRoute.jsx',
                message: 'ProtectedRoute component not found'
            });
            return;
        }
        
        const protectedRouteContent = fs.readFileSync(protectedRouteFile, 'utf8');
        
        // Check required imports
        const requiredImports = [
            'react',
            'react-router-dom',
            '../contexts/AuthContext'
        ];
        
        requiredImports.forEach(importItem => {
            if (!protectedRouteContent.includes(importItem)) {
                this.issues.push({
                    type: 'missing_import',
                    file: 'components/ProtectedRoute.jsx',
                    import: importItem,
                    message: `Missing import: ${importItem}`
                });
            }
        });
        
        // Check AuthContext
        const authContextFile = path.join(this.frontendDir, 'contexts', 'AuthContext.jsx');
        
        if (!fs.existsSync(authContextFile)) {
            this.issues.push({
                type: 'missing_file',
                file: 'contexts/AuthContext.jsx',
                message: 'AuthContext file not found'
            });
        }
        
        console.log('Component imports verification completed');
    }
    
    async verifyEnvironmentVariables() {
        console.log('Verifying Environment Variables...');
        
        const envFile = path.join(this.backendDir, '.env');
        
        if (!fs.existsSync(envFile)) {
            this.issues.push({
                type: 'missing_env_file',
                file: '.env',
                message: '.env file not found'
            });
            return;
        }
        
        const envContent = fs.readFileSync(envFile, 'utf8');
        
        // Check critical environment variables
        const criticalEnvVars = [
            'DB_HOST_LOCAL',
            'DB_USER_LOCAL',
            'DB_PASSWORD_LOCAL',
            'DB_NAME_LOCAL',
            'DB_PORT_LOCAL',
            'JWT_SECRET',
            'JWT_EXPIRES_IN',
            'FRONTEND_URL',
            'NODE_ENV'
        ];
        
        criticalEnvVars.forEach(envVar => {
            if (!envContent.includes(envVar)) {
                this.issues.push({
                    type: 'missing_env_var',
                    file: '.env',
                    variable: envVar,
                    message: `Missing critical environment variable: ${envVar}`
                });
            }
        });
        
        // Check for hardcoded secrets
        const hardcodedSecrets = [
            'your_jwt_secret_key_here',
            'your_session_secret_here',
            'password=',
            'secret='
        ];
        
        hardcodedSecrets.forEach(secret => {
            if (envContent.includes(secret)) {
                this.issues.push({
                    type: 'hardcoded_secret',
                    file: '.env',
                    secret: secret,
                    message: `Hardcoded secret found: ${secret}`
                });
            }
        });
        
        console.log('Environment variables verification completed');
    }
    
    generateReport() {
        this.report = {
            timestamp: new Date().toISOString(),
            summary: {
                total_issues: this.issues.length,
                total_warnings: this.warnings.length,
                total_fixes: this.fixes.length
            },
            issues: this.issues,
            warnings: this.warnings,
            fixes: this.fixes,
            statistics: {
                frontend_routing: this.issues.filter(i => i.type.includes('route') || i.type.includes('import')).length,
                backend_routing: this.issues.filter(i => i.type.includes('route') || i.type.includes('import')).length,
                file_structure: this.issues.filter(i => i.type === 'missing_file').length,
                configuration: this.issues.filter(i => i.type.includes('env') || i.type.includes('db')).length
            }
        };
        
        // Save report
        const reportFile = path.join(this.backendDir, 'infrastructure', 'logs', 'system_integrity_report.json');
        fs.writeFileSync(reportFile, JSON.stringify(this.report, null, 2));
        
        // Generate summary
        console.log('\n=== SYSTEM INTEGRITY VERIFICATION SUMMARY ===');
        console.log(`Timestamp: ${this.report.timestamp}`);
        console.log(`Total Issues: ${this.report.summary.total_issues}`);
        console.log(`Total Warnings: ${this.report.summary.total_warnings}`);
        console.log(`Total Fixes: ${this.report.summary.total_fixes}`);
        
        if (this.issues.length > 0) {
            console.log('\n--- ISSUES FOUND ---');
            this.issues.forEach((issue, index) => {
                console.log(`${index + 1}. [${issue.type.toUpperCase()}] ${issue.message}`);
                console.log(`   File: ${issue.file}`);
                if (issue.path) console.log(`   Path: ${issue.path}`);
                if (issue.import) console.log(`   Import: ${issue.import}`);
                if (issue.variable) console.log(`   Variable: ${issue.variable}`);
            });
        }
        
        if (this.warnings.length > 0) {
            console.log('\n--- WARNINGS ---');
            this.warnings.forEach((warning, index) => {
                console.log(`${index + 1}. [${warning.type.toUpperCase()}] ${warning.message}`);
                console.log(`   File: ${warning.file}`);
            });
        }
        
        console.log('\n--- STATISTICS ---');
        Object.entries(this.report.statistics).forEach(([category, count]) => {
            console.log(`${category}: ${count} issues`);
        });
        
        console.log('\n=== END VERIFICATION SUMMARY ===');
        console.log(`Detailed report saved to: ${reportFile}`);
    }
}

// Run the verification
async function runSystemVerification() {
    const verifier = new SystemIntegrityVerifier();
    
    try {
        await verifier.verifySystemIntegrity();
        
        if (verifier.issues.length === 0) {
            console.log('\n\n\n');
            console.log('=====================================');
            console.log('  SYSTEM INTEGRITY VERIFICATION');
            console.log('=====================================');
            console.log('Status: PASSED');
            console.log('All routing, file names, and configurations are correct!');
            console.log('The system is ready for user deployment.');
            console.log('=====================================');
        } else {
            console.log('\n\n\n');
            console.log('=====================================');
            console.log('  SYSTEM INTEGRITY VERIFICATION');
            console.log('=====================================');
            console.log('Status: FAILED');
            console.log(`${verifier.issues.length} issues found that need to be fixed.`);
            console.log('Please review the detailed report and fix all issues.');
            console.log('=====================================');
        }
        
    } catch (error) {
        console.error('System verification failed:', error);
        process.exit(1);
    }
}

// Run if called directly
if (require.main === module) {
    runSystemVerification();
}

module.exports = SystemIntegrityVerifier;
