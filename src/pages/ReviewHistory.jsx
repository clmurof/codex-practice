import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatWeekKey, getCurrentWeekKey } from '../utils/dateUtils';

export default function ReviewHistory({ navigate }) {
  const { reviews, goals } = useApp();
  const [selected, setSelected] = useState(null);
  const currentWeek = getCurrentWeekKey();

  const sorted = [...reviews].sort((a, b) => b.week.localeCompare(a.week));

  function getWeekGoals(week) {
    return goals.filter((g) => g.type === 'weekly' && g.period === week);
  }

  if (selected) {
    const review = reviews.find((r) => r.week === selected);
    const weekGoals = getWeekGoals(selected);
    return <ReviewDetail
      review={review}
      weekGoals={weekGoals}
      onBack={() => setSelected(null)}
    />;
  }

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-gray-900">振り返り履歴</h1>

      {sorted.length === 0 ? (
        <div className="card flex flex-col items-center py-12 text-gray-400">
          <svg className="w-10 h-10 mb-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M13 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v2l4-3-4-3v2zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" opacity="0.5"/>
          </svg>
          <p className="text-sm">振り返りの記録がありません</p>
          <p className="text-xs mt-1">ホームから今週の振り返りを記録しましょう</p>
          <button onClick={() => navigate('home')} className="btn-primary text-sm mt-4">
            ホームへ
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((review) => {
            const weekGoals = getWeekGoals(review.week);
            const avgProgress = weekGoals.length
              ? Math.round(weekGoals.reduce((s, g) => s + g.progress, 0) / weekGoals.length)
              : null;
            const isCurrent = review.week === currentWeek;

            return (
              <button
                key={review.week}
                onClick={() => setSelected(review.week)}
                className="card w-full text-left hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-800">{formatWeekKey(review.week)}</span>
                      {isCurrent && (
                        <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-medium">今週</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">
                      {weekGoals.length > 0 ? `週次目標 ${weekGoals.length}件` : '目標なし'}
                      {avgProgress != null && ` · 平均進捗 ${avgProgress}%`}
                    </p>
                    {review.goodThings && (
                      <p className="text-sm text-gray-600 mt-2 line-clamp-1">
                        <span className="text-gray-400">◎ </span>{review.goodThings}
                      </p>
                    )}
                  </div>
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="pb-20 md:pb-4" />
    </div>
  );
}

function ReviewDetail({ review, weekGoals, onBack }) {
  if (!review) {
    return (
      <div className="space-y-5">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-500">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
          戻る
        </button>
        <p className="text-gray-400 text-center py-10">振り返りが見つかりません</p>
      </div>
    );
  }

  const fields = [
    { label: 'よかったこと', value: review.goodThings, icon: '◎' },
    { label: 'できなかったこと', value: review.badThings, icon: '✕' },
    { label: 'その理由', value: review.reasons, icon: '?' },
    { label: '来週への一言', value: review.nextWeek, icon: '→' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900">{formatWeekKey(review.week)}</h1>
      </div>

      {weekGoals.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-700 mb-3">達成度サマリー</h3>
          <div className="space-y-2">
            {weekGoals.map((g) => (
              <div key={g.id} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-700 truncate">{g.title}</span>
                    <span className="text-xs font-medium text-indigo-600 ml-2">{g.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-400 rounded-full"
                      style={{ width: `${g.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {fields.map(({ label, value, icon }) => value && (
        <div key={label} className="card">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-gray-400 font-bold">{icon}</span>
            <h3 className="font-semibold text-gray-700">{label}</h3>
          </div>
          <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{value}</p>
        </div>
      ))}

      <div className="pb-20 md:pb-4" />
    </div>
  );
}
