import { clsx } from 'clsx';

/**
 * QuantitySelector
 * Tampilan: [−]  1  [+]
 */
export default function QuantitySelector({ value = 1, min = 1, max, onChange, className }) {
  const decrement = () => {
    if (value > min) onChange(value - 1);
  };

  const increment = () => {
    if (max === undefined || value < max) onChange(value + 1);
  };

  return (
    <div
      className={clsx('inline-flex items-center border border-neutral-700 rounded-full overflow-hidden', className)}
      style={{ background: '#0f1f1c' }}
    >
      <button
        type="button"
        onClick={decrement}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="w-10 h-10 flex items-center justify-center text-neutral-100 text-lg hover:bg-primary-700 transition-colors disabled:opacity-30"
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
      >
        −
      </button>
      <span
        className="w-10 text-center text-neutral-100 text-base select-none"
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={increment}
        disabled={max !== undefined && value >= max}
        aria-label="Increase quantity"
        className="w-10 h-10 flex items-center justify-center text-neutral-100 text-lg hover:bg-primary-700 transition-colors disabled:opacity-30"
        style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
      >
        +
      </button>
    </div>
  );
}
