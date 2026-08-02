const express = require('express');
const router = express.Router();
const walletController = require('../controllers/wallet.controller');
const authMiddleware = require('../middleware/auth.middleware');
const { walletLimiter } = require('../middleware/rateLimit.middleware');

router.get('/', authMiddleware, walletController.getBalance);
router.get('/transactions', authMiddleware, walletController.getTransactions);
router.post('/deposit', authMiddleware, walletLimiter, walletController.deposit);
router.post('/withdraw', authMiddleware, walletLimiter, walletController.withdraw);

module.exports = router;
