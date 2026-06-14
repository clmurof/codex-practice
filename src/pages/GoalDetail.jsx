import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatPeriod } from '../utils/dateUtils';
import CategoryBadge from '../components/CategoryBadge';
import ProgressBar from '../components/ProgressBar';

export default function GoalDetail({ navigate, goalId }) {
  const { goals, updateGoal, deleteGoal } = useApp();
  const goal = goals.find((g) => g.id === goalId);

  const [progress, setProgress] = useState(goal?.progress ?? 0);
  const [completedCount, setCompletedCount] = useState(goal?.completedCount ?? '');
  const [totalCount, setTotalCount] = useState(goal?.totalCount ?? '');
  const [memo, setMemo] = useState(goal?.memo ?? '');
  const [saved, setSaved] = useState(false);

  if (!goal) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p>目標が見つかりません</p>
        <button onClick={() => navigate('goal-list')} className="btn-primary mt-4">
          一覧に戻る
        </button>
      </div>
    );
  }

  const parent = goal.parentId ? goals.find((g) => g.id === goal.parentId) : null;
  const children = goals.filter((g) => g.parentId === goal.id);

  function handleSave() {
    updateGoal(goal.id, {
      progress: Number(progress),
      completedCount: completedCount !== '' ? Number(completedCount) : null,
      totalCount: totalCount !== '' ? Number(totalCount) : null,
      memo,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleDelete() {
    if (confirm('この目標を削除しますか？')) {
      deleteGoal(goal.id);
      navigate('goal-list');
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('goal-list')} className="text-gray-500 hover:text-gray-700">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900 flex-1">目標の詳細</h1>
        <button
          onClick={() => navigate('goal-edit', { id: goal.id })}
          className="text-indigo-600 text-sm font-medium"
        >
          編集
        </button>
      </div>

      <div className="card space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <CategoryBadge category={goal.category} />
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            goal.type === 'monthly' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'
          }`}>
            {goal.type === 'monthly' ? '月次' : '週次'}
          </span>
          <span className="text-xs text-gray-400">{formatPeriod(goal.type, goal.period)}</span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900">{goal.title}</h2>
        {parent && (
          <p className="text-xs text-gray-400">
            親目標: <button
              className="text-indigo-500 hover:underline"
              onClick={() => navigate('goal-detail', { id: parent.id })}
            >
              {parent.title}
            </button>
          </p>
        )}
      </div>

      <div className="card space-y-4">
        <h3 className="font-semibold text-gray-700">進捗を更新</h3>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="label mb-0">進捗率</label>
            <span className="text-indigo-600 font-bold text-lg">{progress}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="5"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
          <ProgressBar progress={Number(progress)} size="lg" showLabel={false} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">完了数</label>
            <input
              type="number"
              className="input"
              min="0"
              value={completedCount}
              onChange={(e) => setCompletedCount(e.target.value)}
              placeholder="例: 2"
            />
          </div>
          <div>
            <label className="label">合計数</label>
            <input
              type="number"
              className="input"
              min="0"
              value={totalCount}
              onChange={(e) => setTotalCount(e.target.value)}
              placeholder="例: 3"
            />
          </div>
        </div>

        {completedCount !== '' && totalCount !== '' && Number(totalCount) > 0 && (
          <p className="text-sm text-center text-gray-600 font-medium">
            {completedCount} / {totalCount} 完了
          </p>
        )}
      </div>

      <div className="card">
        <label className="label">メモ</label>
        <textarea
          className="textarea"
          rows={5}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="今週やったこと・つまづいたことなど自由に記録"
        />
      </div>

      <button
        onClick={handleSave}
        className={`w-full py-3 rounded-xl font-semibold text-white transition-colors ${
          saved ? 'bg-green-500' : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {saved ? '保存しました！' : '進捗を保存'}
      </button>

      {children.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-3">関連する週次目標</h3>
          <div className="space-y-2">
            {children.map((child) => (
              <button
                key={child.id}
                onClick={() => navigate('goal-detail', { id: child.id })}
                className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{child.title}</span>
                  <span className="text-xs text-indigo-600 font-medium">{child.progress}%</span>
                </div>
                <ProgressBar progress={child.progress} size="sm" showLabel={false} />
              </button>
            ))}
          </div>
        </div>
      )}

      <button onClick={handleDelete} className="btn-danger w-full">
        この目標を削除する
      </button>

      <div className="pb-20 md:pb-4" />
    </div>
  );
}
