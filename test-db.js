const { connectDB } = require('./config/db');

console.log('🔌 Testing Database Connection...\n');
console.log('Please wait...\n');

connectDB();