const http = require('http');

// Test login API
const testData = {
    email: 'masviki.agam@xurya.com',
    password: 'password123'
};

const postData = JSON.stringify(testData);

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
    console.log(`Status: ${res.statusCode}`);
    console.log(`Headers: ${JSON.stringify(res.headers)}`);
    
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        
        try {
            const response = JSON.parse(data);
            console.log('\n=== LOGIN TEST RESULTS ===');
            console.log('Success:', response.success);
            console.log('Message:', response.message);
            
            if (response.success && response.data) {
                console.log('\nUser Info:');
                console.log('Name:', response.data.user.full_name);
                console.log('Email:', response.data.user.email);
                console.log('Role:', response.data.user.role);
                console.log('Department:', response.data.user.department);
                
                console.log('\nMenu Items:', response.data.menu.length);
                response.data.menu.forEach((item, index) => {
                    console.log(`${index + 1}. ${item.name} - ${item.path}`);
                });
                
                console.log('\nPermissions:', response.data.permissions.join(', '));
                
                console.log('\nStats:');
                console.log('Assigned Projects:', response.data.stats.assigned_projects);
                console.log('Assigned Tasks:', response.data.stats.assigned_tasks);
            }
        } catch (error) {
            console.log('Error parsing response:', error.message);
        }
    });
});

req.on('error', (error) => {
    console.error('Request error:', error.message);
});

req.write(postData);
req.end();

console.log('Testing login API with Project Manager credentials...');
