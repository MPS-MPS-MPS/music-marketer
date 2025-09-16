const { getDb } = require('../config/db');

async function createUser(email, passwordHash, displayName = null) {
  const db = await getDb();
  const res = await db.run(
    `INSERT INTO users (email, password_hash, display_name) VALUES (?, ?, ?)`,
    [email, passwordHash, displayName]
  );
  return { id: res.lastID, email, displayName };
}

async function getUserByEmail(email) {
  const db = await getDb();
  return db.get(`SELECT id, email, password_hash, display_name, created_at FROM users WHERE email = ?`, [email]);
}

async function getUserById(id) {
  const db = await getDb();
  return db.get(`SELECT id, email, display_name, created_at FROM users WHERE id = ?`, [id]);
}

module.exports = { createUser, getUserByEmail, getUserById };
