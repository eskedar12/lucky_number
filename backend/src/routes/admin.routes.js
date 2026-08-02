const express = require('express');
const router = express.Router();

const adminAuthController = require('../controllers/admin/adminAuth.controller');
const adminGameController = require('../controllers/admin/adminGame.controller');
const adminUserController = require('../controllers/admin/adminUser.controller');
const adminDashboardController = require('../controllers/admin/adminDashboard.controller');
const adminReportController = require('../controllers/admin/adminReport.controller');

const adminMiddleware = require('../middleware/admin.middleware');
const { authLimiter } = require('../middleware/rateLimit.middleware');

// Public (staff login)
router.post('/login', authLimiter, adminAuthController.login);

// Dashboard
router.get('/dashboard', adminMiddleware(), adminDashboardController.getDashboard);

// Games — Administrator only (Section 4.3 permission matrix)
router.post('/games', adminMiddleware('ADMINISTRATOR'), adminGameController.createGame);
router.put('/games/:id', adminMiddleware('ADMINISTRATOR'), adminGameController.updateGame);
router.post('/games/:id/cancel', adminMiddleware('ADMINISTRATOR'), adminGameController.cancelGame);

// Users
router.get('/users', adminMiddleware(), adminUserController.listUsers);
router.put('/users/:id/status', adminMiddleware('ADMINISTRATOR'), adminUserController.updateUserStatus);

// Reports
router.get('/reports/transactions', adminMiddleware(), adminReportController.exportTransactions);

module.exports = router;
