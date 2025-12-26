export interface TeamData {
  id: string;
  name: string;
  shortName: string;
  color: string;
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  championships: number;
  recentForm: number[]; // Last 5 years win rates
  yearlyStats: YearlyStats[];
}

export interface YearlyStats {
  year: number;
  matches: number;
  wins: number;
  losses: number;
  position: number;
}

export interface Prediction {
  teamId: string;
  teamName: string;
  probability: number;
  score: number;
  factors: {
    historicalWinRate: number;
    recentForm: number;
    championships: number;
    consistency: number;
  };
}

export interface ChartDataPoint {
  year: string;
  [key: string]: string | number;
}
