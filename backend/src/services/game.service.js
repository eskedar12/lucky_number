const crypto = require('crypto');
const { sequelize, Game, GameCard, GameSelection, Wallet, WalletTransaction } = require('../models');
const referralService = require('./referral.service');
const { generateCards, generateServerSeed } = require('./shuffle.service');

function toRoomCode(game) {
  const d = new Date(game.start_time);
  const datePart = d.toISOString().slice(0, 10).replace(/-/g, '');
  return `LNS-${datePart}-${game.id.slice(0, 4).toUpperCase()}`;
}

/**
 * FR-GAME-01/02: creates a room, generates its full card inventory, and
 * publishes the server seed hash up-front (Section 5.5 fairness commitment).
 */
async function createGame(config) {
  return sequelize.transaction(async (t) => {
    const { serverSeed, serverSeedHash } = generateServerSeed();
    const totalCards = (config.numberRangeMax - config.numberRangeMin + 1) * config.cardsPerNumber;

    const now = new Date();
    const startTime = config.startTime ? new Date(config.startTime) : now;
    const endTime = new Date(startTime.getTime() + config.countdownSeconds * 1000);

    const status = startTime > now ? 'WAITING' : 'RUNNING';

    const game = await Game.create({
      room_code: crypto.randomBytes(4).toString('hex').toUpperCase(),
      name: config.name,
      status,
      number_range_min: config.numberRangeMin,
      number_range_max: config.numberRangeMax,
      cards_per_number: config.cardsPerNumber,
      total_cards: totalCards,
      entry_fee: config.entryFee,
      system_fee_percent: config.systemFeePercent,
      min_participation: config.minParticipation || 1,
      server_seed: serverSeed,
      server_seed_hash: serverSeedHash,
      start_time: startTime,
      end_time: endTime,
    }, { transaction: t });

    await generateCards(game, t);

    if (status === 'RUNNING') {
      game.status = 'RUNNING';
      await game.save({ transaction: t });
    }

    return game;
  });
}

async function listActiveGames() {
  const games = await Game.findAll({
    where: { status: ['WAITING', 'RUNNING', 'SHUFFLING'] },
    order: [['created_at', 'DESC']],
  });

  return Promise.all(games.map(async (g) => {
    const playerCount = await GameSelection.count({ where: { game_id: g.id } });
    const prizePool = playerCount * Number(g.entry_fee);
    const now = Date.now();
    const timeLeft = g.status === 'WAITING'
      ? Math.max(0, Math.floor((new Date(g.start_time) - now) / 1000))
      : Math.max(0, Math.floor((new Date(g.end_time) - now) / 1000));
    return {
      id: g.id,
      roomCode: g.room_code,
      status: g.status,
      prizePool,
      playerCount,
      maxPlayers: g.total_cards,
      timeLeft,
    };
  }));
}

async function getGameDetail(gameId, userId) {
  const game = await Game.findByPk(gameId, { include: [{ model: GameCard, as: 'cards' }] });
  if (!game) {
    const err = new Error('Game not found');
    err.status = 404;
    throw err;
  }

  const playerCount = await GameSelection.count({ where: { game_id: gameId } });
  const prizePool = playerCount * Number(game.entry_fee);
  const now = Date.now();
  const timeLeft = game.status === 'WAITING'
    ? Math.max(0, Math.floor((new Date(game.start_time) - now) / 1000))
    : Math.max(0, Math.floor((new Date(game.end_time) - now) / 1000));

  const yourSelections = userId
    ? await GameSelection.findAll({ where: { game_id: gameId, user_id: userId }, order: [['created_at', 'ASC']] })
    : [];

  const availableCardCount = game.cards.filter((c) => c.status === 'AVAILABLE').length;

  return {
    id: game.id,
    roomCode: game.room_code,
    status: game.status,
    prizePool,
    playerCount,
    maxPlayers: game.total_cards,
    timeLeft,
    entryFee: game.entry_fee,
    numberRangeMin: game.number_range_min,
    numberRangeMax: game.number_range_max,
    serverSeedHash: game.server_seed_hash,
    // A player may hold several numbers in the same room (Section 5.3) — the
    // mini app shows them all as "Your Cards", not a single number.
    yourNumbers: yourSelections.map((s) => s.number),
    availableCardCount,
    totalCardCount: game.total_cards,
    // Aggregate the raw card inventory (which has `cardsPerNumber` rows per
    // number) into one entry per number for the UI grid — a number reads as
    // SOLD_OUT only once every underlying card slot behind it is reserved.
    cards: aggregateCardsByNumber(game.cards),
  };
}

function aggregateCardsByNumber(rawCards) {
  const byNumber = new Map();
  for (const c of rawCards) {
    if (!byNumber.has(c.number)) byNumber.set(c.number, { number: c.number, available: 0 });
    if (c.status === 'AVAILABLE') byNumber.get(c.number).available += 1;
  }
  return [...byNumber.values()]
    .sort((a, b) => a.number - b.number)
    .map((n) => ({ number: n.number, status: n.available > 0 ? 'AVAILABLE' : 'SOLD_OUT' }));
}

/**
 * FR-WAL-04/FR-WAL-05/FR-GAME-05: atomic card reservation + entry-fee
 * deduction, rejecting the request once the room has entered SHUFFLING
 * (Section 5.8 — concurrent selection race is prevented via row locking).
 *
 * A player may hold several numbers in the same room at once (Section 5.3),
 * each purchased separately — this adds one more card/number to their held
 * set rather than replacing a prior selection.
 */
async function selectCard(gameId, userId, number) {
  return sequelize.transaction(async (t) => {
    const game = await Game.findByPk(gameId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!game) throw Object.assign(new Error('Game not found'), { status: 404 });
    if (game.status !== 'RUNNING') {
      throw Object.assign(new Error('Selection window is closed for this room'), { status: 409 });
    }

    const alreadyHeld = await GameSelection.findOne({
      where: { game_id: gameId, user_id: userId, number },
      transaction: t,
    });
    if (alreadyHeld) {
      throw Object.assign(new Error('You already hold this number'), { status: 409 });
    }

    const wallet = await Wallet.findOne({
      where: { user_id: userId },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });

    const card = await GameCard.findOne({
      where: { game_id: gameId, number, status: 'AVAILABLE' },
      transaction: t,
      lock: t.LOCK.UPDATE,
      order: [['id', 'ASC']], // pick any one available card for that number
    });
    if (!card) {
      throw Object.assign(new Error('No available card for that number'), { status: 409 });
    }

    if (Number(wallet.balance) < Number(game.entry_fee)) {
      throw Object.assign(new Error('Insufficient balance for entry fee'), { status: 400 });
    }

    wallet.balance = Number(wallet.balance) - Number(game.entry_fee);
    await wallet.save({ transaction: t });

    card.status = 'RESERVED';
    await card.save({ transaction: t });

    const selection = await GameSelection.create({
      game_id: gameId,
      user_id: userId,
      card_id: card.id,
      number,
    }, { transaction: t });

    await WalletTransaction.create({
      user_id: userId,
      type: 'ENTRY_FEE',
      amount: game.entry_fee,
      reference: gameId,
      status: 'COMPLETED',
    }, { transaction: t });

    const remainingCards = await GameCard.count({
      where: { game_id: gameId, status: 'AVAILABLE' },
      transaction: t,
    });
    const remainingForNumber = await GameCard.count({
      where: { game_id: gameId, number, status: 'AVAILABLE' },
      transaction: t,
    });

    return { selection, remainingCards, remainingForNumber, cardId: card.id };
  });
}

async function selectCardWithReferral(gameId, userId, number) {
  const result = await selectCard(gameId, userId, number);
  await referralService.creditReferralBonus(userId);
  return result;
}

/**
 * Called by the room scheduler when countdown hits 0 (FR-GAME-05).
 */
async function lockSelections(gameId) {
  const game = await Game.findByPk(gameId);
  if (!game || game.status !== 'RUNNING') return null;
  game.status = 'SHUFFLING';
  await game.save();
  return game;
}

async function cancelGame(gameId) {
  return sequelize.transaction(async (t) => {
    const game = await Game.findByPk(gameId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!game) throw Object.assign(new Error('Game not found'), { status: 404 });

    const selections = await GameSelection.findAll({ where: { game_id: gameId }, transaction: t });

    for (const selection of selections) {
      const wallet = await Wallet.findOne({
        where: { user_id: selection.user_id },
        transaction: t,
        lock: t.LOCK.UPDATE,
      });
      wallet.balance = Number(wallet.balance) + Number(game.entry_fee);
      await wallet.save({ transaction: t });

      await WalletTransaction.create({
        user_id: selection.user_id,
        type: 'REFUND',
        amount: game.entry_fee,
        reference: gameId,
        status: 'COMPLETED',
      }, { transaction: t });
    }

    game.status = 'CANCELLED';
    await game.save({ transaction: t });
    return game;
  });
}

async function getResult(gameId, userId) {
  const game = await Game.findByPk(gameId);
  if (!game || game.status !== 'COMPLETED') {
    throw Object.assign(new Error('Result not available yet'), { status: 404 });
  }

  const selections = await GameSelection.findAll({
    where: { game_id: gameId },
    include: [{ model: require('../models').User, attributes: ['id', 'username', 'first_name'] }],
  });

  const winners = selections
    .filter((s) => s.is_winner)
    .sort((a, b) => Number(b.payout_amount) - Number(a.payout_amount))
    .slice(0, 10)
    .map((s) => ({
      userId: s.user_id,
      username: s.User?.username || s.User?.first_name,
      payoutAmount: s.payout_amount,
      isYou: s.user_id === userId,
    }));

  const yourSelection = selections.find((s) => s.user_id === userId);

  return {
    roomCode: game.room_code,
    winnerNumber: game.winner_number,
    serverSeedRevealed: game.server_seed_revealed,
    serverSeedHash: game.server_seed_hash,
    won: !!yourSelection?.is_winner,
    payoutAmount: yourSelection?.payout_amount || 0,
    topPlayers: winners,
  };
}

module.exports = {
  createGame,
  listActiveGames,
  getGameDetail,
  selectCard: selectCardWithReferral,
  lockSelections,
  cancelGame,
  getResult,
};
