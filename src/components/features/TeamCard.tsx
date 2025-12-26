import { TeamData } from '@/types/ipl';
import { Trophy, TrendingUp, Target } from 'lucide-react';

interface TeamCardProps {
  team: TeamData;
  rank?: number;
  predictionScore?: number;
}

export default function TeamCard({ team, rank, predictionScore }: TeamCardProps) {
  const recentFormAvg = team.recentForm.reduce((a, b) => a + b, 0) / team.recentForm.length;

  return (
    <div className="stats-card p-6 animate-slide-up hover:scale-105 transition-transform">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {rank && rank <= 3 && (
            <div className={`text-2xl ${rank === 1 ? 'animate-pulse' : ''}`}>
              {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
            </div>
          )}
          <div>
            <h3 className="font-bold text-lg text-foreground">{team.shortName}</h3>
            <p className="text-xs text-muted-foreground">{team.name}</p>
          </div>
        </div>
        {predictionScore && (
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">{predictionScore.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground">Win Chance</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Target className="w-3 h-3 text-blue-500" />
          </div>
          <p className="text-xs text-muted-foreground">Win Rate</p>
          <p className="text-lg font-bold text-foreground">{team.winRate.toFixed(1)}%</p>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Trophy className="w-3 h-3 text-yellow-500" />
          </div>
          <p className="text-xs text-muted-foreground">Titles</p>
          <p className="text-lg font-bold text-foreground">{team.championships}</p>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-green-500" />
          </div>
          <p className="text-xs text-muted-foreground">Form</p>
          <p className="text-lg font-bold text-foreground">{recentFormAvg.toFixed(0)}%</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Matches</span>
          <span className="font-semibold text-foreground">{team.totalMatches}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Wins</span>
          <span className="font-semibold text-green-600">{team.wins}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Losses</span>
          <span className="font-semibold text-red-600">{team.losses}</span>
        </div>
      </div>
    </div>
  );
}
