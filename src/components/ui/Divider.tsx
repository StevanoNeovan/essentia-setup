import { clsx } from 'clsx';

/**
 * Divider
 * Thin horizontal line, color: neutral-800, opacity: 0.6
 */
export default function Divider({ className }) {
  return (
    <hr
      className={clsx('border-none', className)}
      style={{
        height: '1px',
        background: '#606060',
        opacity: 0.6,
        margin: '0',
      }}
    />
  );
}
