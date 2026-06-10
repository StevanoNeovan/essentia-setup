import { useState } from 'react'
import { Link } from 'react-router-dom'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

interface ProductCardProps {
  id: string
  name: string
  volume: string
  type: string
  price: number
  originalPrice?: number
  image: string
  variant?: 'default' | 'compact'
  onAddToCart?: () => void
  className?: string
  style?: React.CSSProperties
}

export default function ProductCard({
  id, name, volume, type, price, originalPrice,
  image, variant = 'default', onAddToCart, className, style,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const [addHovered, setAddHovered] = useState(false)

  return (
    <article
      className={`product-card ${className ?? ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'transparent',
        borderRadius: 20,
        overflow: 'hidden',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s',
        boxShadow: hovered
          ? '0 12px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(61,148,129,0.2)'
          : '0 0 0 1px rgba(255,255,255,0.04)',
        cursor: 'pointer',
        ...style,
      }}
    >
      {/* Image */}
      <Link to={`/collection/${id}`} style={{ display: 'block', textDecoration: 'none' }}>
        <div style={{
          width: '100%', aspectRatio: '1/1',
          overflow: 'hidden', background: '#0f1f1c',
        }}>
          <img
            src={image} alt={name} loading="lazy"
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
              display: 'block',
            }}
          />
        </div>
      </Link>

      {/* Body */}
      <div style={{ padding: variant === 'compact' ? '14px 14px 12px' : '18px 20px 16px' }}>
        {/* Name + Volume on one line */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
          <span style={{
            fontFamily: FONT_DISPLAY,
            fontSize: variant === 'compact' ? 16 : 20,
            fontWeight: 700, color: '#ffffff', lineHeight: 1.2,
          }}>
            {name}
          </span>
          <span style={{
            fontFamily: FONT_BODY, fontSize: 13,
            fontWeight: 500, color: '#bbbbbb',
          }}>
            [{volume}]
          </span>
        </div>

        {/* Type */}
        <p style={{
          fontFamily: FONT_BODY, fontSize: 13,
          color: '#a4a4a4', marginBottom: 10,
        }}>
          {type}
        </p>

        {/* Pricing */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
          <span style={{
            fontFamily: FONT_BODY,
            fontSize: variant === 'compact' ? 16 : 20,
            fontWeight: 700, color: '#ffffff',
          }}>
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <span style={{
              fontFamily: FONT_BODY, fontSize: 14,
              fontWeight: 500, color: '#d2d2d2',
              textDecoration: 'line-through',
            }}>
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onMouseEnter={() => setAddHovered(true)}
          onMouseLeave={() => setAddHovered(false)}
          onClick={(e) => { e.preventDefault(); onAddToCart?.() }}
          style={{
            fontFamily: FONT_DISPLAY, fontSize: 12, fontWeight: 400,
            color: addHovered ? '#d4bc85' : '#c6a667',
            textDecoration: 'underline',
            textTransform: 'uppercase', letterSpacing: '0.05em',
            background: 'none', border: 'none',
            cursor: 'pointer', padding: 0,
            transition: 'color 0.2s',
          }}
        >
          ADD TO CART
        </button>
      </div>
    </article>
  )
}
