import * as z from 'zod/v4';

export const teamStandingSchema = z.object({
  position: z.number().int().positive(),
  team: z.string().min(1),
  points: z.number().int().nonnegative(),
});

export const standingsOutputSchema = z.object({
  standings: z.array(teamStandingSchema),
});
