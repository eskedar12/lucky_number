const { Game } = require('../models');
const gameService = require('./game.service');
const shuffleService = require('./shuffle.service');
const logger = require('../utils/logger');
const {
  emitCountdownUpdated,
  emitShuffleStarted,
  emitWinnerSelected,
  emitPrizeDistributed,
} = require('../socket/game.socket');

const SHUFFLE_DURATION_MS = 7000; // matches the "DRAW IN 00:07" reference screen
const TICK_MS = 1000;

const shufflingSince = new Map(); // gameId -> timestamp, tracks when SHUFFLING began

async function tick() {
  try {
    const running = await Game.findAll({ where: { status: 'RUNNING' } });

    for (const game of running) {
      const secondsLeft = Math.max(0, Math.floor((new Date(game.end_time) - Date.now()) / 1000));
      emitCountdownUpdated(game.id, secondsLeft);

      if (secondsLeft <= 0) {
        // FR-GAME-05: reject any in-flight selections by flipping status first
        await gameService.lockSelections(game.id);
        shufflingSince.set(game.id, Date.now());
        emitShuffleStarted(game.id);
      }
    }

    const shuffling = await Game.findAll({ where: { status: 'SHUFFLING' } });

    for (const game of shuffling) {
      const startedAt = shufflingSince.get(game.id) || Date.now();
      const elapsed = Date.now() - startedAt;
      const secondsLeft = Math.max(0, Math.ceil((SHUFFLE_DURATION_MS - elapsed) / 1000));
      emitCountdownUpdated(game.id, secondsLeft);

      if (elapsed >= SHUFFLE_DURATION_MS) {
        const { winnerNumber, winners, perWinnerShare } = await shuffleService.executeDraw(game.id);
        shufflingSince.delete(game.id);

        emitWinnerSelected(game.id, {
          winnerNumber,
          serverSeedRevealed: game.server_seed,
        });
        emitPrizeDistributed(game.id, {
          winnerCount: winners.length,
          perWinnerShare,
        });

        logger.info('draw completed', { gameId: game.id, winnerNumber, winners: winners.length });
      }
    }
  } catch (err) {
    logger.error('game engine tick failed', { error: err.message });
  }
}

function startGameEngine() {
  setInterval(tick, TICK_MS);
  logger.info('game engine scheduler started', { tickMs: TICK_MS });
}

module.exports = { startGameEngine };
