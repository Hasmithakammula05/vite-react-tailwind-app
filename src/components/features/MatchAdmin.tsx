import { useState } from 'react';
import { Match, MatchFormData, ScoreUpdateData } from '@/types/match';
import { MatchAPI } from '@/lib/matchApi';
import { IPL_TEAMS } from '@/constants/iplData';
import { Plus, Save, X } from 'lucide-react';

interface MatchAdminProps {
  onMatchCreated?: () => void;
  onMatchUpdated?: () => void;
  editMatch?: Match | null;
  onCancelEdit?: () => void;
}

export default function MatchAdmin({
  onMatchCreated,
  onMatchUpdated,
  editMatch,
  onCancelEdit,
}: MatchAdminProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Form state for creating new match
  const [newMatch, setNewMatch] = useState<MatchFormData>({
    team1_id: '',
    team1_name: '',
    team2_id: '',
    team2_name: '',
    match_date: '',
    venue: '',
    match_type: 'league',
    season: 2026,
  });

  // Form state for updating scores
  const [scoreUpdate, setScoreUpdate] = useState<ScoreUpdateData>({
    match_id: editMatch?.id || '',
    team1_score: editMatch?.team1_score,
    team1_wickets: editMatch?.team1_wickets,
    team1_overs: editMatch?.team1_overs,
    team2_score: editMatch?.team2_score,
    team2_wickets: editMatch?.team2_wickets,
    team2_overs: editMatch?.team2_overs,
    status: editMatch?.status || 'scheduled',
    winner_id: editMatch?.winner_id,
    winner_name: editMatch?.winner_name,
    result_description: editMatch?.result_description,
  });

  const handleTeamSelect = (teamNumber: 1 | 2, teamId: string) => {
    const team = IPL_TEAMS.find(t => t.id === teamId);
    if (team) {
      setNewMatch(prev => ({
        ...prev,
        [`team${teamNumber}_id`]: team.id,
        [`team${teamNumber}_name`]: team.name,
      }));
    }
  };

  const handleCreateMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await MatchAPI.createMatch(newMatch);
      setShowCreateForm(false);
      setNewMatch({
        team1_id: '',
        team1_name: '',
        team2_id: '',
        team2_name: '',
        match_date: '',
        venue: '',
        match_type: 'league',
        season: 2026,
      });
      onMatchCreated?.();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editMatch) return;

    setLoading(true);
    setError(null);

    try {
      await MatchAPI.updateMatchScore({
        ...scoreUpdate,
        match_id: editMatch.id,
      });
      onMatchUpdated?.();
      onCancelEdit?.();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit mode
  if (editMatch) {
    return (
      <div className="stats-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Update Match Score</h3>
          <button
            onClick={onCancelEdit}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleUpdateScore} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Team 1 Score */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">{editMatch.team1_name}</h4>
              <input
                type="number"
                placeholder="Runs"
                value={scoreUpdate.team1_score || ''}
                onChange={e => setScoreUpdate({ ...scoreUpdate, team1_score: parseInt(e.target.value) || undefined })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
              <input
                type="number"
                placeholder="Wickets"
                min="0"
                max="10"
                value={scoreUpdate.team1_wickets || ''}
                onChange={e => setScoreUpdate({ ...scoreUpdate, team1_wickets: parseInt(e.target.value) || undefined })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
              <input
                type="number"
                step="0.1"
                placeholder="Overs"
                value={scoreUpdate.team1_overs || ''}
                onChange={e => setScoreUpdate({ ...scoreUpdate, team1_overs: parseFloat(e.target.value) || undefined })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
            </div>

            {/* Team 2 Score */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">{editMatch.team2_name}</h4>
              <input
                type="number"
                placeholder="Runs"
                value={scoreUpdate.team2_score || ''}
                onChange={e => setScoreUpdate({ ...scoreUpdate, team2_score: parseInt(e.target.value) || undefined })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
              <input
                type="number"
                placeholder="Wickets"
                min="0"
                max="10"
                value={scoreUpdate.team2_wickets || ''}
                onChange={e => setScoreUpdate({ ...scoreUpdate, team2_wickets: parseInt(e.target.value) || undefined })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
              <input
                type="number"
                step="0.1"
                placeholder="Overs"
                value={scoreUpdate.team2_overs || ''}
                onChange={e => setScoreUpdate({ ...scoreUpdate, team2_overs: parseFloat(e.target.value) || undefined })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">Status</label>
            <select
              value={scoreUpdate.status}
              onChange={e => setScoreUpdate({ ...scoreUpdate, status: e.target.value as any })}
              className="w-full px-3 py-2 bg-background border border-border rounded-lg"
            >
              <option value="scheduled">Scheduled</option>
              <option value="live">Live</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {scoreUpdate.status === 'completed' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Winner</label>
                <select
                  value={scoreUpdate.winner_id || ''}
                  onChange={e => {
                    const winnerId = e.target.value;
                    const winnerName = winnerId === editMatch.team1_id ? editMatch.team1_name : editMatch.team2_name;
                    setScoreUpdate({ ...scoreUpdate, winner_id: winnerId, winner_name: winnerName });
                  }}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                >
                  <option value="">Select winner</option>
                  <option value={editMatch.team1_id}>{editMatch.team1_name}</option>
                  <option value={editMatch.team2_id}>{editMatch.team2_name}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Result Description</label>
                <input
                  type="text"
                  placeholder="e.g., Mumbai Indians won by 5 wickets"
                  value={scoreUpdate.result_description || ''}
                  onChange={e => setScoreUpdate({ ...scoreUpdate, result_description: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Updating...' : 'Update Match'}
          </button>
        </form>
      </div>
    );
  }

  // Create mode
  return (
    <div className="stats-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground">Match Management</h3>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          New Match
        </button>
      </div>

      {showCreateForm && (
        <>
          {error && (
            <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleCreateMatch} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Team 1</label>
                <select
                  value={newMatch.team1_id}
                  onChange={e => handleTeamSelect(1, e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                >
                  <option value="">Select team</option>
                  {IPL_TEAMS.map(team => (
                    <option key={team.id} value={team.id}>{team.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Team 2</label>
                <select
                  value={newMatch.team2_id}
                  onChange={e => handleTeamSelect(2, e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                >
                  <option value="">Select team</option>
                  {IPL_TEAMS.map(team => (
                    <option key={team.id} value={team.id} disabled={team.id === newMatch.team1_id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">Match Date & Time</label>
              <input
                type="datetime-local"
                value={newMatch.match_date}
                onChange={e => setNewMatch({ ...newMatch, match_date: e.target.value })}
                required
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">Venue</label>
              <input
                type="text"
                placeholder="e.g., Wankhede Stadium, Mumbai"
                value={newMatch.venue}
                onChange={e => setNewMatch({ ...newMatch, venue: e.target.value })}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Match Type</label>
                <select
                  value={newMatch.match_type}
                  onChange={e => setNewMatch({ ...newMatch, match_type: e.target.value as any })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                >
                  <option value="league">League</option>
                  <option value="playoff">Playoff</option>
                  <option value="final">Final</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Season</label>
                <input
                  type="number"
                  value={newMatch.season}
                  onChange={e => setNewMatch({ ...newMatch, season: parseInt(e.target.value) })}
                  min="2008"
                  max="2030"
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Match'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
