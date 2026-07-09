import { Link } from 'react-router-dom'

const FONT_LOGO    = "'Qaligo'"
const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const NAV_LINKS     = ['Home','Collection','Quiz','Journal','About']
const SUPPORT_LINKS = ['Privacy Policy','Terms & Condition','Cookie Policy']

export default function Footer() {
  return (
    <footer style={{
      position: 'relative', background: '#0e0e0e',
      padding: '80px 64px 48px', overflow: 'hidden',
    }}>
      {/* Watermark */}
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: -40,
        fontFamily: FONT_LOGO, fontSize: 250, right: -50,
        color:'#181818', lineHeight: 1, pointerEvents: 'none',
        userSelect: 'none', whiteSpace: 'nowrap', zIndex: 0,
      }}>
        essentia
      </div>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1280, margin: '0 auto' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 56}}>
          <span style={{
            fontFamily: FONT_LOGO, fontSize: 32,
            color: '#ffffff',
          }}>
            essentia
          </span>
        </div>

        {/* 3-column grid */}
        <div
          className="footer__grid"
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 48, maxWidth: 800, margin: '0 auto',
          }}
        >
          {/* Navigation */}
          <div>
            <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 20 }}>
              Navigation
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {NAV_LINKS.map(label => (
                <Link key={label}
                  to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
                  style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: '#ffffff', textDecoration: 'none' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 20 }}>
              Support
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {SUPPORT_LINKS.map(label => (
                <a key={label} href="#"
                  style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: '#ffffff', textDecoration: 'none' }}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 20 }}>
              Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                {
                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12.4 19.79 19.79 0 0 1 1.62 3.79 2 2 0 0 1 3.6 1.61h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.58 9.41a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
                  text: '+62 8123456789'
                },
                {
                  icon: <svg width="16" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                  text: 'essentia@mail.com'
                },
                {
                  icon: <svg width="14" height="18" viewBox="0 0 24 24" fill="white"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3" fill="#181818"/></svg>,
                  text: 'Jl. Kertajaya Dalam'
                },
              ].map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>{icon}</span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: '#ffffff' }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer {
            padding: 60px 24px 48px !important;
          }
          .footer__grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            max-width: 100% !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          footer {
            padding: 60px 32px 48px !important;
          }
          .footer__grid {
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  )
}