const mysql = require('mysql2'); 
const tests = [ 
  { user: 'root', password: '', port: 3306 }, 
  { user: 'root', password: '123456', port: 3306 }, 
  { user: 'root', password: '', port: 3307 }, 
  { user: 'root', password: '123456', port: 3307 } 
]; 
async function test() { 
  for (const t of tests) { 
    const conn = mysql.createConnection({ host:'localhost', user:t.user, password:t.password, port:t.port }); 
    try { 
      await new Promise((resolve,reject)= conn.connect((err)=; }); 
      process.exit(0); 
    } catch(e) { console.log('? Failed'); } 
  } 
  console.log('No working credentials found'); 
} 
test(); 
