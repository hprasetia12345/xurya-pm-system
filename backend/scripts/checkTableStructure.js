const mysql = require('mysql2/promise');

async function checkTableStructure() {
    let connection;
    
    try {
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'xurya_pm'
        });

        console.log('Connected to database successfully');

        // Check users_profile table structure
        console.log('\n=== Users Profile Table Structure ===');
        const [userColumns] = await connection.execute('SHOW COLUMNS FROM users_profile');
        userColumns.forEach(col => {
            console.log(`${col.Field}: ${col.Type} ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Default ? `DEFAULT ${col.Default}` : ''}`);
        });

        // Check projects table structure
        console.log('\n=== Projects Table Structure ===');
        const [projectColumns] = await connection.execute('SHOW COLUMNS FROM projects');
        projectColumns.forEach(col => {
            console.log(`${col.Field}: ${col.Type} ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Default ? `DEFAULT ${col.Default}` : ''}`);
        });

        // Check tasks table structure
        console.log('\n=== Tasks Table Structure ===');
        const [taskColumns] = await connection.execute('SHOW COLUMNS FROM tasks');
        taskColumns.forEach(col => {
            console.log(`${col.Field}: ${col.Type} ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Default ? `DEFAULT ${col.Default}` : ''}`);
        });

    } catch (error) {
        console.error('Error checking table structure:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

checkTableStructure();
