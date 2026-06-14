import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { getCurrentMonthKey, getCurrentWeekKey, formatMonthKey, formatWeekKey } from '../utils/dateUtils';
import { exportAllData } from '../utils/storage';
import { isBackupNeeded } from '../utils/dateUtils';
import CategoryFilter from '../components/CategoryFilter';
import GoalCard from '../components/GoalCard';
import BackupAlert from '../components/BackupAlert';

export default function Home({ navigate }) {
  const { goals, reviews, settings, upsertReview, updateSettings } = useApp();
  const [category, setCategory] = useState('all');

  const currentMonth = getCurrentMonthKey();
  const currentWeek = getCurrentWeekKey();

  const monthGoals = useMemo(() =>
    goals.filter((g) =>
      g.type === 'monthly' &&
      g.period === currentMonth &&
      (category === 'all' || g.category === category)
    ), [goals, currentMonth, category]);

  const weekGoals = useMemo(() =>
    goals.filter((g) =>
      g.type === 'weekly' &&
      g.period === currentWeek &&
      (category === 'all' || g.category === category)
    ), [goals, currentWeek, category]);

  const currentReview = reviews.find((r) => r.week === currentWeek) || {
    week: currentWeek,
    goodThings: '',
    badThings: '',
    reasons: '',
    nextWeek: '',
  };

  const [reviewForm, setReviewForm] = useState(currentReview);

  function handleReviewChange(field, value) {
    setReviewForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleReviewSave() {
    upsertReview(reviewForm);
    alert('振り返りを保存しました');
  }

  function handleExport() {
    const { goals: g, reviews: r, settings: s } = { goals, reviews, settings };
    exportAllData(g, r, s);
    updateSettings({ lastExportAt: new Date().toISOString() });
  }

  const showBackupAlert = isBackupNeeded(settings.lastExportAt);

  const avgMonthProgress = monthGoals.length
    ? Math.round(monthGoals.reduce((sum, g) => sum + g.progress, 0) / monthGoals.length)
    : 0;
  const avgWeekProgress = weekGoals.length
    ? Math.round(weekGoals.reduce((sum, g) => sum + g.progress, 0) / weekGoals.length)
    : 0;

  return (
    <div className="space-y-5">
      {showBackupAlert && (
        <BackupAlert onExport={handleExport} />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">ダッシュボード</h1>
          <p className="text-sm text-gray-500">{formatMonthKey(currentMonth)} / {formatWeekKey(currentWeek)}</p>
        </div>
        <button
          onClick={() => navigate('goal-create')}
          className="btn-primary text-sm flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          目標追加
        </button>
      </div>

      <CategoryFilter value={category} onChange={setCategory} />

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-700">今月の目標</h2>
          {monthGoals.length > 0 && (
            <span className="text-sm text-gray-500">平均 {avgMonthProgress}%</span>
          )}
        </div>
        {monthGoals.length === 0 ? (
          <EmptyState
            message="今月の目標がありません"
            action={() => navigate('goal-create')}
          />
        ) : (
          <div className="space-y-3">
            {monthGoals.map((g) => (
              <GoalCard
                key={g.id}
                goal={g}
                onClick={() => navigate('goal-detail', { id: g.id })}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-700">今週の目標</h2>
          {weekGoals.length > 0 && (
            <span className="text-sm text-gray-500">平均 {avgWeekProgress}%</span>
          )}
        </div>
        {weekGoals.length === 0 ? (
          <EmptyState
            message="今週の目標がありません"
            action={() => navigate('goal-create')}
          />
        ) : (
          <div className="space-y-3">
            {weekGoals.map((g) => (
              <GoalCard
                key={g.id}
                goal={g}
                onClick={() => navigate('goal-detail', { id: g.id })}
              />
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-700">今週の振り返り</h2>
          <span className="text-xs text-gray-400">{formatWeekKey(currentWeek)}</span>
        </div>

        {weekGoals.length > 0 && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs font-medium text-gray-500 mb-2">今週の達成度サマリー</p>
            <div className="space-y-1.5">
              {weekGoals.map((g) => (
                <div key={g.id} className="flex items-center gap-2">
                  <span className="text-xs text-gray-600 flex-1 truncate">{g.title}</span>
                  <span className="text-xs font-medium text-indigo-600">{g.progress}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          <ReviewField
            label="よかったこと"
            value={reviewForm.goodThings}
            onChange={(v) => handleReviewChange('goodThings', v)}
            placeholder="今週うまくいったこと、達成できたことを書いてください"
          />
          <ReviewField
            label="できなかったこと"
            value={reviewForm.badThings}
            onChange={(v) => handleReviewChange('badThings', v)}
            placeholder="達成できなかったこと、課題を書いてください"
          />
          <ReviewField
            label="その理由"
            value={reviewForm.reasons}
            onChange={(v) => handleReviewChange('reasons', v)}
            placeholder="できなかった理由・背景を分析してください"
          />
          <ReviewField
            label="来週への一言"
            value={reviewForm.nextWeek}
            onChange={(v) => handleReviewChange('nextWeek', v)}
            placeholder="来週に向けての意気込み・目標を書いてください"
          />
          <button onClick={handleReviewSave} className="btn-primary w-full">
            振り返りを保存
          </button>
        </div>
      </section>

      <div className="pb-20 md:pb-4" />
    </div>
  );
}

function ReviewField({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="label">{label}</label>
      <textarea
        className="textarea"
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function EmptyState({ message, action }) {
  return (
    <div className="card flex flex-col items-center py-8 text-gray-400">
      <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" opacity="0.3"/>
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
      </svg>
      <p className="text-sm mb-3">{message}</p>
      <button onClick={action} className="btn-primary text-sm">
        目標を追加する
      </button>
    </div>
  );
}
