import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import GoalList from './pages/GoalList';
import GoalForm from './pages/GoalForm';
import GoalDetail from './pages/GoalDetail';
import ReviewHistory from './pages/ReviewHistory';
import Settings from './pages/Settings';

function AppShell() {
  const [route, setRoute] = useState({ page: 'home', params: {} });

  function navigate(page, params = {}) {
    setRoute({ page, params });
    window.scrollTo(0, 0);
  }

  const { page, params } = route;

  function renderPage() {
    switch (page) {
      case 'home':
        return <Home navigate={navigate} />;
      case 'goal-list':
        return <GoalList navigate={navigate} />;
      case 'goal-create':
        return <GoalForm navigate={navigate} />;
      case 'goal-edit':
        return <GoalForm navigate={navigate} goalId={params.id} />;
      case 'goal-detail':
        return <GoalDetail navigate={navigate} goalId={params.id} />;
      case 'review-history':
        return <ReviewHistory navigate={navigate} />;
      case 'settings':
        return <Settings />;
      default:
        return <Home navigate={navigate} />;
    }
  }

  const navPage = ['home', 'goal-list', 'review-history', 'settings'].includes(page)
    ? page
    : page.startsWith('goal') ? 'goal-list' : 'home';

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 sticky top-0 z-40">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2"
        >
          <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 text-sm">目標管理</span>
        </button>
      </header>

      <div className="flex flex-1">
        <main className="flex-1 px-4 py-5 max-w-2xl mx-auto w-full">
          {renderPage()}
        </main>
      </div>

      <NavBar page={navPage} navigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
