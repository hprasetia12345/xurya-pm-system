const mysql = require('mysql2/promise');
const { hashPassword } = require('../middleware/auth');

async function fixUserPasswords() {
    let connection;
    
    try {
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Fixing user passwords...');

        // Get all users with plain text passwords
        const [users] = await connection.execute('SELECT id, email, password FROM users_profile');
        
        console.log(`Found ${users.length} users to update`);

        for (const user of users) {
            console.log(`Processing: ${user.email}`);
            
            // Skip if password is already hashed (bcrypt hashes are 60 characters long)
            if (user.password.length >= 60) {
                console.log(`Password already hashed for ${user.email}`);
                continue;
            }
            
            // Hash the plain text password
            const hashedPassword = await hashPassword(user.password);
            
            // Update the password in database
            await connection.execute(
                'UPDATE users_profile SET password = ? WHERE id = ?',
                [hashedPassword, user.id]
            );
            
            console.log(`Password hashed for ${user.email}`);
        }

        console.log('\n=== Verification ===');
        
        // Test one user to verify
        const [testUser] = await connection.execute(
            'SELECT email, password FROM users_profile WHERE email = ?',
            ['admin@xurya.com']
        );
        
        if (testUser.length > 0) {
            console.log(`Admin password length: ${testUser[0].password.length} (should be 60 for bcrypt)`);
            console.log(`Password starts with: ${testUser[0].password.substring(0, 10)}...`);
        }

        console.log('User passwords fixed successfully!');

    } catch (error) {
        console.error('Error fixing user passwords:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

fixUserPasswords();
