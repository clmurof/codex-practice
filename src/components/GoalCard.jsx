import CategoryBadge from './CategoryBadge';
import ProgressBar from './ProgressBar';
import { formatPeriod } from '../utils/dateUtils';

export default function GoalCard({ goal, onClick, onProgressClick, children }) {
  const hasCount = goal.totalCount != null && goal.totalCount > 0;

  return (
    <div
      className="card cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <CategoryBadge category={goal.category} />
            <span className="text-xs text-gray-400">
              {formatPeriod(goal.type, goal.period)}
            </span>
          </div>
          <h3 className="font-medium text-gray-800 text-sm leading-snug">{goal.title}</h3>
        </div>
        {goal.progress === 100 && (
          <span className="text-green-500 flex-shrink-0">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </span>
        )}
      </div>

      <div className="mb-1">
        <ProgressBar progress={goal.progress} size="md" />
      </div>

      {hasCount && (
        <p className="text-xs text-gray-500 mt-1">
          {goal.completedCount} / {goal.totalCount} 完了
        </p>
      )}

      {goal.memo && (
        <p className="text-xs text-gray-400 mt-2 line-clamp-2">{goal.memo}</p>
      )}

      {children}
    </div>
  );
}
