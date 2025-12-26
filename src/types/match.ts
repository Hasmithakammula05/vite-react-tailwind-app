export interface Match {
  id: string;
  created_at: string;
  updated_at: string;
  
  // Match details
  team1_id: string;
  team1_name: string;
  team2_id: string;
  team2_name: string;
  
  // Match info
  match_date: string;
  venue?: string;
  match_type: 'league' | 'playoff' | 'final';
  season: number;
  
  // Status
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  
  // Scores
  team1_score?: number;
  team1_wickets?: number;
  team1_overs?: number;
  team2_score?: number;
  team2_wickets?: number;
  team2_overs?: number;
  
  // Result
  winner_id?: string;
  winner_name?: string;
  result_description?: string;
  
  // Meta
  last_updated_by?: string;
}

export interface MatchFormData {
  team1_id: string;
  team1_name: string;
  team2_id: string;
  team2_name: string;
  match_date: string;
  venue?: string;
  match_type: 'league' | 'playoff' | 'final';
  season: number;
}

export interface ScoreUpdateData {
  match_id: string;
  team1_score?: number;
  team1_wickets?: number;
  team1_overs?: number;
  team2_score?: number;
  team2_wickets?: number;
  team2_overs?: number;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  winner_id?: string;
  winner_name?: string;
  result_description?: string;
}
