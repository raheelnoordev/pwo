import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import pool from '../config/db.js';

dotenv.config();

export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both email and password.'
    });
  }

  try {
    const [rows] = await pool.query(
      'SELECT * FROM AdminUsers WHERE Email = ? AND IsActive = 1 LIMIT 1',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const admin = rows[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, admin.PasswordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: admin.AdminUserId,
        email: admin.Email,
        name: admin.FullName,
        role: admin.Role
      },
      process.env.JWT_SECRET || 'super_secret_pwo_development_jwt_key',
      { expiresIn: '12h' }
    );

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      admin: {
        id: admin.AdminUserId,
        email: admin.Email,
        name: admin.FullName,
        role: admin.Role
      }
    });

  } catch (err) {
    console.error('Login controller error:', err);
    return res.status(500).json({
      success: false,
      message: 'An error occurred during authentication.'
    });
  }
}
