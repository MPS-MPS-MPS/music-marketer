// src/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const initDb = require('./db_init');

const authRoutes = require('./routes/auth');
const socialRoutes = require('./routes/social');
const postsRoutes = require('./routes/posts');

const app = express();
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? false : true, // Allow all in dev
  credentials: true
}));
app.use(express.json());

app.use('/', authRoutes);
app.use('/', socialRoutes);
app.use('/', postsRoutes);

const PORT = process.env.PORT || 4000;

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

(async () => {
  try {
    await initDb();
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start app', err);
    process.exit(1);
  }
})();
