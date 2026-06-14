import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { formatPeriod } from '../utils/dateUtils';
import CategoryFilter from '../components/CategoryFilter';
import GoalCard from '../components/GoalCard';
import ProgressBar from '../components/ProgressBar';

export default function GoalList({ navigate }) {
  const { goals } = useApp();
  const [category, setCategory] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const filtered = useMemo(() => {
    return goals.filter((g) => {
      const catOk = category === 'all' || g.category === category;
      const typeOk = typeFilter === 'all' || g.type === typeFilter;
      return catOk && typeOk;
    });
  }, [goals, category, typeFilter]);

  const monthlyGoals = filtered.filter((g) => g.type === 'monthly');
  const weeklyGoals = filtered.filter((g) => g.type === 'weekly');

  function getChildren(parentId) {
    return goals.filter((g) => g.parentId === parentId);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">目標一覧</h1>
        <button
          onClick={() => navigate('goal-create')}
          className="btn-primary text-sm flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          追加
        </button>
      </div>

      <CategoryFilter value={category} onChange={setCategory} />

      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
        {[
          { value: 'all', label: 'すべて' },
          { value: 'monthly', label: '月次' },
          { value: 'weekly', label: '週次' },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => setTypeFilter(opt.value)}
            className={`flex-1 text-sm py-1.5 px-3 rounded-md font-medium transition-colors ${
              typeFilter === opt.value
                ? 'bg-white text-gray-800 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card flex flex-col items-center py-12 text-gray-400">
          <p className="text-sm">目標がありません</p>
          <button onClick={() => navigate('goal-create')} className="btn-primary text-sm mt-3">
            目標を追加する
          </button>
        </div>
      )}

      {(typeFilter === 'all' || typeFilter === 'monthly') && monthlyGoals.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">月次目標</h2>
          <div className="space-y-3">
            {monthlyGoals.map((g) => (
              <div key={g.id}>
                <GoalCard
                  goal={g}
                  onClick={() => navigate('goal-detail', { id: g.id })}
                />
                {getChildren(g.id).length > 0 && (
                  <div className="ml-4 mt-2 space-y-2 border-l-2 border-indigo-100 pl-3">
                    {getChildren(g.id)
                      .filter((c) => category === 'all' || c.category === category)
                      .map((child) => (
                        <div
                          key={child.id}
                          className="card cursor-pointer hover:shadow-md transition-shadow"
                          onClick={() => navigate('goal-detail', { id: child.id })}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-indigo-400">週次</span>
                            <span className="text-xs text-gray-400">{formatPeriod(child.type, child.period)}</span>
                          </div>
                          <p className="text-sm font-medium text-gray-700 mb-2">{child.title}</p>
                          <ProgressBar progress={child.progress} size="sm" />
                        </div>
                      ))
                    }
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {(typeFilter === 'all' || typeFilter === 'weekly') && weeklyGoals.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">週次目標</h2>
          <div className="space-y-3">
            {weeklyGoals
              .filter((g) => typeFilter === 'weekly' || !g.parentId)
              .map((g) => (
                <GoalCard
                  key={g.id}
                  goal={g}
                  onClick={() => navigate('goal-detail', { id: g.id })}
                />
              ))}
          </div>
        </section>
      )}

      <div className="pb-20 md:pb-4" />
    </div>
  );
}
