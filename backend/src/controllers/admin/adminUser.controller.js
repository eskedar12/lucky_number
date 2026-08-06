const { User } = require('../../models');
const { AuditLog } = require('../../models');
const { ok, fail } = require('../../utils/response');
const { Op } = require('sequelize');

async function listUsers(req, res, next) {
  try {
    const { search, page = 1, pageSize = 20 } = req.query;

    const where = search
      ? {
          [Op.or]: [
            { username: { [Op.like]: `%${search}%` } },
            { first_name: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows, count } = await User.findAndCountAll({
      where,
      order: [['created_at', 'DESC']],
      limit: Number(pageSize),
      offset: (Number(page) - 1) * Number(pageSize),
    });

    return ok(res, { items: rows, total: count });
  } catch (err) {
    next(err);
  }
}

async function updateUserStatus(req, res, next) {
  try {
    const { status } = req.body;
    if (!['ACTIVE', 'SUSPENDED'].includes(status)) {
      return fail(res, 'Status must be ACTIVE or SUSPENDED', 422);
    }

    const user = await User.findByPk(req.params.id);
    if (!user) return fail(res, 'User not found', 404);

    user.status = status;
    await user.save();

    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'UPDATE_USER_STATUS',
      target_type: 'User',
      target_id: user.id,
      metadata: { status },
    });

    return ok(res, user);
  } catch (err) {
    next(err);
  }
}

async function updateUserVerification(req, res, next) {
  try {
    const { verificationStatus } = req.body;
    if (!['UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED'].includes(verificationStatus)) {
      return fail(res, 'verificationStatus must be one of UNVERIFIED, PENDING, VERIFIED, REJECTED', 422);
    }

    const user = await User.findByPk(req.params.id);
    if (!user) return fail(res, 'User not found', 404);

    user.verification_status = verificationStatus;
    await user.save();

    await AuditLog.create({
      actor_id: req.admin.id,
      action: 'UPDATE_USER_VERIFICATION',
      target_type: 'User',
      target_id: user.id,
      metadata: { verificationStatus },
    });

    return ok(res, user);
  } catch (err) {
    next(err);
  }
}

module.exports = { listUsers, updateUserStatus, updateUserVerification };
