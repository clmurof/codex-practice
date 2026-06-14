export default function CategoryBadge({ category }) {
  const isWork = category === 'work';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
      isWork
        ? 'bg-blue-100 text-blue-700'
        : 'bg-green-100 text-green-700'
    }`}>
      {isWork ? '仕事' : '個人'}
    </span>
  );
}
