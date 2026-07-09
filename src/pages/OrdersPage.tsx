import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

const FONT_LOGO    = "Qaligo"
const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const MOCK_ORDERS = [
  {
    id: '#7777',
    date: '19 Dec',
    status: 'Confirmed',
    itemCount: 2,
    total: 260.00,
    thumbnails: [
      { src: '/assets/images/eden-roots.png',   alt: 'Eden Roots' },
      { src: '/assets/images/lotus-mirage.png', alt: 'Lotus Mirage' },
    ],
  },
  {
    id: '#7654',
    date: '02 Jan',
    status: 'Delivered',
    itemCount: 1,
    total: 180.00,
    thumbnails: [
      { src: '/assets/images/fleur-de-lune.png', alt: 'Fleur de Lune' },
    ],
  },
]

export default function OrdersPage() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh', background: '#000000',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: "url('/assets/images/long-bg6.png')",
        backgroundSize: 'cover', backgroundPosition: 'center 30%',
        backgroundRepeat: 'no-repeat',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'linear-gradient(90deg, rgba(0,0,0,1) 50%, rgba(0,0,0,0.4) 100%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* ── Header ────────────────────────────────────────────── */}
        <div
          className="orders__header"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', padding: '32px 64px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span style={{ fontFamily: FONT_LOGO, fontSize: 10, color: '#ffffff' }}>
            essentia
          </span>
          <div style={{ position: 'absolute', right: 64, display: 'flex', alignItems: 'center', gap: 32 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
        </div>

        {/* ── Content ───────────────────────────────────────────── */}
        <div className="orders__content" style={{ padding: '0 64px 80px' }}>
          <div style={{ maxWidth: 1312, margin: '0 auto' }}>

            {/* Back + heading */}
            <div style={{ paddingTop: 32, marginBottom: 24 }}>
              <button
                onClick={() => navigate(-1)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500,
                  color: '#a4a4a4', background: 'none', border: 'none',
                  cursor: 'pointer', padding: 0, marginBottom: 8,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                onMouseLeave={e => (e.currentTarget.style.color = '#a4a4a4')}
              >
                <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
                  <path d="M15 7H1M1 7L7 1M1 7l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Back
              </button>
              <h1 style={{
                fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 700,
                color: '#ffffff', lineHeight: '57px',
              }}>
                Orders
              </h1>
            </div>

            {/* ── Table header ──────────────────────────────────── */}
            <div
              className="orders__table-header"
              style={{
                display: 'grid',
                gridTemplateColumns: '112px 1fr 1fr 120px',
                gap: 0, paddingBottom: 8,
              }}
            >
              <div />
              <ColHeader>Order</ColHeader>
              <ColHeader>Status</ColHeader>
              <ColHeader style={{ textAlign: 'right' }}>Total</ColHeader>
            </div>

            {/* Divider */}
            <div style={{ height: 2, background: '#a4a4a4', marginBottom: 0 }} />

            {/* ── Order rows ────────────────────────────────────── */}
            {MOCK_ORDERS.map((order, i) => (
              <OrderRow key={order.id} order={order} isLast={i === MOCK_ORDERS.length - 1} />
            ))}

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .orders__header {
            padding: 24px 20px !important;
          }
          .orders__header > div[style*="position: absolute"] {
            right: 20px !important;
          }
          .orders__content {
            padding: 0 20px 60px !important;
          }
          .orders__table-header {
            grid-template-columns: 80px 1fr 80px !important;
          }
          /* hide Status column header on mobile */
          .orders__table-header > *:nth-child(3) {
            display: none !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .orders__header {
            padding: 28px 32px !important;
          }
          .orders__content {
            padding: 0 32px 80px !important;
          }
        }
      `}</style>
    </div>
  )
}

function ColHeader({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500,
      color: '#bbbbbb', lineHeight: '27px', padding: '0 0 8px',
      ...style,
    }}>
      {children}
    </div>
  )
}

function OrderRow({ order, isLast }: { order: typeof MOCK_ORDERS[0]; isLast: boolean }) {
  return (
    <>
      <div
        className="orders__row"
        style={{
          display: 'grid',
          gridTemplateColumns: '112px 1fr 1fr 120px',
          gap: 0, alignItems: 'center', padding: '20px 0',
        }}
      >
        {/* Thumbnails */}
        <div style={{ position: 'relative', height: 52 }}>
          {order.thumbnails.map((thumb, i) => (
            <div key={i} style={{
              position: 'absolute', left: i * 36, top: i === 0 ? 0 : 8,
              width: i === 0 ? 45 : 35, height: i === 0 ? 46 : 36,
              overflow: 'hidden', background: '#1a1a1a',
              zIndex: order.thumbnails.length - i,
            }}>
              <img src={thumb.src} alt={thumb.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          ))}
        </div>

        {/* Order info */}
        <div>
          <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: '#ffffff', lineHeight: '27px' }}>
            {order.id}
          </p>
          <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500, color: '#bbbbbb', lineHeight: '27px' }}>
            {order.itemCount} Items
          </p>
        </div>

        {/* Status + date */}
        <div className="orders__row-status">
          <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600, color: '#ffffff', lineHeight: '27px' }}>
            {order.status}
          </p>
          <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500, color: '#bbbbbb', lineHeight: '27px' }}>
            {order.date}
          </p>
        </div>

        {/* Total */}
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontFamily: FONT_BODY, fontSize: 20, fontWeight: 700, color: '#ffffff', lineHeight: '57px' }}>
            ${order.total.toFixed(2)}
          </p>
        </div>
      </div>

      {!isLast && (
        <div style={{ height: 1, background: 'rgba(164,164,164,0.3)' }} />
      )}

      <style>{`
        @media (max-width: 768px) {
          .orders__row {
            grid-template-columns: 80px 1fr 80px !important;
            gap: 8px !important;
          }
          .orders__row-status {
            display: none !important;
          }
          .orders__row p {
            font-size: 14px !important;
            line-height: 1.4 !important;
          }
        }
      `}</style>
    </>
  )
}