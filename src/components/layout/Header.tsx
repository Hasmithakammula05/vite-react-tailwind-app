import { Trophy, TrendingUp, Activity } from 'lucide-react';

type Page = 'dashboard' | 'live';

interface HeaderProps {
  currentPage?: Page;
  onNavigate?: (page: Page) => void;
}

export default function Header({ currentPage = 'dashboard', onNavigate }: HeaderProps) {
  return (
    <header className="cricket-gradient animate-gradient-shift sticky top-0 z-50 border-b border-white/10 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="trophy-gradient p-3 rounded-full shadow-lg">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white glow-text">
                IPL 2026 Prediction
              </h1>
              <p className="text-sm text-white/70 mt-0.5">
                AI-Powered Cricket Analytics Dashboard
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate?.('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm transition-all ${
                currentPage === 'dashboard'
                  ? 'bg-white text-primary'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Predictions</span>
            </button>
            <button
              onClick={() => onNavigate?.('live')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm transition-all ${
                currentPage === 'live'
                  ? 'bg-white text-primary'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span className="text-sm font-medium">Live Tracking</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
