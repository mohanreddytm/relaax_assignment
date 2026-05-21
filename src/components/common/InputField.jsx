export default function InputField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  optional = false,
  disabled = false,
  className = '',
  inputClassName = '',
  rightElement,
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="text-xs font-semibold text-gray-700">
          {label}
          {optional && (
            <span className="font-normal text-gray-500"> (Optional)</span>
          )}
        </label>
      )}
      <div className="relative">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={[
            'w-full h-10 px-3 text-sm text-gray-900 placeholder:text-gray-400',
            'border border-gray-300 rounded-lg bg-white',
            'transition-colors duration-200',
            'focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500',
            'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
            rightElement ? 'pr-20' : '',
            inputClassName,
          ]
            .filter(Boolean)
            .join(' ')}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-1">
            {rightElement}
          </div>
        )}
      </div>
    </div>
  );
}
