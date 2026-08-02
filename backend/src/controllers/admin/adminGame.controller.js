const gameService = require('../../services/game.service');
const { createGameSchema } = require('../../validators/game.validator');
const { ok, fail } = require('../../utils/response');
const { AuditLog, Game } = require('../../models');
const { emitGameCreated } = require('../../socket/game.socket');

async function createGame(req, res, next) {
  try {
    const parsed = createGameSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, parsed.error.errors[0].message, 422);

    const game = await gameService.createGame(parsed.data);

    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'CREATE_GAME',
      target_type: 'Game',
      target_id: game.id,
      metadata: parsed.data,
    });

    emitGameCreated(game);
    return ok(res, game, 201);
  } catch (err) {
    next(err);
  }
}

async function updateGame(req, res, next) {
  try {
    const game = await Game.findByPk(req.params.id);
    if (!game) return fail(res, 'Game not found', 404);
    if (game.status !== 'WAITING') {
      return fail(res, 'Cannot update a room that has already started', 409);
    }

    await game.update(req.body);

    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'UPDATE_GAME',
      target_type: 'Game',
      target_id: game.id,
      metadata: req.body,
    });

    return ok(res, game);
  } catch (err) {
    next(err);
  }
}

async function cancelGame(req, res, next) {
  try {
    const game = await gameService.cancelGame(req.params.id);

    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'CANCEL_GAME',
      target_type: 'Game',
      target_id: game.id,
    });

    return ok(res, game);
  } catch (err) {
    next(err);
  }
}

module.exports = { createGame, updateGame, cancelGame };
