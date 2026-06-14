import { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { exportAllData, readImportFile } from '../utils/storage';

export default function Settings() {
  const { goals, reviews, settings, updateSettings, importData } = useApp();
  const fileRef = useRef(null);
  const [importStatus, setImportStatus] = useState(null);

  function handleExport() {
    exportAllData(goals, reviews, settings);
    updateSettings({ lastExportAt: new Date().toISOString() });
    setImportStatus({ type: 'success', message: 'エクスポートしました' });
    setTimeout(() => setImportStatus(null), 3000);
  }

  async function handleImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await readImportFile(file);
      if (confirm(`データをインポートします。現在のデータは上書きされます。\n目標: ${data.goals.length}件 / 振り返り: ${data.reviews.length}件\n\n続けますか？`)) {
        importData(data);
        setImportStatus({ type: 'success', message: 'インポートが完了しました' });
      }
    } catch (err) {
      setImportStatus({ type: 'error', message: err.message });
    }
    e.target.value = '';
    setTimeout(() => setImportStatus(null), 4000);
  }

  const lastExport = settings.lastExportAt
    ? new Date(settings.lastExportAt).toLocaleDateString('ja-JP', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      })
    : null;

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-bold text-gray-900">設定 / データ管理</h1>

      {importStatus && (
        <div className={`p-4 rounded-xl text-sm font-medium ${
          importStatus.type === 'success'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {importStatus.message}
        </div>
      )}

      <div className="card space-y-4">
        <h2 className="font-semibold text-gray-700">データのエクスポート</h2>
        <p className="text-sm text-gray-500">
          すべての目標・振り返りデータをJSONファイルとして保存します。
          定期的なバックアップをお勧めします。
        </p>
        {lastExport && (
          <p className="text-xs text-gray-400">前回のエクスポート: {lastExport}</p>
        )}
        <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 space-y-1">
          <p>・目標: {goals.length}件</p>
          <p>・振り返り: {reviews.length}件</p>
        </div>
        <button onClick={handleExport} className="btn-primary w-full flex items-center justify-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
          </svg>
          JSONでエクスポート
        </button>
      </div>

      <div className="card space-y-4">
        <h2 className="font-semibold text-gray-700">データのインポート</h2>
        <p className="text-sm text-gray-500">
          エクスポートしたJSONファイルを読み込み、データを復元します。
          現在のデータはすべて上書きされます。
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-700">
          注意: インポートすると現在のデータが失われます。事前にエクスポートしておくことをお勧めします。
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleImport}
        />
        <button
          onClick={() => fileRef.current?.click()}
          className="btn-secondary w-full flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z" />
          </svg>
          JSONファイルをインポート
        </button>
      </div>

      <div className="card space-y-3">
        <h2 className="font-semibold text-gray-700">データ消失リスクについて</h2>
        <div className="text-sm text-gray-500 space-y-2">
          <p>以下の操作によりデータが消える可能性があります:</p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>ブラウザの「閲覧データ削除」「サイトデータ削除」の実行</li>
            <li>ブラウザの再インストール</li>
            <li>iOSのSafariで7日以上サイトを開かなかった場合</li>
          </ul>
          <p className="text-xs text-gray-400 mt-3">
            定期的にエクスポートしてデータを保護してください。
          </p>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-700 mb-3">このアプリについて</h2>
        <div className="text-xs text-gray-400 space-y-1">
          <p>目標管理ツール</p>
          <p>データはブラウザのlocalStorageに保存されます</p>
          <p>ログイン不要・バックエンド不要</p>
        </div>
      </div>

      <div className="pb-20 md:pb-4" />
    </div>
  );
}
