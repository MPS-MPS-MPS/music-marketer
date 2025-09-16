// src/models/socialAccountModel.js
const { getDb } = require('../config/db');

async function upsertSocialAccount({
  userId,
  provider,
  providerUserId = null,
  accessToken = null,
  refreshToken = null,
  tokenExpiresAt = null,
  scopes = null
}) {
  const db = await getDb();

  // check existing
  const existing = await db.get(
    `SELECT id FROM social_accounts WHERE user_id = ? AND provider = ?`,
    [userId, provider]
  );

  if (existing) {
    await db.run(
      `UPDATE social_accounts SET provider_user_id = ?, access_token = ?, refresh_token = ?, token_expires_at = ?, scopes = ? WHERE id = ?`,
      [providerUserId, accessToken, refreshToken, tokenExpiresAt, scopes, existing.id]
    );
    return { id: existing.id, user_id: userId, provider };
  } else {
    const res = await db.run(
      `INSERT INTO social_accounts (user_id, provider, provider_user_id, access_token, refresh_token, token_expires_at, scopes) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, provider, providerUserId, accessToken, refreshToken, tokenExpiresAt, scopes]
    );
    return { id: res.lastID, user_id: userId, provider };
  }
}

async function getSocialAccountsForUser(userId) {
  const db = await getDb();
  return db.all(`SELECT * FROM social_accounts WHERE user_id = ?`, [userId]);
}

module.exports = { upsertSocialAccount, getSocialAccountsForUser };
