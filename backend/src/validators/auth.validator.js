const { z } = require('zod');

const telegramAuthSchema = z.object({
  initData: z.string().min(1, 'initData is required'),
});

module.exports = { telegramAuthSchema };
