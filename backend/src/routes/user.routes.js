const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.get('/me', authMiddleware, userController.getProfile);
router.patch('/me', authMiddleware, userController.updateProfile);
router.get('/me/history', authMiddleware, userController.getHistory);
router.get('/me/notifications', authMiddleware, userController.getNotifications);
router.put('/me/notifications/:notificationId/read', authMiddleware, userController.markNotificationRead);

module.exports = router;
