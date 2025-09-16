// src/routes/posts.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createPostHandler, listPostsHandler } = require('../controllers/postController');

router.post('/create-post', auth, createPostHandler);
router.get('/list-posts', auth, listPostsHandler);

module.exports = router;
