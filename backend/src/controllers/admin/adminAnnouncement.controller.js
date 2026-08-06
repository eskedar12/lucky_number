const { Announcement } = require('../../models');
const { AuditLog } = require('../../models');
const { ok, fail } = require('../../utils/response');

async function listAnnouncements(req, res, next) {
  try {
    const announcements = await Announcement.findAll({
      order: [['starts_at', 'DESC'], ['created_at', 'DESC']],
    });
    return ok(res, announcements);
  } catch (err) {
    next(err);
  }
}

async function createAnnouncement(req, res, next) {
  try {
    const { title, body, type, isActive, startsAt, endsAt } = req.body;
    if (!title || !body) return fail(res, 'title and body are required', 422);
    const announcement = await Announcement.create({
      title,
      body,
      type: type || 'ANNOUNCEMENT',
      is_active: isActive !== false,
      starts_at: startsAt ? new Date(startsAt) : null,
      ends_at: endsAt ? new Date(endsAt) : null,
    });

    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'CREATE_ANNOUNCEMENT',
      target_type: 'Announcement',
      target_id: announcement.id,
      metadata: { title, type, startsAt, endsAt },
    });

    return ok(res, announcement, 201);
  } catch (err) {
    next(err);
  }
}

async function updateAnnouncement(req, res, next) {
  try {
    const announcement = await Announcement.findByPk(req.params.id);
    if (!announcement) return fail(res, 'Announcement not found', 404);

    const { title, body, type, isActive, startsAt, endsAt } = req.body;
    if (title !== undefined) announcement.title = title;
    if (body !== undefined) announcement.body = body;
    if (type !== undefined) announcement.type = type;
    if (isActive !== undefined) announcement.is_active = isActive;
    if (startsAt !== undefined) announcement.starts_at = startsAt ? new Date(startsAt) : null;
    if (endsAt !== undefined) announcement.ends_at = endsAt ? new Date(endsAt) : null;

    await announcement.save();

    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'UPDATE_ANNOUNCEMENT',
      target_type: 'Announcement',
      target_id: announcement.id,
      metadata: { title, type, isActive, startsAt, endsAt },
    });

    return ok(res, announcement);
  } catch (err) {
    next(err);
  }
}

async function deleteAnnouncement(req, res, next) {
  try {
    const announcement = await Announcement.findByPk(req.params.id);
    if (!announcement) return fail(res, 'Announcement not found', 404);

    await announcement.destroy();
    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'DELETE_ANNOUNCEMENT',
      target_type: 'Announcement',
      target_id: req.params.id,
    });

    return ok(res, { id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = { listAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement };
