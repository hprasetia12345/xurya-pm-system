const mysql = require('mysql2/promise');
require('dotenv').config();

class DatabaseConfig {
    constructor() {
        this.connections = {};
        this.currentEnv = process.env.NODE_ENV || 'development';
        this.dbEnv = process.env.DB_ENV || 'local';
    }

    // Get database configuration based on environment
    getDatabaseConfig(env = this.dbEnv) {
        const configs = {
            local: {
                host: process.env.DB_HOST_LOCAL || 'localhost',
                user: process.env.DB_USER_LOCAL || 'root',
                password: process.env.DB_PASSWORD_LOCAL || '',
                database: process.env.DB_NAME_LOCAL || 'xurya_pm',
                port: parseInt(process.env.DB_PORT_LOCAL) || 3306,
                timezone: '+07:00',
                charset: 'utf8mb4',
                acquireTimeout: 60000,
                timeout: 60000,
                reconnect: true,
                connectionLimit: 10
            },
            staging: {
                host: process.env.DB_HOST_STAGING,
                user: process.env.DB_USER_STAGING,
                password: process.env.DB_PASSWORD_STAGING,
                database: process.env.DB_NAME_STAGING,
                port: parseInt(process.env.DB_PORT_STAGING) || 3306,
                timezone: '+07:00',
                charset: 'utf8mb4',
                acquireTimeout: 60000,
                timeout: 60000,
                reconnect: true,
                connectionLimit: 10
            },
            production: {
                host: process.env.DB_HOST_PROD,
                user: process.env.DB_USER_PROD,
                password: process.env.DB_PASSWORD_PROD,
                database: process.env.DB_NAME_PROD,
                port: parseInt(process.env.DB_PORT_PROD) || 3306,
                timezone: '+07:00',
                charset: 'utf8mb4',
                acquireTimeout: 60000,
                timeout: 60000,
                reconnect: true,
                connectionLimit: 20
            }
        };

        const config = configs[env];
        
        if (!config) {
            throw new Error(`Database configuration not found for environment: ${env}`);
        }

        // Validate required fields
        const requiredFields = ['host', 'user', 'database'];
        for (const field of requiredFields) {
            if (!config[field]) {
                throw new Error(`Database configuration missing required field: ${field} for environment: ${env}`);
            }
        }

        return config;
    }

    // Create database connection pool
    async createConnection(env = this.dbEnv) {
        const config = this.getDatabaseConfig(env);
        const connectionKey = `${env}_${config.host}_${config.database}`;

        if (this.connections[connectionKey]) {
            return this.connections[connectionKey];
        }

        try {
            const pool = mysql.createPool(config);
            
            // Test connection
            const connection = await pool.getConnection();
            await connection.ping();
            connection.release();

            this.connections[connectionKey] = pool;
            console.log(`Database connection established for ${env} environment`);
            
            return pool;
        } catch (error) {
            console.error(`Failed to connect to database (${env}):`, error);
            throw new Error(`Database connection failed for ${env} environment: ${error.message}`);
        }
    }

    // Get connection for current environment
    async getConnection() {
        return await this.createConnection(this.dbEnv);
    }

    // Get connection for specific environment
    async getConnectionByEnv(env) {
        return await this.createConnection(env);
    }

    // Switch environment
    switchEnvironment(env) {
        if (!['local', 'staging', 'production'].includes(env)) {
            throw new Error(`Invalid environment: ${env}. Must be one of: local, staging, production`);
        }
        
        this.dbEnv = env;
        console.log(`Switched to ${env} database environment`);
    }

    // Close all connections
    async closeAllConnections() {
        const connectionKeys = Object.keys(this.connections);
        
        for (const key of connectionKeys) {
            try {
                await this.connections[key].end();
                console.log(`Closed database connection: ${key}`);
            } catch (error) {
                console.error(`Error closing connection ${key}:`, error);
            }
        }
        
        this.connections = {};
    }

    // Test database connection
    async testConnection(env = this.dbEnv) {
        try {
            const pool = await this.createConnection(env);
            const connection = await pool.getConnection();
            
            // Test basic query
            const [rows] = await connection.execute('SELECT 1 as test');
            await connection.release();
            
            return {
                success: true,
                message: `Database connection successful for ${env} environment`,
                result: rows[0]
            };
        } catch (error) {
            return {
                success: false,
                message: `Database connection failed for ${env} environment: ${error.message}`,
                error: error
            };
        }
    }

    // Get database info
    async getDatabaseInfo(env = this.dbEnv) {
        try {
            const pool = await this.createConnection(env);
            const connection = await pool.getConnection();
            
            // Get database version
            const [versionRows] = await connection.execute('SELECT VERSION() as version');
            
            // Get database size
            const [sizeRows] = await connection.execute(`
                SELECT 
                    table_schema as 'database',
                    ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'size_mb'
                FROM information_schema.tables 
                WHERE table_schema = DATABASE()
                GROUP BY table_schema
            `);
            
            // Get table count
            const [tableRows] = await connection.execute(`
                SELECT COUNT(*) as table_count 
                FROM information_schema.tables 
                WHERE table_schema = DATABASE()
            `);
            
            await connection.release();
            
            return {
                success: true,
                environment: env,
                version: versionRows[0].version,
                size_mb: sizeRows[0]?.size_mb || 0,
                table_count: tableRows[0]?.table_count || 0
            };
        } catch (error) {
            return {
                success: false,
                message: `Failed to get database info for ${env}: ${error.message}`,
                error: error
            };
        }
    }

    // Execute query with automatic connection management
    async executeQuery(query, params = [], env = this.dbEnv) {
        try {
            const pool = await this.createConnection(env);
            const [rows] = await pool.execute(query, params);
            return rows;
        } catch (error) {
            console.error(`Query execution failed (${env}):`, error);
            throw error;
        }
    }

    // Execute transaction
    async executeTransaction(queries, env = this.dbEnv) {
        const pool = await this.createConnection(env);
        const connection = await pool.getConnection();
        
        try {
            await connection.beginTransaction();
            
            const results = [];
            for (const { query, params } of queries) {
                const [rows] = await connection.execute(query, params);
                results.push(rows);
            }
            
            await connection.commit();
            return results;
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    }

    // Health check
    async healthCheck() {
        const results = {};
        
        for (const env of ['local', 'staging', 'production']) {
            try {
                const config = this.getDatabaseConfig(env);
                if (config.host) { // Only test if configuration exists
                    results[env] = await this.testConnection(env);
                } else {
                    results[env] = {
                        success: false,
                        message: `Database configuration not found for ${env} environment`
                    };
                }
            } catch (error) {
                results[env] = {
                    success: false,
                    message: `Health check failed for ${env}: ${error.message}`
                };
            }
        }
        
        return results;
    }

    // Get current environment info
    getCurrentEnvironment() {
        return {
            node_env: this.currentEnv,
            db_env: this.dbEnv,
            config: this.getDatabaseConfig()
        };
    }
}

// Create singleton instance
const databaseConfig = new DatabaseConfig();

// Export the instance and class
module.exports = databaseConfig;
module.exports.DatabaseConfig = DatabaseConfig;
