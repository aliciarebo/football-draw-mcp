import { describe, expect, it } from 'vitest';
import { calculatePoints } from '../../src/services/prediction.service.js';
import type {
  MatchScore,
  PointsResult,
} from '../../src/models/prediction.model.js';

interface PredictionTestCase {
  description: string;
  prediction: MatchScore;
  actual: MatchScore;
  expected: PointsResult;
}

const testCases: PredictionTestCase[] = [
  {
    description: 'exact home win score',
    prediction: { home: 2, away: 1 },
    actual: { home: 2, away: 1 },
    expected: { points: 5, result: 'EXACT_SCORE' },
  },
  {
    description: 'exact away win score',
    prediction: { home: 0, away: 2 },
    actual: { home: 0, away: 2 },
    expected: { points: 5, result: 'EXACT_SCORE' },
  },
  {
    description: 'exact draw score',
    prediction: { home: 1, away: 1 },
    actual: { home: 1, away: 1 },
    expected: { points: 5, result: 'EXACT_SCORE' },
  },
  {
    description: 'exact goalless draw',
    prediction: { home: 0, away: 0 },
    actual: { home: 0, away: 0 },
    expected: { points: 5, result: 'EXACT_SCORE' },
  },
  {
    description: 'correct home win outcome',
    prediction: { home: 2, away: 1 },
    actual: { home: 3, away: 1 },
    expected: { points: 3, result: 'CORRECT_OUTCOME' },
  },
  {
    description: 'correct away win outcome',
    prediction: { home: 0, away: 2 },
    actual: { home: 1, away: 3 },
    expected: { points: 3, result: 'CORRECT_OUTCOME' },
  },
  {
    description: 'correct draw outcome',
    prediction: { home: 1, away: 1 },
    actual: { home: 2, away: 2 },
    expected: { points: 3, result: 'CORRECT_OUTCOME' },
  },
  {
    description: 'home win instead of away win',
    prediction: { home: 2, away: 1 },
    actual: { home: 0, away: 1 },
    expected: { points: 0, result: 'INCORRECT_OUTCOME' },
  },
  {
    description: 'away win instead of home win',
    prediction: { home: 0, away: 2 },
    actual: { home: 3, away: 0 },
    expected: { points: 0, result: 'INCORRECT_OUTCOME' },
  },
  {
    description: 'draw instead of home win',
    prediction: { home: 1, away: 1 },
    actual: { home: 2, away: 0 },
    expected: { points: 0, result: 'INCORRECT_OUTCOME' },
  },
  {
    description: 'home win instead of draw',
    prediction: { home: 2, away: 0 },
    actual: { home: 1, away: 1 },
    expected: { points: 0, result: 'INCORRECT_OUTCOME' },
  },
  {
    description: 'same home goals but different away goals',
    prediction: { home: 2, away: 0 },
    actual: { home: 2, away: 1 },
    expected: { points: 3, result: 'CORRECT_OUTCOME' },
  },
];

describe('PredictionService', () => {
  describe('calculatePoints', () => {
    it.each(testCases)(
      'should calculate points for $description',
      ({ prediction, actual, expected }) => {
        const result = calculatePoints(prediction, actual);

        expect(result).toEqual(expected);
      },
    );
  });
});
