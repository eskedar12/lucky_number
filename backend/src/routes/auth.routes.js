const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');
const { authLimiter } = require('../middleware/rateLimit.middleware');

router.post('/telegram', authLimiter, authController.telegramLogin);
router.post('/refresh', authMiddleware, authController.refresh);
router.post('/dev-login', authLimiter, authController.devLogin); // dev-only, blocked in production

module.exports = router;
