const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all doctors
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT d.*, h.name AS hospital_name FROM doctors d
       JOIN hospitals h ON d.hospital_id = h.id ORDER BY d.id`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add doctor — must be before /:doctorId routes
router.post('/', async (req, res) => {
  const { hospital_id, name, specialization } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO doctors (hospital_id, name, specialization) VALUES ($1,$2,$3) RETURNING *',
      [hospital_id, name, specialization]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get doctors by hospital
router.get('/hospital/:hospitalId', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM doctors WHERE hospital_id=$1 ORDER BY id',
      [req.params.hospitalId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get time slots by doctor
router.get('/:doctorId/slots', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM time_slots WHERE doctor_id=$1 ORDER BY id',
      [req.params.doctorId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add time slot
router.post('/:doctorId/slots', async (req, res) => {
  const { time } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO time_slots (doctor_id, time) VALUES ($1,$2) RETURNING *',
      [req.params.doctorId, time]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
