const { AdminUser } = require('../../models');
const { issueAdminToken } = require('../../services/auth.service');
const { ok, fail } = require('../../utils/response');
const { z } = require('zod');

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

async function login(req, res, next) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, parsed.error.errors[0].message, 422);

    const admin = await AdminUser.findOne({ where: { email: parsed.data.email } });
    if (!admin) return fail(res, 'Invalid credentials', 401);
    if (admin.status === 'DISABLED') return fail(res, 'Account disabled', 403);

    const valid = await admin.verifyPassword(parsed.data.password);
    if (!valid) return fail(res, 'Invalid credentials', 401);

    const token = issueAdminToken(admin);
    return ok(res, {
      token,
      admin: { id: admin.id, fullName: admin.full_name, role: admin.role, email: admin.email },
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { login };
