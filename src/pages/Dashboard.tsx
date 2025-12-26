import { useMemo } from 'react';
import { IPL_TEAMS } from '@/constants/iplData';
import { calculatePredictions, getTopPredictions } from '@/lib/predictions';
import TeamCard from '@/components/features/TeamCard';
import PredictionChart from '@/components/features/PredictionChart';
import HistoricalStats from '@/components/features/HistoricalStats';
import PredictionSummary from '@/components/features/PredictionSummary';
import { BarChart3, TrendingUp, Trophy } from 'lucide-react';

export default function Dashboard() {
  const predictions = useMemo(() => calculatePredictions(IPL_TEAMS), []);
  const topPredictions = useMemo(() => getTopPredictions(predictions, 5), [predictions]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="stats-card p-6 text-center animate-fade-in">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-primary/10 rounded-full">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground">10</p>
            <p className="text-sm text-muted-foreground">Active Teams</p>
          </div>
          <div className="stats-card p-6 text-center animate-fade-in animate-delay-100">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-blue-500/10 rounded-full">
                <BarChart3 className="w-6 h-6 text-blue-500" />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground">2,068</p>
            <p className="text-sm text-muted-foreground">Total Matches Analyzed</p>
          </div>
          <div className="stats-card p-6 text-center animate-fade-in animate-delay-200">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-green-500/10 rounded-full">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground">2008-2025</p>
            <p className="text-sm text-muted-foreground">Years of Data</p>
          </div>
        </div>

        {/* Top Predictions */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">
              IPL 2026 Winner Predictions
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {topPredictions.map((prediction, index) => (
              <PredictionSummary
                key={prediction.teamId}
                prediction={prediction}
                rank={index + 1}
              />
            ))}
          </div>
        </section>

        {/* Charts */}
        <section className="mb-12">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <PredictionChart predictions={predictions} />
            <HistoricalStats />
          </div>
        </section>

        {/* All Teams */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <BarChart3 className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">All Teams Overview</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {IPL_TEAMS.map((team, index) => {
              const prediction = predictions.find((p) => p.teamId === team.id);
              return (
                <TeamCard
                  key={team.id}
                  team={team}
                  rank={predictions.findIndex((p) => p.teamId === team.id) + 1}
                  predictionScore={prediction?.probability}
                />
              );
            })}
          </div>
        </section>

        {/* Methodology */}
        <section className="mt-12">
          <div className="stats-card p-8">
            <h2 className="text-xl font-bold mb-4 text-foreground">
              Prediction Methodology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Historical Win Rate (30%)
                </h3>
                <p className="text-sm text-muted-foreground">
                  Overall performance across all IPL seasons from 2008-2025
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Recent Form (40%)
                </h3>
                <p className="text-sm text-muted-foreground">
                  Weighted average of last 3 years with higher emphasis on recent performance
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Championships (15%)
                </h3>
                <p className="text-sm text-muted-foreground">
                  Number of IPL titles won, indicating championship-winning experience
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Consistency (15%)
                </h3>
                <p className="text-sm text-muted-foreground">
                  Low variance in performance indicates stable and reliable team strength
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
