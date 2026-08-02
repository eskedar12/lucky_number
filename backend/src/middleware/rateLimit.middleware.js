const rateLimit = require('express-rate-limit');

// FR/Security Section 14: rate limiting on auth and wallet endpoints.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { message: 'Too many attempts, try again later.' } },
});

const walletLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.user?.id || req.ip,
  message: { success: false, error: { message: 'Too many wallet requests, slow down.' } },
});

module.exports = { authLimiter, walletLimiter };
