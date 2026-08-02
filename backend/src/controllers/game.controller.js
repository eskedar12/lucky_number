const { GameSelection } = require('../models');
const gameService = require('../services/game.service');
const { selectCardSchema } = require('../validators/game.validator');
const { ok, fail } = require('../utils/response');
const { emitCardSelected, emitPlayerJoined, emitGameCreated } = require('../socket/game.socket');
const env = require('../config/env');

async function listGames(req, res, next) {
  try {
    const games = await gameService.listActiveGames();
    return ok(res, games);
  } catch (err) {
    next(err);
  }
}

async function getGame(req, res, next) {
  try {
    const game = await gameService.getGameDetail(req.params.id, req.user?.id);
    return ok(res, game);
  } catch (err) {
    next(err);
  }
}

async function selectCard(req, res, next) {
  try {
    const parsed = selectCardSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, parsed.error.errors[0].message, 422);

    const result = await gameService.selectCard(req.params.id, req.user.id, parsed.data.number);

    emitCardSelected(req.params.id, {
      cardId: result.cardId,
      number: parsed.data.number,
      remainingCards: result.remainingCards,
      remainingForNumber: result.remainingForNumber,
    });

    const playerCount = await GameSelection.count({
      where: { game_id: req.params.id },
      distinct: true,
      col: 'user_id',
    });
    emitPlayerJoined(req.params.id, playerCount);

    return ok(res, { number: parsed.data.number, remainingCards: result.remainingCards });
  } catch (err) {
    next(err);
  }
}

async function getResult(req, res, next) {
  try {
    const result = await gameService.getResult(req.params.id, req.user?.id);
    return ok(res, result);
  } catch (err) {
    next(err);
  }
}

/**
 * DEV ONLY. Creates a small, fast test room (numbers 1-60, 10 cards each,
 * 600 total, 10 ETB entry, 60s countdown) so the full lifecycle — select,
 * countdown, shuffle, draw, payout — can be exercised without a finished
 * admin panel. Hard-blocked outside development.
 */
async function devQuickCreate(req, res, next) {
  try {
    if (env.nodeEnv === 'production') {
      return fail(res, 'Not available', 404);
    }

    const game = await gameService.createGame({
      name: 'Quick Test Room',
      numberRangeMin: 1,
      numberRangeMax: 60,
      cardsPerNumber: 10,
      entryFee: 10,
      systemFeePercent: 10,
      countdownSeconds: 60,
      minParticipation: 1,
    });

    emitGameCreated(game);
    return ok(res, { id: game.id }, 201);
  } catch (err) {
    next(err);
  }
}

module.exports = { listGames, getGame, selectCard, getResult, devQuickCreate };