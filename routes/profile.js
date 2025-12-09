const express = require('express');
const pool = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Получить профиль пользователя
router.get('/me', authMiddleware, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, username, email, profile_photo_url, bio, created_at FROM users WHERE id = $1',
            [req.user.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Обновить профиль
router.put('/me', authMiddleware, async (req, res) => {
    const { bio, profile_photo_url } = req.body;
    try {
        const result = await pool.query(
            `UPDATE users 
             SET bio = $1, profile_photo_url = $2, updated_at = CURRENT_TIMESTAMP
             WHERE id = $3
             RETURNING id, username, email, profile_photo_url, bio`,
            [bio || null, profile_photo_url || null, req.user.id]
        );
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;