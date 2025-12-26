import { useState } from 'react';
import Header from '@/components/layout/Header';
import Dashboard from '@/pages/Dashboard';
import LiveTracking from '@/pages/LiveTracking';

type Page = 'dashboard' | 'live';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  return (
    <div className="min-h-screen">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {currentPage === 'dashboard' ? <Dashboard /> : <LiveTracking />}
    </div>
  );
}

export default App;
