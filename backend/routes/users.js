const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, phone, dob, gender, blood_group, address FROM users WHERE id=$1',
      [req.params.id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ message: 'User not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update user profile
router.put('/:id', async (req, res) => {
  const { name, email, phone, dob, gender, blood_group, address } = req.body;
  try {
    const result = await pool.query(
      `UPDATE users SET name=$1, email=$2, phone=$3, dob=$4, gender=$5, blood_group=$6, address=$7
       WHERE id=$8 RETURNING id, name, email, phone, dob, gender, blood_group, address`,
      [name, email, phone, dob, gender, blood_group, address, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all users (admin)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, phone, created_at FROM users ORDER BY id'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
