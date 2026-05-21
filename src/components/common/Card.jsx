export default function Card({ children, className = '', padding = 'p-6' }) {
  return (
    <div
      className={[
        'bg-white border border-gray-200 rounded-xl shadow-card',
        padding,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}
