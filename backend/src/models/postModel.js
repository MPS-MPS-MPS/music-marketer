// src/models/postModel.js
const { getDb } = require('../config/db');

async function createPost({
  userId,
  platforms = [],   // array
  content = "",
  media = [],       // array
  scheduledAt = null,
  status = 'draft'
}) {
  const db = await getDb();
  const res = await db.run(
    `INSERT INTO posts (user_id, platforms, content, media, scheduled_at, status) VALUES (?, ?, ?, ?, ?, ?)`,
    [userId, JSON.stringify(platforms), content, JSON.stringify(media), scheduledAt, status]
  );
  return {
    id: res.lastID,
    user_id: userId,
    platforms,
    content,
    media,
    scheduled_at: scheduledAt,
    status
  };
}

async function listPostsByUser(userId) {
  const db = await getDb();
  const rows = await db.all(`SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC`, [userId]);
  // parse JSON fields
  return rows.map(r => ({
    id: r.id,
    user_id: r.user_id,
    platforms: r.platforms ? JSON.parse(r.platforms) : [],
    content: r.content,
    media: r.media ? JSON.parse(r.media) : [],
    scheduled_at: r.scheduled_at,
    status: r.status,
    created_at: r.created_at,
    updated_at: r.updated_at
  }));
}

module.exports = { createPost, listPostsByUser };
