const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const env = require('../config/env');
const { User, Wallet } = require('../models');
const { verifyTelegramInitData } = require('../utils/telegramVerify');

function issueToken(user) {
  return jwt.sign({ sub: user.id, type: 'player' }, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  });
}

function issueAdminToken(admin) {
  return jwt.sign({ sub: admin.id, type: 'admin', role: admin.role }, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  });
}

/**
 * FR-AUTH-01 / FR-AUTH-02 / FR-AUTH-03: verify Telegram initData, create the
 * user + wallet on first login, and issue a session token.
 */
async function loginWithTelegram(initData) {
  const { valid, user: tgUser } = verifyTelegramInitData(initData);

  if (!valid || !tgUser?.id) {
    const err = new Error('Invalid or expired Telegram authentication data');
    err.status = 401;
    throw err;
  }

  let user = await User.findOne({ where: { telegram_id: tgUser.id } });

  if (!user) {
    user = await User.create({
      telegram_id: tgUser.id,
      username: tgUser.username || null,
      first_name: tgUser.first_name || 'Player',
      photo_url: tgUser.photo_url || null,
      language: tgUser.language_code || 'en',
      referral_code: crypto.randomBytes(4).toString('hex'),
    });
    await Wallet.create({ user_id: user.id, balance: 0 });
  }

  if (user.status === 'SUSPENDED') {
    const err = new Error('This account has been suspended');
    err.status = 403;
    throw err;
  }

  const token = issueToken(user);
  return { token, user };
}

async function refreshSession(user) {
  return issueToken(user);
}

/**
 * DEV ONLY. Telegram initData can't be produced outside the actual Telegram
 * client, so local browser testing has no way to authenticate. This creates
 * (or reuses) one fixed test user and issues a normal session token for it.
 * The route calling this must refuse to run when NODE_ENV === 'production'.
 */
async function devLogin() {
  const DEV_TELEGRAM_ID = 999999999;
  let user = await User.findOne({ where: { telegram_id: DEV_TELEGRAM_ID } });

  if (!user) {
    user = await User.create({
      telegram_id: DEV_TELEGRAM_ID,
      username: 'dev_tester',
      first_name: 'Dev Tester',
      language: 'en',
      referral_code: crypto.randomBytes(4).toString('hex'),
    });
    await Wallet.create({ user_id: user.id, balance: 1000 }); // starter balance for local testing
  }

  const token = issueToken(user);
  return { token, user };
}

module.exports = { loginWithTelegram, refreshSession, issueToken, issueAdminToken, devLogin };
