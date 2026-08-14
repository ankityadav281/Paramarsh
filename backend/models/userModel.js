const { pool } = require('../config/db');

class UserModel {
  // Find a user by email
  static async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT id, name, email, password, role, specialization, license_number, phone, avatar_url, created_at FROM users WHERE email = ? LIMIT 1',
      [email.toLowerCase().trim()]
    );
    return rows[0] || null;
  }

  // Find a user by ID
  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, email, role, specialization, license_number, phone, avatar_url, created_at FROM users WHERE id = ? LIMIT 1',
      [id]
    );
    return rows[0] || null;
  }

  // Create a new user (Patient or Doctor)
  static async create({ name, email, hashedPassword, role = 'patient', specialization = null, licenseNumber = null }) {
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, role, specialization, license_number) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        email.toLowerCase().trim(),
        hashedPassword,
        role,
        role === 'doctor' ? specialization : null,
        role === 'doctor' ? licenseNumber : null
      ]
    );

    const insertedId = result.insertId;

    // If registering as a doctor, also create an initial doctor_profiles row
    if (role === 'doctor') {
      try {
        await pool.query(
          'INSERT INTO doctor_profiles (user_id) VALUES (?)',
          [insertedId]
        );
      } catch (profileErr) {
        console.warn('Doctor profile entry warning:', profileErr.message);
      }
    }

    return insertedId;
  }

  // Get all doctors with their specializations
  static async getAllDoctors() {
    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.specialization, u.license_number, dp.experience_years, dp.consultation_fee, dp.availability_status
       FROM users u
       LEFT JOIN doctor_profiles dp ON u.id = dp.user_id
       WHERE u.role = 'doctor'
       ORDER BY u.created_at DESC`
    );
    return rows;
  }
}

module.exports = UserModel;
