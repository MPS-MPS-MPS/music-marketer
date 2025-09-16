// src/controllers/postController.js
const { createPost, listPostsByUser } = require('../models/postModel');

async function createPostHandler(req, res) {
  try {
    const userId = req.user.id;
    const { content, platforms = [], media = [], scheduled_at } = req.body;

    if (!Array.isArray(platforms) || platforms.length === 0) {
      return res.status(400).json({ error: 'platforms must be a non-empty array (e.g. ["twitter","instagram"])' });
    }

    // status is 'scheduled' if scheduled_at provided, otherwise 'draft'
    const status = scheduled_at ? 'scheduled' : 'draft';

    const post = await createPost({
      userId,
      platforms,
      content: content || '',
      media: media || [],
      scheduledAt: scheduled_at || null,
      status
    });

    return res.status(201).json({ post });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
}

async function listPostsHandler(req, res) {
  try {
    const userId = req.user.id;
    const posts = await listPostsByUser(userId);
    return res.json({ posts });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
}

module.exports = { createPostHandler, listPostsHandler };
