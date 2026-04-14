const http = require('http');

// Get token from login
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
                    callback(null, response.data.token);
                } else {
                    callback(new Error('Login failed'), null);
                }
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

// Test data filtering with authenticated request
function testDataFiltering(token, endpoint, description, callback) {
    const options = {
        hostname: 'localhost',
        port: 3001,
        path: `/api/data${endpoint}`,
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

// Test data filtering for different users
async function testDataAccess() {
    console.log('=== DATA FILTERING & ACCESS CONTROL TESTING ===\n');
    
    const testUsers = [
        {
            email: 'masviki.agam@xurya.com',
            password: 'password123',
            role: 'Project Manager',
            description: 'Should see projects they manage and related tasks'
        },
        {
            email: 'monika.adriani@xurya.com',
            password: 'password123',
            role: 'Engineering Lead',
            description: 'Should see tasks assigned to them'
        },
        {
            email: 'admin@xurya.com',
            password: 'admin123',
            role: 'Super Admin',
            description: 'Should see all projects and tasks'
        }
    ];

    for (const user of testUsers) {
        console.log(`Testing ${user.role} (${user.email})...`);
        console.log(`Expected: ${user.description}\n`);
        
        // Get auth token
        const token = await new Promise((resolve, reject) => {
            getAuthToken(user.email, user.password, (error, token) => {
                if (error) reject(error);
                else resolve(token);
            });
        });

        // Test dashboard access
        const dashboardResult = await new Promise((resolve, reject) => {
            testDataFiltering(token, '/dashboard', 'Dashboard', (error, result) => {
                if (error) reject(error);
                else resolve(result);
            });
        });

        console.log(`  Dashboard Access: ${dashboardResult.statusCode === 200 ? 'GRANTED' : 'DENIED'}`);
        
        if (dashboardResult.success && dashboardResult.data) {
            const stats = dashboardResult.data;
            console.log(`  Stats:`);
            if (stats.projects) {
                console.log(`    - Total Projects: ${stats.projects.total_projects || 'N/A'}`);
                console.log(`    - Planning Projects: ${stats.projects.planning_projects || 'N/A'}`);
                console.log(`    - Construction Projects: ${stats.projects.construction_projects || 'N/A'}`);
                console.log(`    - Completed Projects: ${stats.projects.completed_projects || 'N/A'}`);
            }
            if (stats.tasks) {
                console.log(`    - Total Tasks: ${stats.tasks.total_tasks || 'N/A'}`);
                console.log(`    - Todo Tasks: ${stats.tasks.todo_tasks || 'N/A'}`);
                console.log(`    - In Progress Tasks: ${stats.tasks.in_progress_tasks || 'N/A'}`);
                console.log(`    - Done Tasks: ${stats.tasks.done_tasks || 'N/A'}`);
            }
            if (stats.assigned_projects !== undefined) {
                console.log(`    - Assigned Projects: ${stats.assigned_projects}`);
            }
        }

        // Test projects access
        const projectsResult = await new Promise((resolve, reject) => {
            testDataFiltering(token, '/projects', 'Projects', (error, result) => {
                if (error) reject(error);
                else resolve(result);
            });
        });

        console.log(`  Projects Access: ${projectsResult.statusCode === 200 ? 'GRANTED' : 'DENIED'}`);
        
        if (projectsResult.success && projectsResult.data) {
            const projects = projectsResult.data.projects || [];
            console.log(`    - Projects Retrieved: ${projects.length}`);
            
            // Show project names for verification
            projects.slice(0, 2).forEach((project, index) => {
                console.log(`      ${index + 1}. ${project.project_name} (${project.customer})`);
            });
            
            if (projects.length > 2) {
                console.log(`      ... and ${projects.length - 2} more`);
            }
        }

        // Test tasks access
        const tasksResult = await new Promise((resolve, reject) => {
            testDataFiltering(token, '/tasks', 'Tasks', (error, result) => {
                if (error) reject(error);
                else resolve(result);
            });
        });

        console.log(`  Tasks Access: ${tasksResult.statusCode === 200 ? 'GRANTED' : 'DENIED'}`);
        
        if (tasksResult.success && tasksResult.data) {
            const tasks = tasksResult.data.tasks || [];
            console.log(`    - Tasks Retrieved: ${tasks.length}`);
            
            // Show task names for verification
            tasks.slice(0, 2).forEach((task, index) => {
                console.log(`      ${index + 1}. ${task.task_name} (${task.status})`);
            });
            
            if (tasks.length > 2) {
                console.log(`      ... and ${tasks.length - 2} more`);
            }
        }

        console.log('');
    }
    
    console.log('=== DATA FILTERING TESTING COMPLETED ===');
}

testDataAccess();
