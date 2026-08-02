const walletService = require('../services/wallet.service');
const { depositSchema, withdrawSchema } = require('../validators/wallet.validator');
const { ok, fail } = require('../utils/response');

async function getBalance(req, res, next) {
  try {
    const balance = await walletService.getBalance(req.user.id);
    return ok(res, { balance });
  } catch (err) {
    next(err);
  }
}

async function getTransactions(req, res, next) {
  try {
    const page = Number(req.query.page) || 1;
    const data = await walletService.getTransactions(req.user.id, page);
    return ok(res, data);
  } catch (err) {
    next(err);
  }
}

async function deposit(req, res, next) {
  try {
    const parsed = depositSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, parsed.error.errors[0].message, 422);

    // Section 2.6: actual payment provider integration is out of scope —
    // this creates a PENDING ledger entry for the provider webhook to confirm.
    const tx = await walletService.initiateDeposit(req.user.id, parsed.data.amount);
    return ok(res, { transactionId: tx.id, status: tx.status }, 201);
  } catch (err) {
    next(err);
  }
}

async function withdraw(req, res, next) {
  try {
    const parsed = withdrawSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, parsed.error.errors[0].message, 422);

    const { tx } = await walletService.initiateWithdrawal(req.user.id, parsed.data.amount);
    return ok(res, { transactionId: tx.id, status: tx.status }, 201);
  } catch (err) {
    next(err);
  }
}

module.exports = { getBalance, getTransactions, deposit, withdraw };
