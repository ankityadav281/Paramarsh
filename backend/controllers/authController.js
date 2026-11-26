const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
const { isDatabaseConfigured } = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'paramarsh_super_secret_jwt_key_2026';

// Fallback in-memory store in case MySQL is unreachable
const fallbackMemoryUsers = [];

function registerInMemory({ name, email, hashedPassword, role, specialization, licenseNumber }) {
  const existing = fallbackMemoryUsers.find((u) => u.email === email);
  if (existing) {
    return { duplicate: true };
  }

  const memUser = {
    id: fallbackMemoryUsers.length + 1,
    name: name.trim(),
    email,
    password: hashedPassword,
    role,
    specialization: role === 'doctor' ? specialization : null,
    licenseNumber: role === 'doctor' ? licenseNumber : null
  };
  fallbackMemoryUsers.push(memUser);

  return {
    duplicate: false,
    user: {
      id: memUser.id,
      name: memUser.name,
      email: memUser.email,
      role: memUser.role,
      specialization: memUser.specialization,
      licenseNumber: memUser.licenseNumber
    }
  };
}

// ==========================================
// REGISTER CONTROLLER
// ==========================================
exports.register = async (req, res) => {
  try {
    const { name, email, password, role = 'patient', specialization, licenseNumber } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const hashedPassword = await bcrypt.hash(password, 10);

    let newUserId;
    let registeredUser;
    let usedMemoryFallback = !isDatabaseConfigured();

    if (!usedMemoryFallback) {
      try {
        // 1. Check if user already exists in MySQL
        const existingUser = await UserModel.findByEmail(normalizedEmail);
        if (existingUser) {
          return res.status(400).json({
            success: false,
            message: 'An account with this email already exists'
          });
        }

        // 2. Insert into MySQL
        newUserId = await UserModel.create({
          name,
          email: normalizedEmail,
          hashedPassword,
          role,
          specialization,
          licenseNumber
        });

        registeredUser = {
          id: newUserId,
          name: name.trim(),
          email: normalizedEmail,
          role,
          specialization: role === 'doctor' ? specialization : null,
          licenseNumber: role === 'doctor' ? licenseNumber : null
        };
      } catch (dbError) {
        console.warn('MySQL operation failed, utilizing fallback store:', dbError.message);
        usedMemoryFallback = true;
      }
    }

    if (usedMemoryFallback) {
      const result = registerInMemory({
        name,
        email: normalizedEmail,
        hashedPassword,
        role,
        specialization,
        licenseNumber
      });
      if (result.duplicate) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email already exists'
        });
      }
      registeredUser = result.user;
      newUserId = registeredUser.id;
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: newUserId, email: normalizedEmail, role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      success: true,
      message: usedMemoryFallback
        ? 'Account registered successfully!'
        : 'Account registered successfully in MySQL database!',
      token,
      user: registeredUser
    });
  } catch (error) {
    console.error('Registration server error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error during registration'
    });
  }
};

// ==========================================
// LOGIN CONTROLLER
// ==========================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    let user = null;

    if (isDatabaseConfigured()) {
      try {
        // Find from MySQL
        user = await UserModel.findByEmail(normalizedEmail);
      } catch (dbError) {
        console.warn('MySQL lookup failed, checking fallback store:', dbError.message);
      }
    }

    // MySQL may be unconfigured or recover after a user registered while it was offline.
    if (!user) {
      user = fallbackMemoryUsers.find((u) => u.email === normalizedEmail);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Compare bcrypt password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialization: user.specialization,
        licenseNumber: user.license_number || user.licenseNumber
      }
    });
  } catch (error) {
    console.error('Login server error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error during login'
    });
  }
};

// ==========================================
// GET DOCTORS LIST (For Consultation Page)
// ==========================================
exports.getDoctors = async (req, res) => {
  try {
    let doctors = [];
    if (isDatabaseConfigured()) {
      try {
        doctors = await UserModel.getAllDoctors();
      } catch (dbError) {
        console.warn('Fetch doctors from MySQL failed, using fallback store:', dbError.message);
        doctors = fallbackMemoryUsers
          .filter((u) => u.role === 'doctor')
          .map(({ password: _pw, ...doc }) => doc);
      }
    } else {
      doctors = fallbackMemoryUsers
        .filter((u) => u.role === 'doctor')
        .map(({ password: _pw, ...doc }) => doc);
    }

    return res.status(200).json({
      success: true,
      doctors
    });
  } catch (error) {
    console.error('Fetch doctors error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not fetch doctors'
    });
  }
};
