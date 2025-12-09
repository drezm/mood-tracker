// server.js - Express сервер + Frontend хостинг

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const moodRoutes = require('./routes/mood');
const journalRoutes = require('./routes/journal');
const quotesRoutes = require('./routes/quotes');
const profileRoutes = require('./routes/profile');
const consultationRoutes = require('./routes/consultation');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Хостим статические файлы (frontend)
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/quotes', quotesRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/consultation', consultationRoutes);


// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Frontend - всё остальное идет на index.html (для React Router-like поведения)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Frontend: http://localhost:${PORT}`);
  console.log(`🔌 API: http://localhost:${PORT}/api`);
});