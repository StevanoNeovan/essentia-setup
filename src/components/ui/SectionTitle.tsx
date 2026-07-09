import { clsx } from 'clsx';
import React from 'react';

const alignMap = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

interface SectionTitleProps {
  children?: React.ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

/**
 * SectionTitle
 * Plus Jakarta Sans, uppercase, letter-spacing 0.12em, font-weight 700
 */
export default function SectionTitle({
  children,
  align = 'left',
  className = '',
  as: Tag = 'h2',
  style,
}: SectionTitleProps) {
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
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
