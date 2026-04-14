const http = require('http');

// Test dashboard API specifically
function getAuthToken(email, password, callback) {
    const postData = JSON.stringify({ email, password });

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
                if (response.success && response.data) {
                    callback(null, response.data.token, response.data.user);
                } else {
                    callback(new Error('Login failed'), null, null);
                }
            } catch (error) {
                callback(error, null, null);
            }
        });
    });

    req.on('error', (error) => {
        callback(error, null, null);
    });

    req.write(postData);
    req.end();
}

function testDashboardAPI(token, user, callback) {
    const options = {
        hostname: 'localhost',
        port: 3001,
        path: '/api/data/dashboard',
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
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

    req.end();
}

async function testDashboardForUser(email, password, description) {
    console.log(`Testing Dashboard API for ${description}...`);
    
    try {
        const { token, user } = await new Promise((resolve, reject) => {
            getAuthToken(email, password, (error, token, user) => {
                if (error) reject(error);
                else resolve({ token, user });
            });
        });

        console.log(`  User logged in: ${user.full_name} (${user.role})`);

        const result = await new Promise((resolve, reject) => {
            testDashboardAPI(token, user, (error, result) => {
                if (error) reject(error);
                else resolve(result);
            });
        });

        console.log(`  Dashboard API Status: ${result.statusCode}`);
        console.log(`  Success: ${result.success}`);
        console.log(`  Message: ${result.message}`);
        
        if (result.success && result.data) {
            console.log(`  Dashboard Data:`);
            const stats = result.data;
            
            if (stats.projects) {
                console.log(`    Projects:`);
                console.log(`      - Total: ${stats.projects.total_projects || 0}`);
                console.log(`      - Planning: ${stats.projects.planning_projects || 0}`);
                console.log(`      - Construction: ${stats.projects.construction_projects || 0}`);
                console.log(`      - Completed: ${stats.projects.completed_projects || 0}`);
                if (stats.projects.total_capacity) {
                    console.log(`      - Total Capacity: ${stats.projects.total_capacity} kW`);
                }
            }
            
            if (stats.tasks) {
                console.log(`    Tasks:`);
                console.log(`      - Total: ${stats.tasks.total_tasks || 0}`);
                console.log(`      - Todo: ${stats.tasks.todo_tasks || 0}`);
                console.log(`      - In Progress: ${stats.tasks.in_progress_tasks || 0}`);
                console.log(`      - Done: ${stats.tasks.done_tasks || 0}`);
                console.log(`      - Overdue: ${stats.tasks.overdue_tasks || 0}`);
            }
            
            if (stats.assigned_projects !== undefined) {
                console.log(`    Assigned Projects: ${stats.assigned_projects}`);
            }
            
            if (stats.users) {
                console.log(`    Users: ${stats.users.total_users || 0}`);
            }
            
            if (stats.recent_activities) {
                console.log(`    Recent Activities: ${stats.recent_activities.length} items`);
            }
            
            if (stats.upcoming_deadlines) {
                console.log(`    Upcoming Deadlines: ${stats.upcoming_deadlines.length} items`);
            }
        } else {
            console.log(`  Error: Dashboard API failed`);
        }
        
    } catch (error) {
        console.log(`  ERROR: ${error.message}`);
    }
    
    console.log('');
}

async function testAllUsers() {
    console.log('=== DASHBOARD API TESTING ===\n');
    
    await testDashboardForUser('masviki.agam@xurya.com', 'password123', 'Project Manager');
    await testDashboardForUser('monika.adriani@xurya.com', 'password123', 'Engineering Lead');
    await testDashboardForUser('iqbal.januari@xurya.com', 'password123', 'SCM Manager');
    await testDashboardForUser('admin@xurya.com', 'admin123', 'Super Admin');
    
    console.log('=== DASHBOARD API TESTING COMPLETED ===');
}

testAllUsers();
