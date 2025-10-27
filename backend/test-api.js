// Simple test script to check if backend is running
const http = require('http');

const testEndpoint = (path, method = 'GET', data = null) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        resolve({ status: res.statusCode, data: body });
      });
    });

    req.on('error', (err) => reject(err));
    req.setTimeout(5000, () => reject(new Error('Request timeout')));
    
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
};

async function testAPI() {
  try {
    console.log('Testing backend API...\n');
    
    // Test GET /todos
    const getTodos = await testEndpoint('/todos');
    console.log('✅ GET /todos:', getTodos.status, getTodos.data);
    
    // Test POST /todos
    const newTodo = await testEndpoint('/todos', 'POST', {
      title: 'Test todo',
      completed: false
    });
    console.log('✅ POST /todos:', newTodo.status, newTodo.data);
    
    console.log('\n🎉 Backend is running correctly!');
  } catch (error) {
    console.log('❌ Backend is not running or error occurred:', error.message);
    console.log('\nTo start backend: npm start');
  }
}

testAPI();