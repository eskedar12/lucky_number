const { z } = require('zod');

const createGameSchema = z.object({
  name: z.string().min(1).max(128),
  numberRangeMin: z.number().int().min(1),
  numberRangeMax: z.number().int(),
  cardsPerNumber: z.number().int().min(1).max(1000),
  entryFee: z.number().positive(),
  systemFeePercent: z.number().min(0).max(100),
  countdownSeconds: z.number().int().min(10).max(86400),
  startTime: z.string().optional().refine((value) => !value || !Number.isNaN(Date.parse(value)), {
    message: 'startTime must be a valid date/time',
    path: ['startTime'],
  }),
  minParticipation: z.number().int().min(1).optional(),
}).refine((d) => d.numberRangeMax > d.numberRangeMin, {
  message: 'numberRangeMax must be greater than numberRangeMin',
  path: ['numberRangeMax'],
});

const selectCardSchema = z.object({
  number: z.number().int().positive(),
});

module.exports = { createGameSchema, selectCardSchema };
