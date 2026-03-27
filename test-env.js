const dotenv = require('dotenv');
dotenv.config();

console.log('=== Environment Variables Test ===');
console.log('PORT:', process.env.PORT);
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD ? '✅ Set (password exists)' : '❌ Not Set');
console.log('DB_NAME:', process.env.DB_NAME);
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Set' : '❌ Not Set');
console.log('===================================');

// Check if any values are missing
const required = ['PORT', 'DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
const missing = required.filter(key => !process.env[key]);

if (missing.length > 0) {
  console.log('\n❌ Missing required environment variables:', missing.join(', '));
} else {
  console.log('\n✅ All required environment variables are set!');
}