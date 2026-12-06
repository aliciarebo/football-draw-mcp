import * as z from 'zod/v4';

export const matchScoreSchema = z.object({
  home: z.number().int().min(0).max(20),
  away: z.number().int().min(0).max(20),
});

export const pointsResultSchema = z.object({
  points: z.union([z.literal(0), z.literal(3), z.literal(5)]),
  result: z.enum(['EXACT_SCORE', 'CORRECT_OUTCOME', 'INCORRECT_OUTCOME']),
});
