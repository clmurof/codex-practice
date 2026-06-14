export default function NavBar({ page, navigate }) {
  const items = [
    { id: 'home', label: 'ホーム', icon: HomeIcon },
    { id: 'goal-list', label: '目標一覧', icon: ListIcon },
    { id: 'review-history', label: '振り返り', icon: ClockIcon },
    { id: 'settings', label: '設定', icon: SettingsIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:relative md:border-t-0 md:border-r md:h-full md:w-20 md:flex-col md:pt-6">
      <ul className="flex md:flex-col">
        {items.map((item) => (
          <li key={item.id} className="flex-1 md:flex-none">
            <button
              onClick={() => navigate(item.id)}
              className={`w-full flex flex-col items-center gap-1 py-3 px-2 text-xs transition-colors ${
                page === item.id
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <item.icon active={page === item.id} />
              <span>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function HomeIcon({ active }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'fill-indigo-600' : 'fill-gray-400'}`} viewBox="0 0 24 24">
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  );
}

function ListIcon({ active }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'fill-indigo-600' : 'fill-gray-400'}`} viewBox="0 0 24 24">
      <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
    </svg>
  );
}

function ClockIcon({ active }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'fill-indigo-600' : 'fill-gray-400'}`} viewBox="0 0 24 24">
      <path d="M13 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v2l4-3-4-3v2zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
    </svg>
  );
}

function SettingsIcon({ active }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'fill-indigo-600' : 'fill-gray-400'}`} viewBox="0 0 24 24">
      <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96a7.01 7.01 0 0 0-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.487.487 0 0 0-.59.22L2.74 8.87a.47.47 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.47.47 0 0 0-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
    </svg>
  );
}
