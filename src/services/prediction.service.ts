import type {
  MatchScore,
  MatchOutcome,
  PointsResult,
} from '../models/prediction.model.js';

function getOutcome(score: MatchScore): MatchOutcome {
  if (score.home > score.away) {
    return 'HOME_WIN';
  }

  if (score.home < score.away) {
    return 'AWAY_WIN';
  }

  return 'DRAW';
}

export function calculatePoints(
  prediction: MatchScore,
  actual: MatchScore,
): PointsResult {
  const isExactScore =
    prediction.home === actual.home && prediction.away === actual.away;

  if (isExactScore) {
    return {
      points: 5,
      result: 'EXACT_SCORE',
    };
  }

  if (getOutcome(prediction) === getOutcome(actual)) {
    return {
      points: 3,
      result: 'CORRECT_OUTCOME',
    };
  }

  return {
    points: 0,
    result: 'INCORRECT_OUTCOME',
  };
}
