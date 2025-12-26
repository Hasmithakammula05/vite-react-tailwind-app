import { Prediction } from '@/types/ipl';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface PredictionChartProps {
  predictions: Prediction[];
}

export default function PredictionChart({ predictions }: PredictionChartProps) {
  const chartData = predictions.map((p) => ({
    team: p.teamName.split(' ').pop(), // Get last word (e.g., "Indians", "Kings")
    'Win Probability': parseFloat(p.probability.toFixed(2)),
    'Recent Form': parseFloat(p.factors.recentForm.toFixed(2)),
    'Historical Win Rate': parseFloat(p.factors.historicalWinRate.toFixed(2)),
  }));

  return (
    <div className="stats-card p-6 animate-fade-in">
      <h2 className="text-xl font-bold mb-4 text-foreground">
        IPL 2026 Winner Probability Analysis
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis
            dataKey="team"
            className="text-xs"
            tick={{ fill: 'hsl(var(--foreground))' }}
          />
          <YAxis tick={{ fill: 'hsl(var(--foreground))' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Bar dataKey="Win Probability" fill="#10b981" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Recent Form" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Historical Win Rate" fill="#f59e0b" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
