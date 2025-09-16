// src/controllers/socialController.js
const { upsertSocialAccount, getSocialAccountsForUser } = require('../models/socialAccountModel');

async function connectSocial(req, res) {
  try {
    const userId = req.user.id;
    const { provider, provider_user_id, access_token, refresh_token, token_expires_at, scopes } = req.body;

    if (!provider || !access_token) return res.status(400).json({ error: 'provider and access_token are required' });

    const row = await upsertSocialAccount({
      userId,
      provider,
      providerUserId: provider_user_id,
      accessToken: access_token,
      refreshToken: refresh_token,
      tokenExpiresAt: token_expires_at,
      scopes: scopes ? JSON.stringify(scopes) : null
    });

    return res.json({ ok: true, account: row });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
}

async function listAccounts(req, res) {
  try {
    const userId = req.user.id;
    const accounts = await getSocialAccountsForUser(userId);
    return res.json({ accounts });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
}

module.exports = { connectSocial, listAccounts };
