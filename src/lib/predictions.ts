import { TeamData, Prediction } from '@/types/ipl';

export function calculatePredictions(teams: TeamData[]): Prediction[] {
  const predictions: Prediction[] = teams.map((team) => {
    // Factor 1: Historical Win Rate (30% weight)
    const historicalScore = team.winRate / 100;

    // Factor 2: Recent Form (40% weight) - Average of last 3 years with more weight on recent
    const recentFormScore =
      team.recentForm.length >= 3
        ? (team.recentForm[team.recentForm.length - 1] * 0.5 +
            team.recentForm[team.recentForm.length - 2] * 0.3 +
            team.recentForm[team.recentForm.length - 3] * 0.2) /
          100
        : team.recentForm.reduce((a, b) => a + b, 0) / team.recentForm.length / 100;

    // Factor 3: Championships (15% weight)
    const championshipScore = Math.min(team.championships / 5, 1);

    // Factor 4: Consistency (15% weight) - Based on variance in recent form
    const formVariance =
      team.recentForm.reduce((acc, val, _, arr) => {
        const mean = arr.reduce((a, b) => a + b) / arr.length;
        return acc + Math.pow(val - mean, 2);
      }, 0) / team.recentForm.length;
    const consistencyScore = 1 - Math.min(formVariance / 500, 1);

    // Calculate weighted score
    const score =
      historicalScore * 0.3 +
      recentFormScore * 0.4 +
      championshipScore * 0.15 +
      consistencyScore * 0.15;

    return {
      teamId: team.id,
      teamName: team.name,
      score: score * 100,
      probability: 0, // Will be calculated after normalization
      factors: {
        historicalWinRate: historicalScore * 100,
        recentForm: recentFormScore * 100,
        championships: championshipScore * 100,
        consistency: consistencyScore * 100,
      },
    };
  });

  // Normalize to probabilities (sum to 100%)
  const totalScore = predictions.reduce((sum, p) => sum + p.score, 0);
  predictions.forEach((p) => {
    p.probability = (p.score / totalScore) * 100;
  });

  // Sort by probability descending
  return predictions.sort((a, b) => b.probability - a.probability);
}

export function getTopPredictions(predictions: Prediction[], count: number = 5): Prediction[] {
  return predictions.slice(0, count);
}

export function getPredictionInsight(prediction: Prediction): string {
  const { factors } = prediction;
  const strengths: string[] = [];

  if (factors.recentForm > 60) strengths.push('excellent recent form');
  if (factors.historicalWinRate > 55) strengths.push('strong historical performance');
  if (factors.championships > 50) strengths.push('championship experience');
  if (factors.consistency > 70) strengths.push('high consistency');

  return strengths.length > 0
    ? `Strong contender with ${strengths.join(', ')}`
    : 'Competitive team with growth potential';
}
