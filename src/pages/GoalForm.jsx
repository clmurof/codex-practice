import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getCurrentMonthKey, getCurrentWeekKey, getMonthOptions, getWeekOptions, formatMonthKey, formatWeekKey } from '../utils/dateUtils';

const DEFAULT_FORM = {
  title: '',
  category: 'work',
  type: 'monthly',
  period: getCurrentMonthKey(),
  parentId: '',
  progress: 0,
  completedCount: '',
  totalCount: '',
  memo: '',
};

export default function GoalForm({ navigate, goalId }) {
  const { goals, addGoal, updateGoal, deleteGoal } = useApp();
  const existing = goalId ? goals.find((g) => g.id === goalId) : null;

  const [form, setForm] = useState(() => {
    if (existing) {
      return {
        ...existing,
        completedCount: existing.completedCount ?? '',
        totalCount: existing.totalCount ?? '',
        parentId: existing.parentId ?? '',
      };
    }
    return DEFAULT_FORM;
  });

  const [errors, setErrors] = useState({});

  function set(field, value) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'type') {
        next.period = value === 'monthly' ? getCurrentMonthKey() : getCurrentWeekKey();
        if (value === 'monthly') next.parentId = '';
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = 'タイトルは必須です';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      title: form.title.trim(),
      category: form.category,
      type: form.type,
      period: form.period,
      parentId: form.parentId || null,
      progress: Number(form.progress),
      completedCount: form.completedCount !== '' ? Number(form.completedCount) : null,
      totalCount: form.totalCount !== '' ? Number(form.totalCount) : null,
      memo: form.memo,
    };

    if (existing) {
      updateGoal(existing.id, data);
    } else {
      addGoal(data);
    }
    navigate('goal-list');
  }

  function handleDelete() {
    if (confirm('この目標を削除しますか？関連する週次目標も削除されます。')) {
      deleteGoal(existing.id);
      navigate('goal-list');
    }
  }

  const monthlyGoals = goals.filter((g) => g.type === 'monthly');
  const monthOptions = getMonthOptions(12);
  const weekOptions = getWeekOptions(12);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('goal-list')}
          className="text-gray-500 hover:text-gray-700"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900">
          {existing ? '目標を編集' : '目標を追加'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card space-y-4">
          <div>
            <label className="label">タイトル <span className="text-red-500">*</span></label>
            <input
              className={`input ${errors.title ? 'border-red-400' : ''}`}
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="目標のタイトルを入力"
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">カテゴリ</label>
              <select className="input" value={form.category} onChange={(e) => set('category', e.target.value)}>
                <option value="work">仕事</option>
                <option value="personal">個人</option>
              </select>
            </div>
            <div>
              <label className="label">種別</label>
              <select className="input" value={form.type} onChange={(e) => set('type', e.target.value)}>
                <option value="monthly">月次</option>
                <option value="weekly">週次</option>
              </select>
            </div>
          </div>

          <div>
            <label className="label">対象期間</label>
            <select className="input" value={form.period} onChange={(e) => set('period', e.target.value)}>
              {(form.type === 'monthly' ? monthOptions : weekOptions).map((opt) => (
                <option key={opt} value={opt}>
                  {form.type === 'monthly' ? formatMonthKey(opt) : formatWeekKey(opt)}
                </option>
              ))}
            </select>
          </div>

          {form.type === 'weekly' && monthlyGoals.length > 0 && (
            <div>
              <label className="label">親目標（月次）</label>
              <select className="input" value={form.parentId} onChange={(e) => set('parentId', e.target.value)}>
                <option value="">紐づけなし</option>
                {monthlyGoals.map((g) => (
                  <option key={g.id} value={g.id}>{g.title}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="card space-y-4">
          <h2 className="font-semibold text-gray-700">進捗</h2>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">進捗率</label>
              <span className="text-indigo-600 font-semibold">{form.progress}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={form.progress}
              onChange={(e) => set('progress', e.target.value)}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">完了数</label>
              <input
                type="number"
                className="input"
                min="0"
                value={form.completedCount}
                onChange={(e) => set('completedCount', e.target.value)}
                placeholder="例: 2"
              />
            </div>
            <div>
              <label className="label">合計数</label>
              <input
                type="number"
                className="input"
                min="0"
                value={form.totalCount}
                onChange={(e) => set('totalCount', e.target.value)}
                placeholder="例: 3"
              />
            </div>
          </div>
          <p className="text-xs text-gray-400">「n / m 完了」形式で記録できます（任意）</p>
        </div>

        <div className="card">
          <label className="label">メモ</label>
          <textarea
            className="textarea"
            rows={4}
            value={form.memo}
            onChange={(e) => set('memo', e.target.value)}
            placeholder="今週やったこと・つまづいたことなど自由に記録"
          />
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn-primary flex-1">
            {existing ? '更新する' : '追加する'}
          </button>
          <button type="button" onClick={() => navigate('goal-list')} className="btn-secondary flex-1">
            キャンセル
          </button>
        </div>

        {existing && (
          <button
            type="button"
            onClick={handleDelete}
            className="btn-danger w-full"
          >
            この目標を削除する
          </button>
        )}

        <div className="pb-20 md:pb-4" />
      </form>
    </div>
  );
}
