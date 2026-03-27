const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306
};

// Log database configuration (for debugging)
console.log('📊 Database Configuration:');
console.log(`   Host: ${dbConfig.host}`);
console.log(`   User: ${dbConfig.user}`);
console.log(`   Database: ${dbConfig.database}`);
console.log(`   Password: ${dbConfig.password ? '✅ Set' : '❌ Not Set'}`);

// Create Sequelize instance
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.user,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Connect to database
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL database connected successfully');
    
    // Sync all models (create tables)
    await sequelize.sync({ alter: false });
    console.log('✅ Database synced - Tables created/updated');
    
  } catch (error) {
    console.error('❌ Unable to connect to database:', error.message);
    console.log('\n💡 Troubleshooting Tips:');
    console.log('1. Make sure MySQL is running in XAMPP Control Panel');
    console.log('2. Check if database "portfolio_db" exists in phpMyAdmin');
    console.log('3. Verify MySQL username and password are correct');
    console.log('4. Try connecting manually: mysql -u root -p');
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };