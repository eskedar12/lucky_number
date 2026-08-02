const { sequelize, Wallet, WalletTransaction } = require('../models');

async function getBalance(userId) {
  const wallet = await Wallet.findOne({ where: { user_id: userId } });
  return wallet?.balance ?? 0;
}

async function getTransactions(userId, page = 1, pageSize = 20) {
  const { rows, count } = await WalletTransaction.findAndCountAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
    limit: pageSize,
    offset: (page - 1) * pageSize,
  });
  return { items: rows, total: count, page, pageSize };
}

/**
 * FR-WAL-01/02/03: deposits are recorded as PENDING until a payment provider
 * confirms them (Section 2.6 — provider integration is out of scope here),
 * then flipped to COMPLETED by a webhook handler in production.
 */
async function initiateDeposit(userId, amount) {
  return sequelize.transaction(async (t) => {
    const tx = await WalletTransaction.create({
      user_id: userId,
      type: 'DEPOSIT',
      amount,
      status: 'PENDING',
    }, { transaction: t });
    return tx;
  });
}

async function confirmDeposit(transactionId) {
  return sequelize.transaction(async (t) => {
    const tx = await WalletTransaction.findByPk(transactionId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!tx || tx.status !== 'PENDING' || tx.type !== 'DEPOSIT') {
      throw new Error('Invalid or already-processed deposit');
    }

    const wallet = await Wallet.findOne({
      where: { user_id: tx.user_id },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    wallet.balance = Number(wallet.balance) + Number(tx.amount);
    await wallet.save({ transaction: t });

    tx.status = 'COMPLETED';
    await tx.save({ transaction: t });

    return { wallet, tx };
  });
}

/**
 * FR-WAL-05: rejects the withdrawal at the source if balance is insufficient.
 */
async function initiateWithdrawal(userId, amount) {
  return sequelize.transaction(async (t) => {
    const wallet = await Wallet.findOne({
      where: { user_id: userId },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });

    if (Number(wallet.balance) < amount) {
      const err = new Error('Insufficient balance');
      err.status = 400;
      throw err;
    }

    wallet.balance = Number(wallet.balance) - amount;
    await wallet.save({ transaction: t });

    const tx = await WalletTransaction.create({
      user_id: userId,
      type: 'WITHDRAW',
      amount,
      status: 'PENDING', // released once the payment provider processes payout
    }, { transaction: t });

    return { wallet, tx };
  });
}

module.exports = {
  getBalance,
  getTransactions,
  initiateDeposit,
  confirmDeposit,
  initiateWithdrawal,
};
