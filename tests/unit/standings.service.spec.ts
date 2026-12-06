import { describe, expect, it } from 'vitest';
import { getStandings, getTeam } from '../../src/services/standings.service.js';

describe('StandingsService', () => {
  describe('getStandings', () => {
    it('should return the requested number of teams', () => {
      const result = getStandings(3);

      expect(result).toHaveLength(3);
    });

    it('should return the first team when limit is 1', () => {
      const result = getStandings(1);

      expect(result).toEqual([
        {
          position: 1,
          team: 'Real Madrid',
          points: 85,
        },
      ]);
    });

    it('should return all five teams when limit is 5', () => {
      const result = getStandings(5);

      expect(result).toHaveLength(5);
    });

    it('should return teams in ranking order', () => {
      const result = getStandings(5);

      expect(result.map((team) => team.position)).toEqual([1, 2, 3, 4, 5]);
    });
  });

  describe('getTeam', () => {
    it('should return the requested team', () => {
      const result = getTeam('Barcelona');

      expect(result).toEqual({
        position: 2,
        team: 'Barcelona',
        points: 81,
      });
    });

    it('should ignore lowercase differences', () => {
      expect(getTeam('barcelona')).toEqual(getTeam('Barcelona'));
    });

    it('should ignore uppercase differences', () => {
      expect(getTeam('BARCELONA')).toEqual(getTeam('Barcelona'));
    });

    it('should ignore surrounding whitespace', () => {
      expect(getTeam('  Barcelona  ')).toEqual(getTeam('Barcelona'));
    });

    it('should ignore accent differences', () => {
      expect(getTeam('Atletico de Madrid')).toEqual({
        position: 3,
        team: 'Atlético de Madrid',
        points: 74,
      });
    });

    it('should return undefined for an unknown team', () => {
      expect(getTeam('Manchester United')).toBeUndefined();
    });

    it('should return undefined for an empty name', () => {
      expect(getTeam('')).toBeUndefined();
    });
  });
});
