const { WalletTransaction, User } = require('../../models');
const { ok } = require('../../utils/response');
const { Op } = require('sequelize');

async function exportTransactions(req, res, next) {
  try {
    const { type, from, to } = req.query;

    const where = {};
    if (type) where.type = type;
    if (from || to) {
      where.created_at = {};
      if (from) where.created_at[Op.gte] = new Date(from);
      if (to) where.created_at[Op.lte] = new Date(to);
    }

    const transactions = await WalletTransaction.findAll({
      where,
      include: [{ model: User, attributes: ['username', 'first_name'] }],
      order: [['created_at', 'DESC']],
      limit: 5000, // reasonable export cap; paginate further for larger ranges
    });

    return ok(res, transactions);
  } catch (err) {
    next(err);
  }
}

module.exports = { exportTransactions };
