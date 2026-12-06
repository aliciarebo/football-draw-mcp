import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { getStandings } from '../services/standings.service.js';
import { standingsOutputSchema } from '../schema/team.schema.js';

export function registerGetStandingsTool(server: McpServer): void {
  server.registerTool(
    'get_standings',
    {
      description: 'Get the simulated football league standings.',
      inputSchema: z.object({
        limit: z.number().int().min(1).max(5),
      }),
      outputSchema: standingsOutputSchema,
    },
    async ({ limit }) => {
      const result = {
        standings: getStandings(limit),
      };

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
