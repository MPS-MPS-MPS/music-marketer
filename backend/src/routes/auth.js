// src/routes/auth.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Register (convenience - you can delete this later)
router.post('/register', register);

// Login
router.post('/login', login);

module.exports = router;
