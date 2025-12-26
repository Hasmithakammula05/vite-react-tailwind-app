import { Prediction } from '@/types/ipl';
import { getPredictionInsight } from '@/lib/predictions';
import { Crown, TrendingUp, Award, Target } from 'lucide-react';

interface PredictionSummaryProps {
  prediction: Prediction;
  rank: number;
}

export default function PredictionSummary({ prediction, rank }: PredictionSummaryProps) {
  const insight = getPredictionInsight(prediction);
  const isTopThree = rank <= 3;

  return (
    <div
      className={`stats-card p-6 animate-slide-up ${
        rank === 1 ? 'ring-2 ring-primary animate-pulse-glow' : ''
      }`}
      style={{ animationDelay: `${rank * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {rank === 1 && (
            <Crown className="w-8 h-8 text-yellow-500 animate-pulse" />
          )}
          {rank === 2 && <Award className="w-7 h-7 text-gray-400" />}
          {rank === 3 && <Award className="w-6 h-6 text-amber-600" />}
          {rank > 3 && (
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <span className="font-bold text-muted-foreground">#{rank}</span>
            </div>
          )}
          <div>
            <h3 className="font-bold text-lg text-foreground">{prediction.teamName}</h3>
            <p className="text-sm text-muted-foreground">{insight}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-primary">
            {prediction.probability.toFixed(1)}%
          </p>
          <p className="text-xs text-muted-foreground">Win Chance</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-center gap-1 mb-1">
            <Target className="w-3 h-3 text-blue-500" />
            <p className="text-xs text-muted-foreground">Historical</p>
          </div>
          <p className="text-sm font-bold text-foreground">
            {prediction.factors.historicalWinRate.toFixed(1)}%
          </p>
        </div>
        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-green-500" />
            <p className="text-xs text-muted-foreground">Recent Form</p>
          </div>
          <p className="text-sm font-bold text-foreground">
            {prediction.factors.recentForm.toFixed(1)}%
          </p>
        </div>
        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-center gap-1 mb-1">
            <Crown className="w-3 h-3 text-yellow-500" />
            <p className="text-xs text-muted-foreground">Championships</p>
          </div>
          <p className="text-sm font-bold text-foreground">
            {prediction.factors.championships.toFixed(1)}%
          </p>
        </div>
        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-center gap-1 mb-1">
            <Award className="w-3 h-3 text-purple-500" />
            <p className="text-xs text-muted-foreground">Consistency</p>
          </div>
          <p className="text-sm font-bold text-foreground">
            {prediction.factors.consistency.toFixed(1)}%
          </p>
        </div>
      </div>

      {isTopThree && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <p className="text-xs font-medium text-foreground">
              {rank === 1
                ? '🏆 Highest probability to win IPL 2026'
                : rank === 2
                ? '🥈 Strong championship contender'
                : '🥉 Dark horse with solid chances'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
