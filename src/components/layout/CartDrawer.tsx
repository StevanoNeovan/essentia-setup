import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import Button from '../ui/Button'
import Divider from '../ui/Divider'
import { gsap } from '../../utils/gsapConfig'

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4h6v2" />
    </svg>
  )
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems } = useCartStore()
  const navigate = useNavigate()
  const drawerRef = useRef<HTMLElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  // Animate open/close
  useEffect(() => {
    const drawer = drawerRef.current
    const overlay = overlayRef.current
    if (!drawer || !overlay) return

    if (isOpen) {
      // Make overlay visible first
      overlay.style.display = 'block'
      document.body.style.overflow = 'hidden'
      gsap.fromTo(drawer, { x: '100%' }, { x: '0%', duration: 0.45, ease: 'power3.out' })
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
    } else {
      gsap.to(drawer, { x: '100%', duration: 0.4, ease: 'power3.in' })
      gsap.to(overlay, {
        opacity: 0, duration: 0.3, ease: 'power2.in',
        onComplete: () => {
          overlay.style.display = 'none'
          document.body.style.overflow = ''
        },
      })
    }
  }, [isOpen])

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="cart-overlay"
        onClick={closeCart}
        style={{
          display: 'none',
          position: 'fixed',
          inset: 0,
          zIndex: 200,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        className="cart-drawer"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          height: '100%',
          width: 420,
          maxWidth: '95vw',
          zIndex: 300,
          background: '#0f1f1c',
          borderLeft: '1px solid rgba(61,148,129,0.2)',
          display: 'flex',
          flexDirection: 'column',
          transform: 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div
          className="cart-drawer__header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 28px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: '#ffffff',
          }}>
            Shopping Bag
            {totalItems > 0 && (
              <span style={{
                marginLeft: 10,
                fontSize: 14,
                fontWeight: 500,
                color: '#a4a4a4',
                fontFamily: 'Inter, sans-serif',
              }}>
                ({totalItems})
              </span>
            )}
          </h2>
          <button
            className="cart-drawer__close"
            onClick={closeCart}
            aria-label="Close cart"
            style={{ color: '#bbbbbb', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#bbbbbb')}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Items */}
        <div
          className="cart-drawer__items"
          style={{ flex: 1, overflowY: 'auto', padding: '16px 28px' }}
        >
          {items.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              gap: 16,
              color: '#777777',
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15 }}>
                Your bag is empty
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {items.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={() => removeItem(item.id)}
                  onUpdateQty={(qty) => updateQuantity(item.id, qty)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="cart-drawer__footer"
            style={{
              padding: '20px 28px 32px',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <Divider />
            <div
              className="cart-drawer__total"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 8,
              }}
            >
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#a4a4a4' }}>
                Total
              </span>
              <span style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: '#ffffff',
              }}>
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <Button variant="primary" size="lg" onClick={handleCheckout}
              style={{ width: '100%', justifyContent: 'center' }}
              iconRight={true}>
              Checkout
            </Button>
          </div>
        )}
      </aside>
    </>
  )
}

// ── CartItem sub-component ──────────────────────────────────────────
function CartItem({ item, onRemove, onUpdateQty }: {
  item: any
  onRemove: () => void
  onUpdateQty: (qty: number) => void
}) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '72px 1fr',
      gap: 16,
      alignItems: 'start',
    }}>
      {/* Thumbnail */}
      <div style={{
        width: 72, height: 72,
        borderRadius: 10,
        overflow: 'hidden',
        background: '#123029',
        flexShrink: 0,
      }}>
        <img src={item.image} alt={item.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 15, fontWeight: 700, color: '#ffffff', lineHeight: 1.2,
            }}>
              {item.name}
            </p>
            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 12, color: '#777777', marginTop: 2,
            }}>
              [{item.volume}] · {item.type}
            </p>
          </div>
          <button onClick={onRemove} aria-label="Remove item"
            style={{ color: '#606060', transition: 'color 0.2s', flexShrink: 0, marginLeft: 8 }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fb3748')}
            onMouseLeave={e => (e.currentTarget.style.color = '#606060')}>
            <TrashIcon />
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Qty control */}
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 9999, overflow: 'hidden',
          }}>
            <button
              onClick={() => onUpdateQty(item.quantity - 1)}
              style={{ width: 28, height: 28, color: '#bbbbbb', fontSize: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              −
            </button>
            <span style={{ width: 28, textAlign: 'center',
              fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#ffffff' }}>
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item.quantity + 1)}
              style={{ width: 28, height: 28, color: '#bbbbbb', fontSize: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              +
            </button>
          </div>

          <span style={{
            fontFamily: 'Inter, sans-serif', fontSize: 15,
            fontWeight: 700, color: '#ffffff',
          }}>
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  )
}
