export default function ProgressBar({ progress = 0, size = 'md', showLabel = true }) {
  const clamped = Math.max(0, Math.min(100, progress));
  const color =
    clamped >= 80 ? 'bg-green-500' :
    clamped >= 50 ? 'bg-indigo-500' :
    clamped >= 20 ? 'bg-amber-400' : 'bg-gray-300';

  const height = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';

  return (
    <div className="flex items-center gap-2">
      <div className={`flex-1 bg-gray-100 rounded-full ${height} overflow-hidden`}>
        <div
          className={`${color} ${height} rounded-full transition-all duration-300`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-gray-500 w-8 text-right">{clamped}%</span>
      )}
    </div>
  );
}
