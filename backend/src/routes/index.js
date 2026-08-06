const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth.routes'));
router.use('/games', require('./game.routes'));
router.use('/wallet', require('./wallet.routes'));
router.use('/users', require('./user.routes'));
router.use('/notifications', require('./notification.routes'));
router.use('/announcements', require('./announcement.routes'));
router.use('/admin', require('./admin.routes'));

module.exports = router;
