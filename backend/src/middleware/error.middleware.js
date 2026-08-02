const logger = require('../utils/logger');
const { fail } = require('../utils/response');

function errorMiddleware(err, req, res, next) {
  logger.error(err.message, { stack: err.stack, path: req.path });

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return fail(res, err.errors?.[0]?.message || 'Validation error', 422);
  }

  const status = err.status || 500;
  const message = status === 500 ? 'Internal server error' : err.message;
  return fail(res, message, status);
}

function notFoundMiddleware(req, res) {
  return fail(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
}

module.exports = { errorMiddleware, notFoundMiddleware };
