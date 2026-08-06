const gameService = require('../../services/game.service');
const { createGameSchema } = require('../../validators/game.validator');
const { ok, fail, failValidation } = require('../../utils/response');
const { AuditLog, Game, GameSelection } = require('../../models');
const { emitGameCreated, emitGameCancelled } = require('../../socket/game.socket');

/**
 * Admin room listing (Section 4.2 / FR-GAME-01..08). The player-facing
 * GET /api/games only returns WAITING/RUNNING/SHUFFLING rooms, which isn't
 * enough for the admin panel — staff need to see COMPLETED and CANCELLED
 * rooms too, with pagination and an optional status filter.
 */
async function listGames(req, res, next) {
  try {
    const { status, page = 1, pageSize = 20 } = req.query;

    const where = {};
    if (status) where.status = status;

    const { rows, count } = await Game.findAndCountAll({
      where,
      order: [['created_at', 'DESC']],
      limit: Number(pageSize),
      offset: (Number(page) - 1) * Number(pageSize),
    });

    const items = await Promise.all(rows.map(async (g) => {
      const playerCount = await GameSelection.count({
        where: { game_id: g.id },
        distinct: true,
        col: 'user_id',
      });
      const entriesCount = await GameSelection.count({ where: { game_id: g.id } });
      return {
        ...g.toJSON(),
        playerCount,
        entriesCount,
        prizePool: entriesCount * Number(g.entry_fee),
      };
    }));

    return ok(res, { items, total: count });
  } catch (err) {
    next(err);
  }
}

async function createGame(req, res, next) {
  try {
    const parsed = createGameSchema.safeParse(req.body);
    if (!parsed.success) return failValidation(res, parsed);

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

    emitGameCancelled(game.id, { reason: 'Cancelled by admin — entry fees refunded' });
    return ok(res, game);
  } catch (err) {
    next(err);
  }
}

module.exports = { listGames, createGame, updateGame, cancelGame };
