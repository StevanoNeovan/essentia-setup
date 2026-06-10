import { clsx } from 'clsx';

const sizeMap = {
  sm: { star: 14, gap: 2 },
  md: { star: 18, gap: 4 },
  lg: { star: 22, gap: 6 },
};

function StarIcon({ filled, size }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 20 20"
      aria-hidden="true"
      style={{
        fill: filled ? '#eac564' : '#e8e8e8',
        flexShrink: 0,
      }}
    >
      <path d="M10 1l2.39 7.26H19l-5.39 3.94 2.06 7.26L10 15.27l-5.67 4.19 2.06-7.26L1 7.26h6.61L10 1z" />
    </svg>
  );
}

/**
 * RatingStars
 * Support decimal rating (e.g. 4.8 → 4 penuh + 1 empty)
 */
export default function RatingStars({
  rating = 0,
  maxStars = 5,
  size = 'md',
  showCount = false,
  count,
  className,
}) {
  const { star, gap } = sizeMap[size] || sizeMap.md;
  const stars = Array.from({ length: maxStars }, (_, i) => i + 1);

  return (
    <div
      className={clsx('inline-flex items-center', className)}
      style={{ gap: `${gap}px` }}
      aria-label={`Rating: ${rating} out of ${maxStars}`}
    >
      {stars.map((i) => (
        <StarIcon key={i} filled={i <= Math.round(rating)} size={star} />
      ))}
      {showCount && count !== undefined && (
        <span
          className="text-neutral-500 ml-1"
          style={{ fontFamily: 'Inter, sans-serif', fontSize: 13 }}
        >
          ({count})
        </span>
      )}
    </div>
  );
}
