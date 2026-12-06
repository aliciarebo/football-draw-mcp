import type { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { getTeam } from '../services/standings.service.js';
import { teamStandingSchema } from '../schema/team.schema.js';

export function registerGetTeamTool(server: McpServer): void {
  server.registerTool(
    'get_team',
    {
      description:
        'Get a team from the simulated football league standings by name.',
      inputSchema: z.object({
        name: z.string().trim().min(1).max(100),
      }),
      outputSchema: teamStandingSchema,
    },
    async ({ name }) => {
      const team = getTeam(name);

      if (!team) {
        return {
          isError: true,
          content: [
            {
              type: 'text',
              text: `Team "${name}" not found.`,
            },
          ],
        };
      }

      return {
        structuredContent: team,
        content: [
          {
            type: 'text',
            text: JSON.stringify(team),
          },
        ],
      };
    },
  );
}
