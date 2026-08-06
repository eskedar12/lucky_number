const { Op } = require('sequelize');
const { Announcement } = require('../models');
const { ok, fail } = require('../utils/response');

async function listActiveAnnouncements(req, res, next) {
  try {
    const now = new Date();
    const announcements = await Announcement.findAll({
      where: {
        is_active: true,
        [Op.and]: [
          {
            [Op.or]: [
              { starts_at: null },
              { starts_at: { [Op.lte]: now } },
            ],
          },
          {
            [Op.or]: [
              { ends_at: null },
              { ends_at: { [Op.gte]: now } },
            ],
          },
        ],
      },
      order: [['starts_at', 'DESC'], ['created_at', 'DESC']],
    });
    return ok(res, announcements);
  } catch (err) {
    next(err);
  }
}

module.exports = { listActiveAnnouncements };
