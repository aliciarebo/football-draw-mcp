import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { calculatePoints } from '../services/prediction.service.js';
import {
  matchScoreSchema,
  pointsResultSchema,
} from '../schema/prediction.schema.js';

export function registerCalculatePointsTool(server: McpServer): void {
  server.registerTool(
    'calculate_points',
    {
      description:
        'Calculate prediction points using simulated scoring rules: 5 for an exact score, 3 for a correct outcome, and 0 otherwise.',
      inputSchema: z.object({
        prediction: matchScoreSchema,
        actual: matchScoreSchema,
      }),
      outputSchema: pointsResultSchema,
    },
    async ({ prediction, actual }) => {
      const result = calculatePoints(prediction, actual);

      return {
        structuredContent: result,
        content: [
          {
            type: 'text',
            text: JSON.stringify(result),
          },
        ],
      };
    },
  );
}
