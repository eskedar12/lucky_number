const crypto = require('crypto');
const env = require('../config/env');

/**
 * Verifies the signature of Telegram WebApp initData against the bot token,
 * per the Telegram Mini App auth spec and FR-AUTH-01 / FR-AUTH-04.
 *
 * @param {string} initData - the raw initData query string from the client
 * @returns {{ valid: boolean, data: URLSearchParams|null, user: object|null }}
 */
function verifyTelegramInitData(initData) {
  if (!initData || typeof initData !== 'string') {
    return { valid: false, data: null, user: null };
  }

  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return { valid: false, data: null, user: null };

  params.delete('hash');

  // Build the data-check-string: all fields sorted alphabetically, "key=value" joined by \n
  const dataCheckArr = [];
  for (const [key, value] of [...params.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    dataCheckArr.push(`${key}=${value}`);
  }
  const dataCheckString = dataCheckArr.join('\n');

  // secret_key = HMAC_SHA256(bot_token, "WebAppData")
  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(env.telegramBotToken)
    .digest();

  const computedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  const valid = crypto.timingSafeEqual(Buffer.from(computedHash), Buffer.from(hash));

  // Reject stale auth (older than 24h) to limit replay window
  const authDate = Number(params.get('auth_date'));
  const isFresh = authDate && (Date.now() / 1000 - authDate) < 86400;

  let user = null;
  try {
    user = JSON.parse(params.get('user') || 'null');
  } catch {
    user = null;
  }

  return { valid: valid && isFresh, data: params, user };
}

module.exports = { verifyTelegramInitData };
