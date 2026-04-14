const mysql = require('mysql2/promise');
const { comparePassword } = require('../middleware/auth');

async function testLogin() {
    let connection;
    
    try {
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Testing login credentials...');

        // Test credentials
        const testCredentials = [
            { email: 'admin@xurya.com', password: 'admin123' },
            { email: 'masviki.agam@xurya.com', password: 'password123' },
            { email: 'monika.adriani@xurya.com', password: 'password123' },
            { email: 'iqbal.januari@xurya.com', password: 'password123' }
        ];

        for (const cred of testCredentials) {
            console.log(`\n=== Testing: ${cred.email} ===`);
            
            // Get user from database
            const [users] = await connection.execute(
                'SELECT id, email, password, first_name, last_name, role, department, is_active FROM users_profile WHERE email = ? AND is_active = 1',
                [cred.email]
            );

            if (users.length === 0) {
                console.log(`User not found or inactive: ${cred.email}`);
                continue;
            }

            const user = users[0];
            console.log(`User found: ${user.first_name} ${user.last_name}`);
            console.log(`Password in DB: ${user.password}`);
            console.log(`Password provided: ${cred.password}`);

            // Test password comparison
            try {
                const isPasswordValid = await comparePassword(cred.password, user.password);
                console.log(`Password valid: ${isPasswordValid}`);
            } catch (error) {
                console.log(`Password comparison error: ${error.message}`);
            }
        }

    } catch (error) {
        console.error('Error testing login:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

testLogin();
