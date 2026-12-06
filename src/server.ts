import { McpServer } from '@modelcontextprotocol/server';
import { registerGetStandingsTool } from './tools/get-standings.tool.js';
import { registerGetTeamTool } from './tools/get-team.tool.js';
import { registerCalculatePointsTool } from './tools/calculate-points.tool.js';

export function createServer(): McpServer {
  const server = new McpServer({
    name: 'football-draw-mcp',
    version: '1.0.0',
  });

  registerGetStandingsTool(server);
  registerGetTeamTool(server);
  registerCalculatePointsTool(server);

  return server;
}
