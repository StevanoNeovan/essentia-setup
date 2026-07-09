import { useState } from 'react'
import { Link } from 'react-router-dom'
import Badge from '../components/ui/Badge'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const glass: React.CSSProperties = {
  background: 'rgba(15, 31, 28, 0.55)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: '1px solid rgba(61, 148, 129, 0.15)',
  borderRadius: 20,
}

const USER = {
  name:   'Julian Reyes',
  email:  'julian@email.com',
  phone:  '+62 812 3456789',
  city:   'Jakarta',
  initials: 'J',
}

const ORDERS = [
  { id: 'ORD-2025-001', date: 'May 20, 2025', items: 2, status: 'completed' as const, total: '$310.00' },
  { id: 'ORD-2025-002', date: 'Apr 12, 2025', items: 1, status: 'shipped'   as const, total: '$130.00' },
]

const WISHLIST = [
  { name: 'Velvet Noir',    type: 'Eau De Parfum',   price: '$180' },
  { name: 'Amber Dusk',     type: 'Eau De Toilette',  price: '$130' },
  { name: 'Cedar & Smoke',  type: 'Eau De Parfum',   price: '$210' },
]

const STATUS_COLOR: Record<string, string> = {
  completed: '#1fc16b',
  shipped:   '#3d9481',
  pending:   '#eac564',
  cancelled: '#e06a6a',
}

export default function ProfilePage() {
  const [activeNav, setActiveNav] = useState('Profile')

  return (
    <main
      id="profile"
      style={{
        minHeight: '100vh',
        paddingTop: 100,
        paddingBottom: 80,
        background: '#060d0b',
        position: 'relative',
      }}
    >
      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: "url('/assets/images/long-bg6.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
        backgroundRepeat: 'no-repeat',
        zIndex: 0,
      }} />

      <div
        className="profile__container"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 64px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* ── BENTO GRID ─────────────────────────────────────────── */}
        <div
          className="profile__grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr',
            gridTemplateRows: 'auto auto auto',
            gap: 16,
            alignItems: 'start',
          }}
        >

          {/* ── LEFT COL: User card ─────────────────────────── */}
          <div
            className="profile__user-card"
            style={{
              ...glass,
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0,
              gridRow: '1 / 2',
            }}
          >
            {/* Avatar */}
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'linear-gradient(135deg, #3d9481 0%, #1a5c50 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: FONT_DISPLAY, fontSize: 26, fontWeight: 700, color: '#ffffff',
              marginBottom: 14,
              boxShadow: '0 0 0 3px rgba(61,148,129,0.2)',
            }}>
              {USER.initials}
            </div>

            <p style={{
              fontFamily: FONT_DISPLAY, fontSize: 17, fontWeight: 700,
              color: '#ffffff', margin: 0, textAlign: 'center',
            }}>
              {USER.name}
            </p>
            <p style={{
              fontFamily: FONT_BODY, fontSize: 12,
              color: 'rgba(255,255,255,0.40)', margin: '4px 0 24px',
              textAlign: 'center',
            }}>
              {USER.email}
            </p>

            {/* Divider */}
            <div style={{ width: '100%', height: 1, background: 'rgba(61,148,129,0.15)', marginBottom: 16 }} />

            {/* Nav */}
            <nav style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {['Profile', 'Orders', 'Wishlist', 'Settings'].map(item => {
                const active = activeNav === item
                return (
                  <button
                    key={item}
                    onClick={() => setActiveNav(item)}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 10,
                      fontFamily: FONT_BODY, fontSize: 14, fontWeight: active ? 600 : 400,
                      color: active ? '#3d9481' : 'rgba(255,255,255,0.50)',
                      background: active ? 'rgba(61,148,129,0.12)' : 'transparent',
                      border: 'none', cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { if (!active) e.currentTarget.style.color = '#ffffff' }}
                    onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'rgba(255,255,255,0.50)' }}
                  >
                    {item}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* ── LEFT COL: Quick stats ───────────────────────── */}
          <div
            className="profile__stats"
            style={{
              ...glass,
              padding: '20px 24px',
              gridRow: '2 / 3',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
            }}
          >
            {[
              { label: 'Orders',   value: '4' },
              { label: 'Wishlist', value: '3' },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <p style={{
                  fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 700,
                  color: '#3d9481', margin: 0,
                }}>
                  {stat.value}
                </p>
                <p style={{
                  fontFamily: FONT_BODY, fontSize: 12,
                  color: 'rgba(255,255,255,0.40)', margin: '2px 0 0',
                }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* ── RIGHT COL: Personal Info ─────────────────────── */}
          <div
            className="profile__info"
            style={{
              ...glass,
              padding: '28px 32px',
              gridColumn: '2 / 3',
              gridRow: '1 / 2',
            }}
          >
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 24,
            }}>
              <h2 style={{
                fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 700,
                color: '#ffffff', margin: 0,
              }}>
                Personal Info
              </h2>
              <button
                style={{
                  fontFamily: FONT_BODY, fontSize: 13, fontWeight: 500,
                  color: '#3d9481', background: 'rgba(61,148,129,0.1)',
                  border: '1px solid rgba(61,148,129,0.25)',
                  borderRadius: 20, padding: '6px 16px',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(61,148,129,0.2)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(61,148,129,0.1)' }}
              >
                Edit
              </button>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px 40px',
            }}>
              {[
                ['Full Name', USER.name],
                ['Email',     USER.email],
                ['Phone',     USER.phone],
                ['City',      USER.city],
              ].map(([label, value]) => (
                <div key={label}>
                  <p style={{
                    fontFamily: FONT_BODY, fontSize: 11, fontWeight: 500,
                    color: 'rgba(255,255,255,0.35)',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    margin: '0 0 5px',
                  }}>
                    {label}
                  </p>
                  <p style={{
                    fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500,
                    color: '#ffffff', margin: 0,
                  }}>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT COL: Recent Orders ─────────────────────── */}
          <div
            className="profile__orders"
            style={{
              ...glass,
              padding: '28px 32px',
              gridColumn: '2 / 3',
              gridRow: '2 / 3',
            }}
          >
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 20,
            }}>
              <h2 style={{
                fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 700,
                color: '#ffffff', margin: 0,
              }}>
                Recent Orders
              </h2>
              <Link to="/orders" style={{
                fontFamily: FONT_BODY, fontSize: 13,
                color: 'rgba(255,255,255,0.40)', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = '#ffffff' }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.40)' }}
              >
                View all →
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {ORDERS.map((order, i) => (
                <div key={order.id} style={{
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 0',
                  borderBottom: i < ORDERS.length - 1
                    ? '1px solid rgba(255,255,255,0.05)'
                    : 'none',
                  gap: 12,
                }}>
                  <div style={{ minWidth: 0 }}>
                    <p style={{
                      fontFamily: FONT_DISPLAY, fontSize: 14, fontWeight: 600,
                      color: '#ffffff', margin: 0,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {order.id}
                    </p>
                    <p style={{
                      fontFamily: FONT_BODY, fontSize: 12,
                      color: 'rgba(255,255,255,0.35)', margin: '3px 0 0',
                    }}>
                      {order.date} · {order.items} item{order.items > 1 ? 's' : ''}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <span style={{
                      fontFamily: FONT_BODY, fontSize: 12, fontWeight: 500,
                      color: STATUS_COLOR[order.status],
                      background: STATUS_COLOR[order.status] + '18',
                      padding: '4px 10px', borderRadius: 20,
                      textTransform: 'capitalize',
                    }}>
                      {order.status}
                    </span>
                    <span style={{
                      fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 700,
                      color: '#ffffff',
                    }}>
                      {order.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT COL: Wishlist ──────────────────────────── */}
          <div
            className="profile__wishlist"
            style={{
              ...glass,
              padding: '28px 32px',
              gridColumn: '2 / 3',
              gridRow: '3 / 4',
            }}
          >
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: 20,
            }}>
              <h2 style={{
                fontFamily: FONT_DISPLAY, fontSize: 18, fontWeight: 700,
                color: '#ffffff', margin: 0,
              }}>
                Wishlist
              </h2>
              <span style={{
                fontFamily: FONT_BODY, fontSize: 12,
                color: 'rgba(255,255,255,0.35)',
              }}>
                {WISHLIST.length} items
              </span>
            </div>

            <div
              className="profile__wishlist-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
              }}
            >
              {WISHLIST.map(item => (
                <div key={item.name} style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 12,
                  padding: '16px',
                  display: 'flex', flexDirection: 'column', gap: 6,
                  transition: 'border-color 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(61,148,129,0.3)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)' }}
                >
                  <div style={{
                    width: '100%', paddingTop: '100%',
                    background: 'rgba(61,148,129,0.08)',
                    borderRadius: 8, marginBottom: 4,
                    position: 'relative', overflow: 'hidden',
                  }}>
                    <div style={{
                      position: 'absolute', inset: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(61,148,129,0.4)" strokeWidth="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </div>
                  </div>
                  <p style={{
                    fontFamily: FONT_DISPLAY, fontSize: 13, fontWeight: 600,
                    color: '#ffffff', margin: 0,
                  }}>
                    {item.name}
                  </p>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    <span style={{
                      fontFamily: FONT_BODY, fontSize: 11,
                      color: 'rgba(255,255,255,0.35)',
                    }}>
                      {item.type}
                    </span>
                    <span style={{
                      fontFamily: FONT_DISPLAY, fontSize: 13, fontWeight: 700,
                      color: '#C6A667',
                    }}>
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── LEFT COL: Sign out ──────────────────────────── */}
          <div
            className="profile__signout"
            style={{
              gridColumn: '1 / 2',
              gridRow: '3 / 4',
              display: 'flex',
              alignItems: 'flex-start',
            }}
          >
            <button style={{
              width: '100%',
              ...glass,
              padding: '14px 20px',
              fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500,
              color: 'rgba(255,255,255,0.40)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 12,
              cursor: 'pointer', textAlign: 'center',
              transition: 'all 0.2s',
              backdropFilter: 'blur(20px)',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.color = '#e06a6a'
                e.currentTarget.style.borderColor = 'rgba(224,106,106,0.25)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'rgba(255,255,255,0.40)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
              }}
            >
              Sign Out
            </button>
          </div>

        </div>
      </div>

      <style>{`
        /* ── Mobile ── */
        @media (max-width: 768px) {
          .profile__container {
            padding: 0 16px !important;
          }
          .profile__grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
          }

          /* Reset all explicit grid placements — let them flow naturally */
          .profile__user-card {
            grid-column: 1 / 2 !important;
            grid-row: auto !important;
          }
          .profile__stats {
            grid-column: 1 / 2 !important;
            grid-row: auto !important;
          }
          .profile__info {
            grid-column: 1 / 2 !important;
            grid-row: auto !important;
          }
          .profile__orders {
            grid-column: 1 / 2 !important;
            grid-row: auto !important;
          }
          .profile__wishlist {
            grid-column: 1 / 2 !important;
            grid-row: auto !important;
          }
          .profile__signout {
            grid-column: 1 / 2 !important;
            grid-row: auto !important;
          }

          /* Wishlist: 1 column on mobile */
          .profile__wishlist-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* ── Tablet ── */
        @media (min-width: 769px) and (max-width: 1024px) {
          .profile__container {
            padding: 0 32px !important;
          }
          .profile__grid {
            grid-template-columns: 220px 1fr !important;
          }
          .profile__wishlist-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </main>
  )
}