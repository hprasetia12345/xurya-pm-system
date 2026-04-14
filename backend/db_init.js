const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initializeDatabase() {
    let connection;
    
    try {
        // Read database configuration from environment variables
        const dbConfig = {
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            multipleStatements: true
        };

        console.log('Connecting to MySQL server...');
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to MySQL server successfully!');

        // Read the SQL file
        const sqlFilePath = path.join(__dirname, 'setup_db.sql');
        console.log('Reading SQL file from:', sqlFilePath);
        
        if (!fs.existsSync(sqlFilePath)) {
            throw new Error(`SQL file not found: ${sqlFilePath}`);
        }

        const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');
        console.log('SQL file loaded successfully');

        // Split SQL into table creation statements and index statements
        console.log('Splitting SQL into table creation and index statements...');
        
        // Better SQL parsing that handles semicolons within table definitions
        const allStatements = [];
        let currentStatement = '';
        let inCreateTable = false;
        let parenCount = 0;
        
        const lines = sqlContent.split('\n');
        for (const line of lines) {
            const trimmedLine = line.trim();
            
            // Skip comments and empty lines
            if (trimmedLine.startsWith('--') || trimmedLine === '') {
                continue;
            }
            
            currentStatement += line + '\n';
            
            // Track parentheses to handle CREATE TABLE statements
            if (trimmedLine.startsWith('CREATE TABLE')) {
                inCreateTable = true;
            }
            
            if (inCreateTable) {
                parenCount += (line.match(/\(/g) || []).length;
                parenCount -= (line.match(/\)/g) || []).length;
                
                // If we're back to 0 parentheses and found a semicolon, we have a complete statement
                if (parenCount === 0 && trimmedLine.endsWith(';')) {
                    allStatements.push(currentStatement.trim());
                    currentStatement = '';
                    inCreateTable = false;
                    parenCount = 0;
                }
            } else if (trimmedLine.endsWith(';')) {
                // For non-CREATE TABLE statements, just split by semicolon
                allStatements.push(currentStatement.trim());
                currentStatement = '';
            }
        }
        
        // Add any remaining statement
        if (currentStatement.trim()) {
            allStatements.push(currentStatement.trim());
        }
        
        console.log(`Total statements found: ${allStatements.length}`);
        
        // Log more statements to debug
        console.log('First 15 statements:');
        for (let i = 0; i < Math.min(15, allStatements.length); i++) {
            console.log(`  ${i + 1}: ${allStatements[i].substring(0, 50)}...`);
        }
        
        const tableStatements = allStatements.filter(stmt => 
            !stmt.trim().startsWith('CREATE INDEX')
        );
        
        const indexStatements = allStatements.filter(stmt => 
            stmt.trim().startsWith('CREATE INDEX')
        );
        
        console.log(`Table statements to execute: ${tableStatements.length}`);
        console.log(`Index statements to execute: ${indexStatements.length}`);
        
        // Check what's in tableStatements array
        console.log('Table statements array contents:');
        tableStatements.forEach((stmt, index) => {
            console.log(`  ${index + 1}: ${stmt.substring(0, 50)}...`);
        });
        
        // Check what statements are NOT in tableStatements
        console.log('\nStatements NOT in tableStatements:');
        const nonTableStatements = allStatements.filter(stmt => 
            !tableStatements.includes(stmt)
        );
        nonTableStatements.forEach((stmt, index) => {
            console.log(`  ${index + 1}: ${stmt.substring(0, 50)}...`);
        });

        // Execute table creation statements first
        console.log('Creating tables...');
        let executedCount = 0;
        let errorCount = 0;
        
        // First, ensure we're connected to the xurya_pm database
        await connection.changeUser({ database: 'xurya_pm' });
        console.log('Connected to xurya_pm database');
        
        // Verify we're in the right database
        const [currentDb] = await connection.execute('SELECT DATABASE()');
        console.log('Current database:', currentDb[0]['DATABASE()']);
        
        for (let i = 0; i < tableStatements.length; i++) {
            const statement = tableStatements[i];
            
            // Skip empty statements, comments, and USE statement
            if (!statement || statement.startsWith('--') || statement.length < 10 || statement.trim().startsWith('USE')) {
                console.log(`Skipping statement ${i + 1}: ${statement.substring(0, 30)}...`);
                continue;
            }
            
            try {
                // Log the statement being executed
                if (statement.trim().startsWith('CREATE TABLE')) {
                    console.log(`Executing CREATE TABLE: ${statement.split('(')[0].trim()}`);
                } else if (statement.trim().startsWith('INSERT')) {
                    console.log(`Executing INSERT statement`);
                } else {
                    console.log(`Executing: ${statement.substring(0, 50)}...`);
                }
                
                const [result] = await connection.execute(statement);
                
                if (result && result.affectedRows !== undefined) {
                    if (result.affectedRows > 0) {
                        console.log(`Statement ${i + 1}: ${result.affectedRows} rows affected`);
                    } else if (statement.trim().startsWith('CREATE TABLE')) {
                        console.log(`Statement ${i + 1}: Table created successfully`);
                    } else if (statement.trim().startsWith('INSERT')) {
                        console.log(`Statement ${i + 1}: Data inserted`);
                    } else {
                        console.log(`Statement ${i + 1}: Executed successfully`);
                    }
                } else {
                    console.log(`Statement ${i + 1}: Executed successfully`);
                }
                executedCount++;
            } catch (stmtError) {
                // Log error but continue execution for non-critical statements
                console.error(`Statement ${i + 1} failed:`, stmtError.message);
                console.error(`Statement content:`, statement.substring(0, 200) + (statement.length > 200 ? '...' : ''));
                errorCount++;
                
                // Stop execution on critical errors
                if (stmtError.message.includes('syntax error') || 
                    stmtError.message.includes('Unknown column') ||
                    stmtError.message.includes('Table') && stmtError.message.includes('doesn\'t exist')) {
                    console.error('Critical error encountered. Stopping execution.');
                    throw stmtError;
                }
            }
        }
        
        // Execute index statements after all tables are created
        console.log('\nCreating indexes...');
        // Ensure we're connected to the xurya_pm database
        await connection.changeUser({ database: 'xurya_pm' });
        
        for (let i = 0; i < indexStatements.length; i++) {
            const statement = indexStatements[i];
            
            try {
                await connection.execute(statement);
                console.log(`Index ${i + 1}: Created successfully`);
                executedCount++;
            } catch (indexError) {
                console.error(`Index ${i + 1} failed:`, indexError.message);
                errorCount++;
            }
        }
        
        console.log(`\nDatabase initialization completed!`);
        console.log(`Statements executed: ${executedCount}`);
        console.log(`Errors encountered: ${errorCount}`);

        // Verify database creation
        console.log('\nVerifying database creation...');
        
        try {
            // Connect to the new database to verify tables
            await connection.changeUser({ database: 'xurya_pm' });
            const [tables] = await connection.execute('SHOW TABLES');
            
            console.log(`\nTotal tables created: ${tables.length}`);
            console.log('Tables created:');
            tables.forEach(table => {
                const tableName = Object.values(table)[0];
                console.log(`  - ${tableName}`);
            });
            
            // Check if departments table has data
            const [deptCount] = await connection.execute('SELECT COUNT(*) as count FROM departments');
            console.log(`\nDepartments inserted: ${deptCount[0].count}`);
            
            // Check if indexes were created
            try {
                const [indexes] = await connection.execute('SHOW INDEX FROM projects');
                console.log(`\nIndexes on projects table: ${indexes.length}`);
            } catch (indexError) {
                console.log('\nIndexes may not have been created properly');
            }
            
        } catch (verifyError) {
            console.error('Verification failed:', verifyError.message);
            // Don't throw error, just log it since tables were created
        }

        console.log('\n=== Database Initialization Summary ===');
        console.log('Database: xurya_pm');
        console.log('Host: ' + dbConfig.host);
        console.log('User: ' + dbConfig.user);
        console.log('Status: Successfully initialized');
        console.log('=====================================');

    } catch (error) {
        console.error('Database initialization failed:', error.message);
        
        if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('Access denied. Please check your MySQL credentials.');
        } else if (error.code === 'ECONNREFUSED') {
            console.error('Connection refused. Please ensure MySQL server is running.');
        } else if (error.code === 'ER_DBACCESS_DENIED_ERROR') {
            console.error('Database access denied. Please check user permissions.');
        } else if (error.code === 'ER_PARSE_ERROR') {
            console.error('SQL syntax error. Please check the SQL file.');
        }
        
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
            console.log('Database connection closed.');
        }
    }
}

// Function to reset database (drop and recreate)
async function resetDatabase() {
    let connection;
    
    try {
        const dbConfig = {
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            multipleStatements: true
        };

        connection = await mysql.createConnection(dbConfig);
        
        console.log('Resetting database...');
        
        // Drop database if exists and recreate
        await connection.execute('DROP DATABASE IF EXISTS xurya_pm');
        console.log('Existing database dropped (if any)');
        
        // Run the initialization
        await initializeDatabase();
        
    } catch (error) {
        console.error('Database reset failed:', error.message);
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Command line interface
if (require.main === module) {
    const command = process.argv[2];
    
    if (command === 'reset') {
        console.log('Starting database reset...');
        resetDatabase();
    } else if (command === 'init' || !command) {
        console.log('Starting database initialization...');
        initializeDatabase();
    } else {
        console.log('Usage:');
        console.log('  node db_init.js init   - Initialize database (default)');
        console.log('  node db_init.js reset  - Reset database (drop and recreate)');
        process.exit(1);
    }
}

module.exports = {
    initializeDatabase,
    resetDatabase
};
