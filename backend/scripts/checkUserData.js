const mysql = require('mysql2/promise');

async function checkUserData() {
    let connection;
    
    try {
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Checking user data...');

        // Check all users
        const [users] = await connection.execute('SELECT id, email, first_name, last_name, role, department, is_active FROM users_profile');
        
        console.log('\n=== Users in Database ===');
        users.forEach(user => {
            console.log(`ID: ${user.id}, Email: ${user.email}, Name: ${user.first_name} ${user.last_name}, Role: ${user.role}, Department: ${user.department}, Active: ${user.is_active}`);
        });

        // Check if passwords are set
        const [passwordCheck] = await connection.execute('SELECT email, password FROM users_profile WHERE email IN ("admin@xurya.com", "masviki.agam@xurya.com", "monika.adriani@xurya.com", "iqbal.januari@xurya.com")');
        
        console.log('\n=== Password Status ===');
        passwordCheck.forEach(user => {
            console.log(`Email: ${user.email}, Password: ${user.password ? 'SET' : 'NOT SET'}, Length: ${user.password ? user.password.length : 0}`);
        });

    } catch (error) {
        console.error('Error checking user data:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

checkUserData();
