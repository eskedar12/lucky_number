const { User, Game, GameSelection, WalletTransaction } = require('../../models');
const { ok } = require('../../utils/response');
const { Op, fn, col } = require('sequelize');

async function getDashboard(req, res, next) {
  try {
    const totalUsers = await User.count();
    const activeGames = await Game.count({ where: { status: ['WAITING', 'RUNNING', 'SHUFFLING'] } });

    const revenueRow = await GameSelection.findOne({
      attributes: [[fn('COUNT', col('id')), 'entries']],
      raw: true,
    });

    const totalWinnersPaid = await GameSelection.count({ where: { is_winner: true } });

    const totalRevenueRow = await WalletTransaction.sum('amount', {
      where: { type: 'ENTRY_FEE', status: 'COMPLETED' },
    });

    return ok(res, {
      totalUsers,
      activeGames,
      totalEntries: Number(revenueRow?.entries || 0),
      totalRevenue: totalRevenueRow || 0,
      totalWinnersPaid,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboard };
