import React from 'react'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const ArrowRight = () => (
  <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true"
    style={{ flexShrink: 0 }}>
    <path d="M1 6h12M8 1l5 5-5 5" stroke="currentColor" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

type Variant = 'primary' | 'outline' | 'ghost' | 'link'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  iconRight?: React.ReactNode | boolean
}

const sizeStyles: Record<Size, React.CSSProperties> = {
  sm: { padding: '7px 20px',  fontSize: 13 },
  md: { padding: '10px 28px', fontSize: 16 },
  lg: { padding: '13px 36px', fontSize: 16 },
}

export default function Button({
  variant = 'primary', size = 'md', children, iconRight,
  style, disabled, ...props
}: ButtonProps) {
  const [hovered, setHovered] = React.useState(false)

  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    borderRadius: 9999, cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: FONT_BODY, fontWeight: 700, lineHeight: 1,
    border: 'none', outline: 'none',
    transition: 'background 0.25s, border-color 0.25s, color 0.25s, transform 0.2s',
    opacity: disabled ? 0.5 : 1,
    transform: hovered && !disabled ? 'scale(1.02)' : 'scale(1)',
    whiteSpace: 'nowrap',
    ...sizeStyles[size],
  }

  const variantStyles: Record<Variant, React.CSSProperties> = {
    primary: {
      background: hovered ? '#3d9481' : '#227a69',
      color: '#ffffff',
    },
    outline: {
      background: hovered ? 'rgba(21,64,57,0.45)' : 'rgba(21,64,57,0.20)',
      color: '#ffffff',
      border: '1px solid rgba(240,232,207,0.35)',
      borderColor: hovered ? 'rgba(240,232,207,0.6)' : 'rgba(240,232,207,0.35)',
    },
    ghost: {
      background: 'transparent',
      color: hovered ? '#ffffff' : '#bbbbbb',
    },
    link: {
      background: 'transparent', padding: '0',
      color: hovered ? '#d4bc85' : '#c6a667',
      fontFamily: FONT_DISPLAY, fontWeight: 400,
      fontSize: 13, textDecoration: 'underline',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em', borderRadius: 0,
    },
  }

  return (
    <button
      {...props}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ...base, ...variantStyles[variant], ...style }}
    >
      {children}
      {iconRight !== undefined && iconRight !== false && (
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20 }}>
          {iconRight === true ? <ArrowRight /> : iconRight}
        </span>
      )}
    </button>
  )
}
