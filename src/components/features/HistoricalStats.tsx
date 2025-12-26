import { IPL_TEAMS, YEARS } from '@/constants/iplData';
import { ChartDataPoint } from '@/types/ipl';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function HistoricalStats() {
  const chartData: ChartDataPoint[] = YEARS.map((year) => {
    const dataPoint: ChartDataPoint = { year };
    
    IPL_TEAMS.forEach((team) => {
      const yearStat = team.yearlyStats.find((s) => s.year.toString() === year);
      if (yearStat && yearStat.matches > 0) {
        dataPoint[team.shortName] = parseFloat(
          ((yearStat.wins / yearStat.matches) * 100).toFixed(1)
        );
      }
    });
    
    return dataPoint;
  });

  const colors = [
    '#004BA0', // MI
    '#FFCC00', // CSK
    '#EC1C24', // RCB
    '#3A225D', // KKR
    '#004C93', // DC
    '#FF822A', // SRH
    '#254AA5', // RR
    '#DD1F2D', // PBKS
    '#1C2841', // GT
    '#0D2149', // LSG
  ];

  return (
    <div className="stats-card p-6 animate-fade-in">
      <h2 className="text-xl font-bold mb-4 text-foreground">
        Historical Win Rate Trends (2021-2025)
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="year" tick={{ fill: 'hsl(var(--foreground))' }} />
          <YAxis tick={{ fill: 'hsl(var(--foreground))' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
            }}
          />
          <Legend />
          {IPL_TEAMS.map((team, index) => (
            <Line
              key={team.id}
              type="monotone"
              dataKey={team.shortName}
              stroke={colors[index]}
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
