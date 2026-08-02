const { Notification } = require('../models');

async function notify(userId, { title, body, type }) {
  return Notification.create({ user_id: userId, title, body, type });
}

async function getNotifications(userId, page = 1, pageSize = 20) {
  const { rows, count } = await Notification.findAndCountAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
    limit: pageSize,
    offset: (page - 1) * pageSize,
  });
  return { items: rows, total: count };
}

async function markRead(notificationId, userId) {
  const notif = await Notification.findOne({ where: { id: notificationId, user_id: userId } });
  if (!notif) return null;
  notif.read_at = new Date();
  await notif.save();
  return notif;
}

module.exports = { notify, getNotifications, markRead };
