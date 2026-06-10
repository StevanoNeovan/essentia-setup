import { clsx } from 'clsx';

/**
 * Input
 * Background: primary-800, border: neutral-700 idle / primary-300 focus
 */
export default function Input({
  label,
  placeholder,
  type = 'text',
  error,
  value,
  onChange,
  disabled = false,
  className,
  ...props
}) {
  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      {label && (
        <label
          className="text-neutral-400 text-sm"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={clsx(
          'w-full rounded-md px-4 py-3 text-neutral-100 text-base',
          'bg-primary-800 border border-neutral-700',
          'focus:outline-none focus:border-primary-300',
          'placeholder:text-neutral-600',
          'transition-colors duration-200',
          disabled && 'opacity-50 cursor-not-allowed',
          error && 'border-red-10'
        )}
        style={{
          fontFamily: 'Inter, sans-serif',
          background: '#0f1f1c',
          borderColor: error ? '#fb3748' : undefined,
        }}
        {...props}
      />
      {error && (
        <span
          className="text-xs"
          style={{ color: '#fb3748', fontFamily: 'Inter, sans-serif' }}
        >
          {error}
        </span>
      )}
    </div>
  );
}
