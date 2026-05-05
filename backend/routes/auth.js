const express = require('express');
const router = express.Router();
const pool = require('../db');

// User Register
router.post('/register', async (req, res) => {
  const { name, email, phone, password } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO users (name, email, phone, password) VALUES ($1,$2,$3,$4) RETURNING id, name, email',
      [name, email, phone, password]
    );
    res.status(201).json({ success: true, user: result.rows[0] });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// User Login
router.post('/user/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query(
      'SELECT id, name, email FROM users WHERE email=$1 AND password=$2',
      [email, password]
    );
    if (result.rows.length === 0)
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Hospital Login
router.post('/hospital/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query(
      'SELECT id, name, email FROM hospitals WHERE email=$1 AND password=$2',
      [email, password]
    );
    if (result.rows.length === 0)
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    res.json({ success: true, hospital: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Admin Login (hardcoded)
router.post('/admin/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@medifind.com' && password === 'admin123')
    return res.json({ success: true, admin: { name: 'Admin', email } });
  res.status(401).json({ success: false, message: 'Invalid credentials' });
});

// Temporary route to set hospital passwords
router.post('/set-hospital-passwords', async (req, res) => {
  try {
    await pool.query("UPDATE hospitals SET password='hospital123'");
    res.json({ success: true, message: 'Passwords set for all hospitals' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
