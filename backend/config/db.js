const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'paramarsh_db',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create the connection pool
const pool = mysql.createPool(dbConfig);

// Automatic DB and Table Initialization function
async function initDatabase() {
  let initialConnection;
  try {
    // 1. Connect without database selected to ensure database exists
    initialConnection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password,
      port: dbConfig.port
    });

    await initialConnection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ MySQL Database '${dbConfig.database}' is ready.`);
    await initialConnection.end();

    // 2. Connect via pool and ensure tables exist
    const connection = await pool.getConnection();

    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('patient', 'doctor', 'admin') NOT NULL DEFAULT 'patient',
        specialization VARCHAR(255) NULL,
        license_number VARCHAR(255) NULL,
        phone VARCHAR(20) NULL,
        avatar_url VARCHAR(500) NULL,
        is_verified BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_role (role)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS doctor_profiles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        experience_years INT DEFAULT 0,
        consultation_fee DECIMAL(10, 2) DEFAULT 0.00,
        hospital_affiliation VARCHAR(255) NULL,
        bio TEXT NULL,
        availability_status ENUM('available', 'busy', 'offline') DEFAULT 'available',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    connection.release();
    console.log('✅ MySQL Tables (users, doctor_profiles) initialized successfully.');
  } catch (error) {
    console.error('⚠️ MySQL Connection Warning:', error.message);
    console.log('💡 Tip: Make sure your MySQL server (XAMPP / MySQL Service) is running on localhost:3306.');
  }
}

module.exports = {
  pool,
  initDatabase
};
