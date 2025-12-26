import { Match } from '@/types/match';
import { Activity, MapPin, Calendar, Trophy } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface LiveMatchCardProps {
  match: Match;
}

export default function LiveMatchCard({ match }: LiveMatchCardProps) {
  const isLive = match.status === 'live';
  const isCompleted = match.status === 'completed';
  const isScheduled = match.status === 'scheduled';

  const formatScore = (score?: number, wickets?: number, overs?: number) => {
    if (score === undefined) return 'Yet to bat';
    return `${score}/${wickets || 0} (${overs || 0} ov)`;
  };

  const team1IsWinner = match.winner_id === match.team1_id;
  const team2IsWinner = match.winner_id === match.team2_id;

  return (
    <div
      className={`stats-card p-6 animate-slide-up ${
        isLive ? 'ring-2 ring-red-500 animate-pulse-glow' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {isLive && (
            <div className="flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              LIVE
            </div>
          )}
          {isCompleted && (
            <div className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-bold">
              COMPLETED
            </div>
          )}
          {isScheduled && (
            <div className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-xs font-bold">
              SCHEDULED
            </div>
          )}
          <span className="text-xs text-muted-foreground uppercase font-semibold">
            {match.match_type}
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(match.match_date), { addSuffix: true })}
        </div>
      </div>

      {/* Teams and Scores */}
      <div className="space-y-4">
        {/* Team 1 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {team1IsWinner && <Trophy className="w-5 h-5 text-yellow-500" />}
            <div>
              <h3 className={`font-bold ${team1IsWinner ? 'text-primary' : 'text-foreground'}`}>
                {match.team1_name}
              </h3>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-lg font-bold ${team1IsWinner ? 'text-primary' : 'text-foreground'}`}>
              {formatScore(match.team1_score, match.team1_wickets, match.team1_overs)}
            </p>
          </div>
        </div>

        {/* VS Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground font-semibold">VS</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Team 2 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {team2IsWinner && <Trophy className="w-5 h-5 text-yellow-500" />}
            <div>
              <h3 className={`font-bold ${team2IsWinner ? 'text-primary' : 'text-foreground'}`}>
                {match.team2_name}
              </h3>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-lg font-bold ${team2IsWinner ? 'text-primary' : 'text-foreground'}`}>
              {formatScore(match.team2_score, match.team2_wickets, match.team2_overs)}
            </p>
          </div>
        </div>
      </div>

      {/* Match Info */}
      <div className="mt-4 pt-4 border-t border-border space-y-2">
        {match.venue && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>{match.venue}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>{new Date(match.match_date).toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </div>
      </div>

      {/* Result Description */}
      {isCompleted && match.result_description && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-start gap-2">
            <Activity className="w-4 h-4 text-primary mt-0.5" />
            <p className="text-sm font-medium text-foreground">
              {match.result_description}
            </p>
          </div>
        </div>
      )}

      {/* Last Updated */}
      {isLive && (
        <div className="mt-4 text-xs text-muted-foreground text-center">
          Last updated: {formatDistanceToNow(new Date(match.updated_at), { addSuffix: true })}
        </div>
      )}
    </div>
  );
}
