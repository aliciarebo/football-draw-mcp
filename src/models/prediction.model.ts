export interface MatchScore {
  home: number;
  away: number;
}

export type MatchOutcome = 'HOME_WIN' | 'AWAY_WIN' | 'DRAW';

export type PredictionResult =
  'EXACT_SCORE' | 'CORRECT_OUTCOME' | 'INCORRECT_OUTCOME';

export interface PointsResult {
  points: 0 | 3 | 5;
  result: PredictionResult;
}
