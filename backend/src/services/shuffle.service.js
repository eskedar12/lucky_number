const crypto = require('crypto');
const { sequelize, Game, GameCard, GameSelection, Wallet, WalletTransaction } = require('../models');
const { generateServerSeed, drawWinningNumber } = require('../utils/random');

/**
 * FR-GAME-02 / Section 5.2: generates the full card inventory for a room
 * inside a single transaction.
 */
async function generateCards(game, transaction) {
  const cards = [];
  for (let n = game.number_range_min; n <= game.number_range_max; n++) {
    for (let i = 0; i < game.cards_per_number; i++) {
      cards.push({ game_id: game.id, number: n, status: 'AVAILABLE' });
    }
  }
  await GameCard.bulkCreate(cards, { transaction });
}

/**
 * Section 5.5-5.7: executes the draw for a room that has just entered
 * SHUFFLING, calculates the winner pool, and credits payouts atomically.
 * Called by the game engine's scheduler when a room's countdown reaches 0.
 */
async function executeDraw(gameId) {
  return sequelize.transaction(async (t) => {
    const game = await Game.findByPk(gameId, { lock: t.LOCK.UPDATE, transaction: t });
    if (!game || game.status !== 'SHUFFLING') {
      throw new Error('Game is not in a drawable state');
    }

    // Client seed derived from the final snapshot of participating selections,
    // so the draw cannot be influenced after selections are locked.
    const selections = await GameSelection.findAll({ where: { game_id: gameId }, transaction: t });
    const clientSeedSource = selections.map((s) => s.card_id).sort().join('|') || game.id;
    const clientSeed = crypto.createHash('sha256').update(clientSeedSource).digest('hex');

    const winnerNumber = drawWinningNumber(
      game.server_seed,
      clientSeed,
      game.number_range_min,
      game.number_range_max
    );

    const winners = selections.filter((s) => s.number === winnerNumber);

    // Section 5.7: total pool, system fee, winner pool, per-winner share.
    const totalPool = Number(game.entry_fee) * selections.length;
    const systemFee = totalPool * (Number(game.system_fee_percent) / 100);
    const winnerPool = totalPool - systemFee;
    const perWinnerShare = winners.length > 0 ? winnerPool / winners.length : 0;

    for (const winner of winners) {
      winner.is_winner = true;
      winner.payout_amount = perWinnerShare;
      await winner.save({ transaction: t });

      const wallet = await Wallet.findOne({
        where: { user_id: winner.user_id },
        lock: t.LOCK.UPDATE,
        transaction: t,
      });
      wallet.balance = Number(wallet.balance) + perWinnerShare;
      await wallet.save({ transaction: t });

      await WalletTransaction.create({
        user_id: winner.user_id,
        type: 'WINNING',
        amount: perWinnerShare,
        reference: game.id,
        status: 'COMPLETED',
      }, { transaction: t });
    }

    // Section 5.8: zero winners — full refund fallback (configurable per
    // business policy; refund is the safe default here).
    if (winners.length === 0) {
      for (const selection of selections) {
        const wallet = await Wallet.findOne({
          where: { user_id: selection.user_id },
          lock: t.LOCK.UPDATE,
          transaction: t,
        });
        wallet.balance = Number(wallet.balance) + Number(game.entry_fee);
        await wallet.save({ transaction: t });

        await WalletTransaction.create({
          user_id: selection.user_id,
          type: 'REFUND',
          amount: game.entry_fee,
          reference: game.id,
          status: 'COMPLETED',
        }, { transaction: t });
      }
    }

    game.status = 'COMPLETED';
    game.winner_number = winnerNumber;
    game.server_seed_revealed = game.server_seed;
    game.client_seed = clientSeed;
    await game.save({ transaction: t });

    return { game, winnerNumber, winners, perWinnerShare, selections };
  });
}

module.exports = { generateCards, executeDraw, generateServerSeed };
