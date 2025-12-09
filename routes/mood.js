const express = require('express');
const pool = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM mood_entries WHERE user_id = $1 ORDER BY date DESC LIMIT 30',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:date', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM mood_entries WHERE user_id = $1 AND date = $2',
      [req.user.id, req.params.date]
    );
    res.json(result.rows || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  const { date, trust, energy, joy, calm, notes } = req.body;

  if (!date) {
    return res.status(400).json({ error: 'Date is required' });
  }

  try {
    const existing = await pool.query(
      'SELECT id FROM mood_entries WHERE user_id = $1 AND date = $2',
      [req.user.id, date]
    );

    let result;
    if (existing.rows.length > 0) {
      result = await pool.query(
        `UPDATE mood_entries 
         SET trust = $1, energy = $2, joy = $3, calm = $4, notes = $5, updated_at = CURRENT_TIMESTAMP
         WHERE user_id = $6 AND date = $7
         RETURNING *`,
        [trust || null, energy || null, joy || null, calm || null, notes || null, req.user.id, date]
      );
    } else {
      result = await pool.query(
        `INSERT INTO mood_entries (user_id, date, trust, energy, joy, calm, notes)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [req.user.id, date, trust || null, energy || null, joy || null, calm || null, notes || null]
      );
    }

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:date', authMiddleware, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM mood_entries WHERE user_id = $1 AND date = $2',
      [req.user.id, req.params.date]
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
