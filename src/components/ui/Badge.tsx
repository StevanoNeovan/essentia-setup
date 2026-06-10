import { clsx } from 'clsx';

const statusColorMap = {
  completed: 'bg-[rgba(31,193,107,0.2)] text-[#1fc16b]',
  pending:   'bg-[rgba(234,197,100,0.2)] text-[#eac564]',
  cancelled: 'bg-[rgba(224,106,106,0.2)] text-[#e06a6a]',
  shipped:   'bg-[rgba(61,148,129,0.2)] text-[#3d9481]',
  processed: 'bg-[rgba(212,188,133,0.2)] text-[#d4bc85]',
};

/**
 * Badge
 * @param {string} variant - 'volume' | 'status' | 'category'
 * @param {string} status  - untuk variant 'status': 'completed' | 'pending' | 'cancelled' | 'shipped' | 'processed'
 */
export default function Badge({ variant = 'volume', status, children, className }) {
  if (variant === 'volume') {
    return (
      <span
        className={clsx(
          'inline-flex items-center font-body text-sm font-medium text-neutral-400',
          className
        )}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {children}
      </span>
    );
  }

  if (variant === 'status' && status) {
    return (
      <span
        className={clsx(
          'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider',
          statusColorMap[status] || statusColorMap.pending,
          className
        )}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {children}
      </span>
    );
  }

  if (variant === 'category') {
    return (
      <span
        className={clsx(
          'inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium',
          'border border-[rgba(61,148,129,0.3)] bg-[rgba(61,148,129,0.1)] text-primary-200',
          'cursor-pointer hover:bg-[rgba(61,148,129,0.25)] transition-colors duration-200',
          className
        )}
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        {children}
      </span>
    );
  }

  return (
    <span className={clsx('inline-flex items-center', className)}>
      {children}
    </span>
  );
}
