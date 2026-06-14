export default function CategoryFilter({ value, onChange }) {
  const options = [
    { value: 'all', label: 'すべて' },
    { value: 'work', label: '仕事' },
    { value: 'personal', label: '個人' },
  ];

  return (
    <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`flex-1 text-sm py-1.5 px-3 rounded-md font-medium transition-colors ${
            value === opt.value
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
