const express = require('express');
const router = express.Router();
const gameController = require('../controllers/game.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.get('/', authMiddleware, gameController.listGames);
router.get('/:id', authMiddleware, gameController.getGame);
router.post('/:id/select', authMiddleware, gameController.selectCard);
router.get('/:id/result', authMiddleware, gameController.getResult);

// DEV ONLY: there's no finished admin panel yet, and only admins can create
// rooms (FR-GAME-01) — this lets you spin up a test room from the mini app
// itself while building. Hard-blocked outside development in the controller.
router.post('/dev/quick-create', authMiddleware, gameController.devQuickCreate);

module.exports = router;
