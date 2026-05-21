const variants = {
  primary:
    'bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500 border-transparent',
  secondary:
    'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 focus-visible:ring-gray-400',
  outline:
    'bg-white text-blue-600 border-blue-500 hover:bg-blue-50 focus-visible:ring-blue-400',
  ghost:
    'bg-transparent text-blue-600 border-transparent hover:text-blue-700 hover:bg-blue-50 focus-visible:ring-blue-400',
  upgrade:
    'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent hover:from-amber-600 hover:to-orange-600 focus-visible:ring-amber-400 shadow-sm',
  link: 'bg-transparent text-blue-600 border-transparent hover:text-blue-700 p-0 h-auto font-medium',
};

const sizes = {
  sm: 'h-8 px-3 text-xs rounded-md gap-1.5',
  md: 'h-9 px-4 text-sm rounded-lg gap-2',
  lg: 'h-10 px-5 text-sm rounded-lg gap-2',
  xl: 'h-11 px-6 text-sm rounded-lg gap-2',
  full: 'h-11 w-full text-sm rounded-lg gap-2',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  onClick,
  ...props
}) {
  const sizeClass = size === 'full' ? sizes.full : sizes[size] || sizes.md;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={[
        'inline-flex items-center justify-center font-medium border transition-colors duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant] || variants.primary,
        sizeClass,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
      )}
      {children}
      {Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
      )}
    </button>
  );
}
