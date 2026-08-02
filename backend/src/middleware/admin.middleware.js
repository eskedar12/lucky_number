const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { AdminUser } = require('../models');
const { fail } = require('../utils/response');

function adminMiddleware(requiredRole = null) {
  return async (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) return fail(res, 'Authentication required', 401);

    try {
      const payload = jwt.verify(token, env.jwt.secret);
      if (payload.type !== 'admin') return fail(res, 'Invalid session type', 401);

      const admin = await AdminUser.findByPk(payload.sub);
      if (!admin) return fail(res, 'Admin not found', 401);
      if (admin.status === 'DISABLED') return fail(res, 'Account disabled', 403);

      // Permission matrix (Section 4.3): Support Agents cannot perform
      // Administrator-only actions such as game configuration or fee changes.
      if (requiredRole && admin.role !== requiredRole && admin.role !== 'ADMINISTRATOR') {
        return fail(res, 'Insufficient permissions', 403);
      }

      req.admin = admin;
      next();
    } catch (err) {
      return fail(res, 'Invalid or expired session', 401);
    }
  };
}

module.exports = adminMiddleware;
