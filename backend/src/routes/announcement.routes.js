const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcement.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.get('/', authMiddleware, announcementController.listActiveAnnouncements);

module.exports = router;
