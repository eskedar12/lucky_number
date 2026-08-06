const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { User } = require('../models');
const { fail } = require('../utils/response');

async function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) return fail(res, 'Authentication required', 401);

  try {
    const payload = jwt.verify(token, env.jwt.secret);
    // Development fallback: accept tokens that embed a user object when DB is
    // unreachable. These tokens are only accepted in non-production to avoid
    // weakening security.
    if (payload && payload.type === 'dev' && env.nodeEnv !== 'production' && payload.user) {
      const devUser = payload.user;
      if (devUser.status === 'SUSPENDED') return fail(res, 'Account suspended', 403);
      req.user = devUser;
      return next();
    }

    const user = await User.findByPk(payload.sub);

    if (!user) return fail(res, 'User not found', 401);
    if (user.status === 'SUSPENDED') return fail(res, 'Account suspended', 403);

    req.user = user;
    next();
  } catch (err) {
    return fail(res, 'Invalid or expired session', 401);
  }
}

module.exports = authMiddleware;
