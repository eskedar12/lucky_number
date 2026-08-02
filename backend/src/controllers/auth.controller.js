const authService = require('../services/auth.service');
const { telegramAuthSchema } = require('../validators/auth.validator');
const { ok, fail } = require('../utils/response');

async function telegramLogin(req, res, next) {
  try {
    const parsed = telegramAuthSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, parsed.error.errors[0].message, 422);

    const { token, user } = await authService.loginWithTelegram(parsed.data.initData);

    return ok(res, {
      token,
      user: {
        id: user.id,
        firstName: user.first_name,
        username: user.username,
        photoUrl: user.photo_url,
        language: user.language,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function refresh(req, res, next) {
  try {
    const token = await authService.refreshSession(req.user);
    return ok(res, { token });
  } catch (err) {
    next(err);
  }
}

const env = require('../config/env');

async function devLogin(req, res, next) {
  try {
    if (env.nodeEnv === 'production') {
      return fail(res, 'Not available', 404);
    }
    const { token, user } = await authService.devLogin();
    return ok(res, {
      token,
      user: {
        id: user.id,
        firstName: user.first_name,
        username: user.username,
        photoUrl: user.photo_url,
        language: user.language,
      },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { telegramLogin, refresh, devLogin };
