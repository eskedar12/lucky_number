const notificationService = require('../services/notification.service');
const { ok } = require('../utils/response');

async function list(req, res, next) {
  try {
    const page = Number(req.query.page) || 1;
    const data = await notificationService.getNotifications(req.user.id, page);
    return ok(res, data);
  } catch (err) {
    next(err);
  }
}

async function markRead(req, res, next) {
  try {
    const notif = await notificationService.markRead(req.params.id, req.user.id);
    return ok(res, notif);
  } catch (err) {
    next(err);
  }
}

module.exports = { list, markRead };
