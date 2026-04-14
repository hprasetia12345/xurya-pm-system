const http = require('http');

// Test different users to verify RBAC
const users = [
    {
        email: 'admin@xurya.com',
        password: 'admin123',
        expectedRole: 'super_admin',
        description: 'Super Admin'
    },
    {
        email: 'monika.adriani@xurya.com',
        password: 'password123',
        expectedRole: 'engineering_lead',
        description: 'Engineering Lead (Monika Adriani)'
    },
    {
        email: 'iqbal.januari@xurya.com',
        password: 'password123',
        expectedRole: 'scm_manager',
        description: 'SCM Manager (Iqbal Januari)'
    }
];

function testUserLogin(user, callback) {
    const postData = JSON.stringify({
        email: user.email,
        password: user.password
    });

    const options = {
        hostname: 'localhost',
        port: 3001,
        path: '/api/auth/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const req = http.request(options, (res) => {
        let data = '';
        
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            try {
                const response = JSON.parse(data);
                callback(null, {
                    statusCode: res.statusCode,
                    success: response.success,
                    data: response.data,
                    message: response.message
                });
            } catch (error) {
                callback(error, null);
            }
        });
    });

    req.on('error', (error) => {
        callback(error, null);
    });

    req.write(postData);
    req.end();
}

// Test all users sequentially
async function testAllUsers() {
    console.log('=== RBAC TESTING FOR ALL USER ROLES ===\n');
    
    for (let i = 0; i < users.length; i++) {
        const user = users[i];
        console.log(`Testing ${user.description}...`);
        
        await new Promise((resolve) => {
            testUserLogin(user, (error, result) => {
                if (error) {
                    console.log(`  ERROR: ${error.message}\n`);
                } else {
                    console.log(`  Status: ${result.statusCode}`);
                    console.log(`  Success: ${result.success}`);
                    console.log(`  Message: ${result.message}`);
                    
                    if (result.success && result.data) {
                        console.log(`  User: ${result.data.user.full_name}`);
                        console.log(`  Role: ${result.data.user.role}`);
                        console.log(`  Department: ${result.data.user.department}`);
                        console.log(`  Menu Items: ${result.data.menu.length}`);
                        
                        // Show menu for this role
                        result.data.menu.forEach((item, index) => {
                            console.log(`    ${index + 1}. ${item.name} (${item.path})`);
                        });
                        
                        console.log(`  Permissions: ${result.data.permissions.join(', ')}`);
                        console.log(`  Stats: ${result.data.stats.assigned_projects} projects, ${result.data.stats.assigned_tasks} tasks`);
                        
                        // Verify role matches expectation
                        if (result.data.user.role === user.expectedRole) {
                            console.log(`  \u2705 Role verification: PASSED`);
                        } else {
                            console.log(`  \u274c Role verification: FAILED (expected ${user.expectedRole}, got ${result.data.user.role})`);
                        }
                    }
                }
                console.log('');
                resolve();
            });
        });
    }
    
    console.log('=== RBAC TESTING COMPLETED ===');
}

testAllUsers();
