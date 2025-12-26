import { useState, useEffect } from 'react';
import { Match } from '@/types/match';
import { MatchAPI } from '@/lib/matchApi';
import LiveMatchCard from '@/components/features/LiveMatchCard';
import MatchAdmin from '@/components/features/MatchAdmin';
import { Activity, Clock, CheckCircle, Settings } from 'lucide-react';

const POLLING_INTERVAL = 10000; // 10 seconds

export default function LiveTracking() {
  const [liveMatches, setLiveMatches] = useState<Match[]>([]);
  const [scheduledMatches, setScheduledMatches] = useState<Match[]>([]);
  const [completedMatches, setCompletedMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);

  const fetchMatches = async () => {
    try {
      const [live, scheduled, completed] = await Promise.all([
        MatchAPI.getLiveMatches(),
        MatchAPI.getMatches('scheduled'),
        MatchAPI.getCompletedMatches(10),
      ]);

      setLiveMatches(live);
      setScheduledMatches(scheduled);
      setCompletedMatches(completed);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching matches:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();

    // Poll for updates
    const interval = setInterval(fetchMatches, POLLING_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  const handleMatchCreated = () => {
    fetchMatches();
    setShowAdmin(false);
  };

  const handleMatchUpdated = () => {
    fetchMatches();
    setEditingMatch(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-primary animate-pulse mx-auto mb-4" />
          <p className="text-muted-foreground">Loading matches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Live Match Tracking</h1>
            <p className="text-muted-foreground">
              Real-time IPL 2026 match updates and scores
            </p>
          </div>
          <button
            onClick={() => setShowAdmin(!showAdmin)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            <Settings className="w-4 h-4" />
            {showAdmin ? 'Hide Admin' : 'Show Admin'}
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 text-destructive rounded-lg">
            {error}
          </div>
        )}

        {/* Admin Panel */}
        {showAdmin && (
          <div className="mb-8">
            <MatchAdmin
              onMatchCreated={handleMatchCreated}
              onMatchUpdated={handleMatchUpdated}
              editMatch={editingMatch}
              onCancelEdit={() => setEditingMatch(null)}
            />
          </div>
        )}

        {/* Live Matches */}
        {liveMatches.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <span className="text-sm font-bold">LIVE NOW</span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {liveMatches.length} {liveMatches.length === 1 ? 'Match' : 'Matches'} in Progress
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {liveMatches.map(match => (
                <div key={match.id}>
                  <LiveMatchCard match={match} />
                  {showAdmin && (
                    <button
                      onClick={() => setEditingMatch(match)}
                      className="mt-2 w-full text-sm text-primary hover:underline"
                    >
                      Edit Score
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Scheduled Matches */}
        {scheduledMatches.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-blue-500" />
              <h2 className="text-2xl font-bold text-foreground">Upcoming Matches</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {scheduledMatches.map(match => (
                <div key={match.id}>
                  <LiveMatchCard match={match} />
                  {showAdmin && (
                    <button
                      onClick={() => setEditingMatch(match)}
                      className="mt-2 w-full text-sm text-primary hover:underline"
                    >
                      Edit Match
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Completed Matches */}
        {completedMatches.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <h2 className="text-2xl font-bold text-foreground">Recent Results</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {completedMatches.map(match => (
                <LiveMatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {liveMatches.length === 0 && scheduledMatches.length === 0 && completedMatches.length === 0 && (
          <div className="stats-card p-12 text-center">
            <Activity className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-foreground mb-2">No Matches Found</h3>
            <p className="text-muted-foreground mb-6">
              {showAdmin 
                ? 'Use the admin panel above to create a new match'
                : 'Check back later for live match updates'
              }
            </p>
          </div>
        )}

        {/* Auto-refresh indicator */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Auto-refreshing every 10 seconds
          </div>
        </div>
      </div>
    </div>
  );
}
