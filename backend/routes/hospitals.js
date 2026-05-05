const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all hospitals with their diseases
router.get('/', async (req, res) => {
  try {
    const hospitals = await pool.query('SELECT * FROM hospitals ORDER BY id');
    const diseases = await pool.query('SELECT * FROM hospital_diseases');

    const result = hospitals.rows.map(h => ({
      ...h,
      diseases: diseases.rows.filter(d => d.hospital_id === h.id).map(d => d.disease),
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get hospitals by disease
router.get('/disease/:disease', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT h.* FROM hospitals h
       JOIN hospital_diseases hd ON h.id = hd.hospital_id
       WHERE hd.disease = $1`,
      [req.params.disease]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single hospital
router.get('/:id', async (req, res) => {
  try {
    const hospital = await pool.query('SELECT * FROM hospitals WHERE id=$1', [req.params.id]);
    const diseases = await pool.query('SELECT disease FROM hospital_diseases WHERE hospital_id=$1', [req.params.id]);
    res.json({ ...hospital.rows[0], diseases: diseases.rows.map(d => d.disease) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add hospital
router.post('/', async (req, res) => {
  const { name, location, email, phone, type, beds } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO hospitals (name, location, email, phone, type, beds) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [name, location, email, phone, type, beds]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update hospital
router.put('/:id', async (req, res) => {
  const { name, location, email, phone, type, beds, address } = req.body;
  try {
    const result = await pool.query(
      'UPDATE hospitals SET name=$1, location=$2, email=$3, phone=$4, type=$5, beds=$6 WHERE id=$7 RETURNING *',
      [name, location, email, phone, type, beds, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
