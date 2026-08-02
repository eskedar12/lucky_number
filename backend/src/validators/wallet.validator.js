const { z } = require('zod');

const depositSchema = z.object({
  amount: z.number().positive().max(1000000),
});

const withdrawSchema = z.object({
  amount: z.number().positive().max(1000000),
});

module.exports = { depositSchema, withdrawSchema };
