const mysql = require('mysql2/promise');
require('dotenv').config();

function isDatabaseConfigured() {
  if (process.env.VERCEL) {
    return Boolean(process.env.DB_HOST);
  }
  return true;
}

const sslConfig = process.env.DB_SSL === 'true'
  ? { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false' }
  : undefined;

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'paramarsh_db',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  connectTimeout: 5000,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ...(sslConfig ? { ssl: sslConfig } : {})
};

// Create the connection pool
const pool = mysql.createPool(dbConfig);

let initPromise = null;

// Automatic DB and Table Initialization function
async function initDatabase() {
  if (!isDatabaseConfigured()) {
    return false;
  }

  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    let initialConnection;
    try {
      // 1. Connect without database selected to ensure database exists
      try {
        initialConnection = await mysql.createConnection({
          host: dbConfig.host,
          user: dbConfig.user,
          password: dbConfig.password,
          port: dbConfig.port,
          connectTimeout: 5000,
          ...(sslConfig ? { ssl: sslConfig } : {})
        });

        await initialConnection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
        console.log(`✅ MySQL Database '${dbConfig.database}' is ready.`);
      } catch (createDbError) {
        console.warn('⚠️ Skipping CREATE DATABASE check:', createDbError.message);
      } finally {
        if (initialConnection) {
          await initialConnection.end().catch(() => {});
        }
      }

      // 2. Connect via pool and ensure tables exist
      const connection = await pool.getConnection();
      try {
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
      } finally {
        connection.release();
      }

      console.log('✅ MySQL Tables (users, doctor_profiles) initialized successfully.');
      return true;
    } catch (error) {
      initPromise = null;
      console.error('⚠️ MySQL Connection Warning:', error.message);
      console.log('💡 Tip: Configure DB_HOST/DB_USER/DB_PASSWORD/DB_NAME or make sure MySQL is running.');
      return false;
    }
  })();

  return initPromise;
}

module.exports = {
  pool,
  initDatabase,
  isDatabaseConfigured
};
