const { GameSelection, Game, User } = require('../models');
const { ok, fail } = require('../utils/response');
const notificationService = require('../services/notification.service');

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
      referralCode: user.referral_code,
      verificationStatus: user.verification_status,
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

const ALLOWED_LANGUAGES = ['en', 'am', 'om']; // English, Amharic, Afaan Oromo — Section 2.2/7.7

async function updateProfile(req, res, next) {
  try {
    const { language } = req.body;
    if (language !== undefined) {
      if (!ALLOWED_LANGUAGES.includes(language)) {
        return fail(res, `language must be one of: ${ALLOWED_LANGUAGES.join(', ')}`, 422);
      }
      req.user.language = language;
      await req.user.save();
    }
    return ok(res, { language: req.user.language });
  } catch (err) {
    next(err);
  }
}

async function getNotifications(req, res, next) {
  try {
    const page = Number(req.query.page) || 1;
    const data = await notificationService.getNotifications(req.user.id, page);
    return ok(res, data);
  } catch (err) {
    next(err);
  }
}

async function markNotificationRead(req, res, next) {
  try {
    const notif = await notificationService.markRead(req.params.notificationId, req.user.id);
    if (!notif) return fail(res, 'Notification not found', 404);
    return ok(res, notif);
  } catch (err) {
    next(err);
  }
}

module.exports = { getProfile, getHistory, updateProfile, getNotifications, markNotificationRead };
