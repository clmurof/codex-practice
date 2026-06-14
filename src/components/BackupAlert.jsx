import { useState } from 'react';

export default function BackupAlert({ onExport, onDismiss }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  function handleDismiss() {
    setDismissed(true);
    onDismiss?.();
  }

  function handleExport() {
    onExport();
    setDismissed(true);
  }

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
      <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
      </svg>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-amber-800">バックアップをお勧めします</p>
        <p className="text-xs text-amber-600 mt-0.5">前回のエクスポートから7日以上経過しています。データをバックアップしてください。</p>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={handleExport}
          className="text-xs bg-amber-500 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-amber-600 transition-colors"
        >
          エクスポート
        </button>
        <button
          onClick={handleDismiss}
          className="text-xs text-amber-600 hover:text-amber-800 px-2 py-1.5"
        >
          閉じる
        </button>
      </div>
    </div>
  );
}
