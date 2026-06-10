import { clsx } from 'clsx';

const alignMap = {
  left:   'text-left',
  center: 'text-center',
  right:  'text-right',
};

/**
 * SectionTitle
 * Plus Jakarta Sans, uppercase, letter-spacing 0.12em, font-weight 700
 */
export default function SectionTitle({ children, align = 'left', className, as: Tag = 'h2' }) {
  return (
    <Tag
      className={clsx(
        'section-title font-display font-bold uppercase text-neutral-100',
        alignMap[align],
        className
      )}
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 'clamp(20px, 2vw, 28px)',
        fontWeight: 700,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </Tag>
  );
}
