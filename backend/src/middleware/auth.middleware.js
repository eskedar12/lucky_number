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
