import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'

const FONT_LOGO    = "'Qaligo'"
const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const NAV_LINKS = [
  { label: 'Home',       to: '/' },
  { label: 'Collection', to: '/collection' },
  { label: 'Quiz',       to: '/quiz' },
  { label: 'Journal',    to: '/journal' },
  { label: 'About',      to: '/about' },
]

function SearchIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>
}
function AccountIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
}
function WishlistIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
}
function CartIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
}
function MenuIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
}
function CloseIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
}

export default function Navbar() {
  const location = useLocation()
  const [solid, setSolid] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { items, openCart } = useCartStore()
  const totalItems = items.reduce((s, i) => s + i.quantity, 0)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location.pathname])

  const navbarStyle: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0,
    zIndex: 100,
    padding: '0 64px',
    height: 72,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: solid ? 'rgba(10,20,18,0.95)' : 'transparent',
    backdropFilter: solid ? 'blur(12px)' : 'none',
    WebkitBackdropFilter: solid ? 'blur(12px)' : 'none',
    transition: 'background 0.4s, backdrop-filter 0.4s',
  }

  return (
    <>
      <nav className="navbar" style={navbarStyle}>
        {/* Logo */}
        <Link to="/" style={{
          fontFamily: FONT_LOGO, fontSize: 10,
          color: '#ffffff',
          textDecoration: 'none',
        }}>
          essentia
        </Link>

        {/* Desktop nav links */}
        <div className="navbar__links" style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
          {NAV_LINKS.map(link => {
            const active = location.pathname === link.to
            return (
              <Link key={link.to} to={link.to} style={{
                fontFamily: FONT_DISPLAY, fontSize: 16,
                fontWeight: active ? 600 : 500,
                color: active ? '#3d9481' : 'rgba(255,255,255,0.9)',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}>
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          {/* Desktop-only icons */}
          <div className="navbar__icons-desktop" style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {[
              { icon: <SearchIcon />, label: 'Search' },
              { icon: <AccountIcon />, label: 'Account', to: '/profile' },
              { icon: <WishlistIcon />, label: 'Wishlist' },
            ].map(({ icon, label, to }) =>
              to ? (
                <Link key={label} to={to} aria-label={label}
                  style={{ color: 'rgba(255,255,255,0.85)', display: 'flex', transition: 'color 0.2s' }}>
                  {icon}
                </Link>
              ) : (
                <button key={label} aria-label={label}
                  style={{ color: 'rgba(255,255,255,0.85)', display: 'flex', transition: 'color 0.2s', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  {icon}
                </button>
              )
            )}
          </div>

          {/* Cart */}
          <button onClick={openCart} aria-label="Cart"
            style={{ position: 'relative', color: 'rgba(255,255,255,0.85)', display: 'flex', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <CartIcon />
            {totalItems > 0 && (
              <span style={{
                position: 'absolute', top: -6, right: -6,
                width: 16, height: 16, borderRadius: '50%',
                background: '#ff5c02',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: FONT_BODY, fontSize: 10, fontWeight: 700, color: '#fff',
              }}>
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Menu"
            style={{ color: '#ffffff', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div onClick={() => setMobileOpen(false)} style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(0,0,0,0.6)',
          }} />
          <div style={{
            position: 'fixed', top: 0, left: 0, height: '100%', width: 280,
            zIndex: 300, background: '#0a1412',
            borderRight: '1px solid rgba(61,148,129,0.2)',
            padding: '96px 32px 32px',
            display: 'flex', flexDirection: 'column', gap: 24,
          }}>
            {NAV_LINKS.map(link => (
              <Link key={link.to} to={link.to} style={{
                fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 500,
                color: location.pathname === link.to ? '#3d9481' : 'rgba(255,255,255,0.9)',
                textDecoration: 'none',
              }}>
                {link.label}
              </Link>
            ))}
          </div>
        </>
      )}

      <style>{`
        .mobile-menu-btn { display: none; }
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
          .navbar__links { display: none !important; }
          .navbar__icons-desktop { display: none !important; }
          .navbar { padding: 0 20px !important; }
        }
      `}</style>
    </>
  )
}