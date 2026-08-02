const { GameSelection, Game } = require('../models');
const { ok } = require('../utils/response');

async function getProfile(req, res, next) {
  try {
    const user = req.user;

    const gamesPlayed = await GameSelection.count({ where: { user_id: user.id } });
    const wins = await GameSelection.count({ where: { user_id: user.id, is_winner: true } });
    const winRate = gamesPlayed > 0 ? Math.round((wins / gamesPlayed) * 100) : 0;

    const totalWonRow = await GameSelection.sum('payout_amount', {
      where: { user_id: user.id, is_winner: true },
    });

    return ok(res, {
      id: user.id,
      firstName: user.first_name,
      username: user.username,
      photoUrl: user.photo_url,
      language: user.language,
      gamesPlayed,
      winRate,
      totalWon: totalWonRow || 0,
    });
  } catch (err) {
    next(err);
  }
}

async function getHistory(req, res, next) {
  try {
    const page = Number(req.query.page) || 1;
    const pageSize = 20;

    const { rows, count } = await GameSelection.findAndCountAll({
      where: { user_id: req.user.id },
      include: [{ model: Game, attributes: ['room_code', 'winner_number', 'status', 'end_time'] }],
      order: [['created_at', 'DESC']],
      limit: pageSize,
      offset: (page - 1) * pageSize,
    });

    const items = rows
      .filter((r) => r.Game?.status === 'COMPLETED')
      .map((r) => ({
        gameId: r.game_id,
        roomCode: r.Game.room_code,
        yourNumber: r.number,
        isWinner: r.is_winner,
        payoutAmount: r.payout_amount,
        completedAt: r.Game.end_time,
      }));

    return ok(res, { items, total: count, page });
  } catch (err) {
    next(err);
  }
}

module.exports = { getProfile, getHistory };
