import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Client } from '@modelcontextprotocol/client';
import { createTestClient } from '../helpers/mcp-client.js';

describe('FootballDraw MCP Server', () => {
  let client: Client;

  beforeAll(async () => {
    client = await createTestClient();
  });

  afterAll(async () => {
    await client?.close();
  });

  it('should connect to the MCP server', () => {
    expect(client.getServerVersion()?.name).toBe('football-draw-mcp');
  });

  it('should expose exactly three tools', async () => {
    const { tools } = await client.listTools();

    expect(tools.map((tool) => tool.name).sort()).toEqual([
      'calculate_points',
      'get_standings',
      'get_team',
    ]);
  });

  it('should expose an input schema for every tool', async () => {
    const { tools } = await client.listTools();

    expect(tools).toHaveLength(3);

    for (const tool of tools) {
      expect(tool.inputSchema).toBeDefined();
      expect(tool.inputSchema.type).toBe('object');
    }
  });

  it('should expose an output schema for every tool', async () => {
    const { tools } = await client.listTools();

    expect(tools).toHaveLength(3);

    for (const tool of tools) {
      expect(
        tool.outputSchema,
        `Missing output schema for ${tool.name}`,
      ).toBeDefined();
    }
  });
});
