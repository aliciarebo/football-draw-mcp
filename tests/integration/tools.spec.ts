import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Client } from '@modelcontextprotocol/client';
import { createTestClient } from '../helpers/mcp-client.js';

describe('FootballDraw MCP Tools', () => {
  let client: Client;

  beforeAll(async () => {
    client = await createTestClient();
  });

  afterAll(async () => {
    await client?.close();
  });

  describe('get_standings', () => {
    it('should return three teams with structured content', async () => {
      const result = await client.callTool({
        name: 'get_standings',
        arguments: { limit: 3 },
      });

      expect(result.isError).not.toBe(true);
      expect(result.structuredContent).toEqual({
        standings: [
          { position: 1, team: 'Real Madrid', points: 85 },
          { position: 2, team: 'Barcelona', points: 81 },
          { position: 3, team: 'Atlético de Madrid', points: 74 },
        ],
      });
    });

    it('should reject a limit above the maximum', async () => {
      const result = await client.callTool({
        name: 'get_standings',
        arguments: { limit: 6 },
      });

      expect(result.isError).toBe(true);
      expect(result.structuredContent).toBeUndefined();
    });

    it('should reject a missing limit', async () => {
      const result = await client.callTool({
        name: 'get_standings',
        arguments: {},
      });

      expect(result.isError).toBe(true);
    });
  });

  describe('get_team', () => {
    it('should return the requested team', async () => {
      const result = await client.callTool({
        name: 'get_team',
        arguments: { name: 'Barcelona' },
      });

      expect(result.isError).not.toBe(true);
      expect(result.structuredContent).toEqual({
        position: 2,
        team: 'Barcelona',
        points: 81,
      });
    });

    it('should normalize the team name', async () => {
      const result = await client.callTool({
        name: 'get_team',
        arguments: { name: '  ATLETICO DE MADRID  ' },
      });

      expect(result.isError).not.toBe(true);
      expect(result.structuredContent).toEqual({
        position: 3,
        team: 'Atlético de Madrid',
        points: 74,
      });
    });

    it('should return a business error for an unknown team', async () => {
      const result = await client.callTool({
        name: 'get_team',
        arguments: { name: 'Manchester United' },
      });

      expect(result.isError).toBe(true);
      expect(result.structuredContent).toBeUndefined();
      expect(result.content).toContainEqual({
        type: 'text',
        text: 'Team "Manchester United" not found.',
      });
    });

    it('should reject an empty team name', async () => {
      const result = await client.callTool({
        name: 'get_team',
        arguments: { name: '' },
      });

      expect(result.isError).toBe(true);
    });
  });

  describe('calculate_points', () => {
    it('should return five points for an exact score', async () => {
      const result = await client.callTool({
        name: 'calculate_points',
        arguments: {
          prediction: { home: 2, away: 1 },
          actual: { home: 2, away: 1 },
        },
      });

      expect(result.isError).not.toBe(true);
      expect(result.structuredContent).toEqual({
        points: 5,
        result: 'EXACT_SCORE',
      });
    });

    it('should return three points for a correct outcome', async () => {
      const result = await client.callTool({
        name: 'calculate_points',
        arguments: {
          prediction: { home: 2, away: 1 },
          actual: { home: 3, away: 0 },
        },
      });

      expect(result.isError).not.toBe(true);
      expect(result.structuredContent).toEqual({
        points: 3,
        result: 'CORRECT_OUTCOME',
      });
    });

    it('should return zero points for an incorrect outcome', async () => {
      const result = await client.callTool({
        name: 'calculate_points',
        arguments: {
          prediction: { home: 2, away: 1 },
          actual: { home: 0, away: 1 },
        },
      });

      expect(result.isError).not.toBe(true);
      expect(result.structuredContent).toEqual({
        points: 0,
        result: 'INCORRECT_OUTCOME',
      });
    });

    it('should reject negative goals', async () => {
      const result = await client.callTool({
        name: 'calculate_points',
        arguments: {
          prediction: { home: -1, away: 0 },
          actual: { home: 2, away: 1 },
        },
      });

      expect(result.isError).toBe(true);
    });

    it('should reject decimal goals', async () => {
      const result = await client.callTool({
        name: 'calculate_points',
        arguments: {
          prediction: { home: 1.5, away: 0 },
          actual: { home: 2, away: 1 },
        },
      });

      expect(result.isError).toBe(true);
    });
  });
});
