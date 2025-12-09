const express = require('express');
const pool = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Получить случайную цитату дня
router.get('/daily', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM quotes ORDER BY RANDOM() LIMIT 1'
        );
        if (result.rows.length === 0) {
            return res.json({ text: 'Ты сильнее, чем думаешь!', author: 'Система' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Получить все цитаты по категории
router.get('/category/:category', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM quotes WHERE category = $1 ORDER BY RANDOM() LIMIT 10',
            [req.params.category]
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Получить случайную цитату
router.get('/random', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM quotes ORDER BY RANDOM() LIMIT 1'
        );
        res.json(result.rows[0] || { text: 'Ты можешь!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;