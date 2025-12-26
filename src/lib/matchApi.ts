import { supabase } from './supabase';
import { Match, MatchFormData, ScoreUpdateData } from '@/types/match';

export class MatchAPI {
  /**
   * Get all matches, optionally filtered by status
   */
  static async getMatches(status?: Match['status']): Promise<Match[]> {
    let query = supabase
      .from('matches')
      .select('*')
      .order('match_date', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching matches:', error);
      throw new Error(`Failed to fetch matches: ${error.message}`);
    }

    return data || [];
  }

  /**
   * Get live matches only
   */
  static async getLiveMatches(): Promise<Match[]> {
    return this.getMatches('live');
  }

  /**
   * Get completed matches
   */
  static async getCompletedMatches(limit?: number): Promise<Match[]> {
    let query = supabase
      .from('matches')
      .select('*')
      .eq('status', 'completed')
      .order('match_date', { ascending: false });

    if (limit) {
      query = query.limit(limit);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching completed matches:', error);
      throw new Error(`Failed to fetch completed matches: ${error.message}`);
    }

    return data || [];
  }

  /**
   * Get a single match by ID
   */
  static async getMatch(matchId: string): Promise<Match | null> {
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .eq('id', matchId)
      .single();

    if (error) {
      console.error('Error fetching match:', error);
      throw new Error(`Failed to fetch match: ${error.message}`);
    }

    return data;
  }

  /**
   * Create a new match (admin only)
   */
  static async createMatch(matchData: MatchFormData): Promise<Match> {
    const { data, error } = await supabase
      .from('matches')
      .insert([matchData])
      .select()
      .single();

    if (error) {
      console.error('Error creating match:', error);
      throw new Error(`Failed to create match: ${error.message}`);
    }

    return data;
  }

  /**
   * Update match scores (admin only)
   */
  static async updateMatchScore(scoreData: ScoreUpdateData): Promise<Match> {
    const { match_id, ...updateData } = scoreData;

    const { data, error } = await supabase
      .from('matches')
      .update(updateData)
      .eq('id', match_id)
      .select()
      .single();

    if (error) {
      console.error('Error updating match score:', error);
      throw new Error(`Failed to update match score: ${error.message}`);
    }

    return data;
  }

  /**
   * Delete a match (admin only)
   */
  static async deleteMatch(matchId: string): Promise<void> {
    const { error } = await supabase
      .from('matches')
      .delete()
      .eq('id', matchId);

    if (error) {
      console.error('Error deleting match:', error);
      throw new Error(`Failed to delete match: ${error.message}`);
    }
  }

  /**
   * Get team statistics from completed matches
   */
  static async getTeamStats(teamId: string, season?: number): Promise<{
    matches: number;
    wins: number;
    losses: number;
    winRate: number;
  }> {
    let query = supabase
      .from('matches')
      .select('*')
      .eq('status', 'completed')
      .or(`team1_id.eq.${teamId},team2_id.eq.${teamId}`);

    if (season) {
      query = query.eq('season', season);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching team stats:', error);
      throw new Error(`Failed to fetch team stats: ${error.message}`);
    }

    const matches = data || [];
    const wins = matches.filter(m => m.winner_id === teamId).length;
    const losses = matches.length - wins;
    const winRate = matches.length > 0 ? (wins / matches.length) * 100 : 0;

    return {
      matches: matches.length,
      wins,
      losses,
      winRate: parseFloat(winRate.toFixed(2)),
    };
  }
}
