const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all appointments for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.*, h.name AS hospital, d.name AS doctor, d.specialization, t.time
       FROM appointments a
       JOIN hospitals h ON a.hospital_id = h.id
       JOIN doctors d ON a.doctor_id = d.id
       JOIN time_slots t ON a.time_slot_id = t.id
       WHERE a.user_id = $1
       ORDER BY a.booked_at DESC`,
      [req.params.userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all appointments (admin/hospital)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.*, u.name AS patient, h.name AS hospital, d.name AS doctor, d.specialization, t.time
       FROM appointments a
       JOIN users u ON a.user_id = u.id
       JOIN hospitals h ON a.hospital_id = h.id
       JOIN doctors d ON a.doctor_id = d.id
       JOIN time_slots t ON a.time_slot_id = t.id
       ORDER BY a.booked_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Book appointment
router.post('/', async (req, res) => {
  const { user_id, hospital_id, doctor_id, time_slot_id, disease } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO appointments (user_id, hospital_id, doctor_id, time_slot_id, disease)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [user_id, hospital_id, doctor_id, time_slot_id, disease]
    );
    // Mark slot as unavailable
    await pool.query('UPDATE time_slots SET available=false WHERE id=$1', [time_slot_id]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update appointment status
router.put('/:id/status', async (req, res) => {
  const { status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE appointments SET status=$1 WHERE id=$2 RETURNING *',
      [status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
