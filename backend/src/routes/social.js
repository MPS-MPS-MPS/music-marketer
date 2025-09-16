// src/routes/social.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { connectSocial, listAccounts } = require('../controllers/socialController');

router.post('/connect-social', auth, connectSocial);
router.get('/list-social-accounts', auth, listAccounts);

module.exports = router;
