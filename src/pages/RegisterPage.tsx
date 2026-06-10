import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A1412',
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* ── TOP: Hero banner ──────────────────────────────────── */}
      <div style={{
        position: 'relative',
        height: 280,
        overflow: 'hidden',
        flexShrink: 0,
      }}>
        {/* BG image */}
        <img
          src="/assets/images/hero-bg.jpg"
          alt=""
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center 30%',
          }}
        />
        {/* Dark overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.50) 50%, rgba(0,0,0,0.90) 100%)',
        }} />
        {/* Fade to bg at bottom */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 80,
          background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, #0A1412 100%)',
        }} />

        {/* Center content */}
        <div style={{
          position: 'relative', zIndex: 1,
          height: '100%', display: 'flex',
          flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: 8,
        }}>
          {/* Wordmark */}
          <div style={{
            fontFamily: "'Qaligo', 'Plus Jakarta Sans', serif",
            fontSize: 32, fontWeight: 400, color: '#ffffff',
            letterSpacing: '0.02em', lineHeight: 1,
          }}>
            essentia
          </div>

          {/* Tagline */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <p style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 16, fontWeight: 400, color: '#ffffff',
              margin: 0, lineHeight: '24px',
            }}>
              Let the Aroma Speak for You
            </p>
            {/* Gold underline */}
            <div style={{
              width: 64, height: 2,
              background: 'linear-gradient(90deg, rgba(0,0,0,0) 0%, #C6A667 50%, rgba(0,0,0,0) 100%)',
            }} />
          </div>
        </div>
      </div>

      {/* ── BOTTOM: Form card ─────────────────────────────────── */}
      <div style={{
        flex: 1, display: 'flex',
        alignItems: 'flex-start', justifyContent: 'center',
        padding: '0 24px 60px',
      }}>
        <div style={{
          width: '100%', maxWidth: 480,
          background: '#0F1F1C',
          borderRadius: 16,
          outline: '1px solid rgba(26,92,80,0.30)',
          padding: '36px 36px 32px',
          boxShadow: '0px 40px 80px -20px rgba(0,0,0,0.4)',
          display: 'flex', flexDirection: 'column', gap: 32,
        }}>

          {/* Header */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h1 style={{
              fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 400,
              color: '#ffffff', margin: 0, lineHeight: '30px',
            }}>
              Welcome Back
            </h1>
            <p style={{
              fontFamily: FONT_BODY, fontSize: 16, fontWeight: 400,
              color: 'rgba(255,255,255,0.60)', margin: 0, lineHeight: '24px',
            }}>
              Sign in to continue to Essentia
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{
                fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400,
                color: '#ffffff', lineHeight: '24px',
              }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: '100%', height: 48,
                  padding: '0 16px',
                  background: '#0A1412',
                  border: 'none',
                  outline: '1px solid #1A5C50',
                  outlineOffset: '-1px',
                  borderRadius: 10,
                  fontFamily: FONT_BODY, fontSize: 14,
                  color: '#ffffff',
                  boxSizing: 'border-box',
                }}
                onFocus={e => { e.target.style.outline = '1.5px solid #3d9481' }}
                onBlur={e => { e.target.style.outline = '1px solid #1A5C50' }}
              />
            </div>

            {/* Password */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{
                fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400,
                color: '#ffffff', lineHeight: '24px',
              }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  style={{
                    width: '100%', height: 48,
                    padding: '0 44px 0 16px',
                    background: '#0A1412',
                    border: 'none',
                    outline: '1px solid #1A5C50',
                    outlineOffset: '-1px',
                    borderRadius: 10,
                    fontFamily: FONT_BODY, fontSize: 14,
                    color: '#ffffff',
                    boxSizing: 'border-box',
                  }}
                  onFocus={e => { e.target.style.outline = '1.5px solid #3d9481' }}
                  onBlur={e => { e.target.style.outline = '1px solid #1A5C50' }}
                />
                {/* Eye toggle */}
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  style={{
                    position: 'absolute', right: 14, top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(255,255,255,0.50)', padding: 0,
                    display: 'flex', alignItems: 'center',
                  }}
                >
                  {showPass ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Forgot password */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: -8 }}>
              <Link to="#" style={{
                fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400,
                color: '#C6A667', textDecoration: 'none', lineHeight: '24px',
              }}>
                Forgot password?
              </Link>
            </div>

            {/* Sign In button */}
            <button
              type="submit"
              style={{
                width: '100%', height: 48,
                background: '#0A1412',
                border: 'none',
                outline: '1px solid rgba(26,92,80,0.30)',
                outlineOffset: '-1px',
                borderRadius: 10,
                fontFamily: FONT_BODY, fontSize: 15, fontWeight: 400,
                color: 'rgba(255,255,255,0.30)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#154039'
                e.currentTarget.style.color = '#ffffff'
                e.currentTarget.style.outline = '1px solid #3d9481'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#0A1412'
                e.currentTarget.style.color = 'rgba(255,255,255,0.30)'
                e.currentTarget.style.outline = '1px solid rgba(26,92,80,0.30)'
              }}
            >
              Sign In
            </button>

            {/* Divider "or" */}
            <div style={{
              position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                position: 'absolute', left: 0, right: 0, top: '50%',
                height: 1, background: '#1A5C50',
              }} />
              <span style={{
                position: 'relative',
                background: '#0F1F1C',
                padding: '0 16px',
                fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400,
                color: 'rgba(255,255,255,0.50)',
              }}>
                or
              </span>
            </div>

            {/* Google button */}
            <button
              type="button"
              style={{
                width: '100%', height: 48,
                background: 'transparent',
                border: 'none',
                outline: '1px solid #1A5C50',
                outlineOffset: '-1px',
                borderRadius: 10,
                fontFamily: FONT_BODY, fontSize: 15, fontWeight: 400,
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >
              {/* Google G icon */}
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC04"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

          </form>

          {/* Sign up link */}
          <p style={{
            fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400,
            color: 'rgba(255,255,255,0.60)',
            textAlign: 'center', margin: 0, lineHeight: '24px',
          }}>
            Don't have an account?{' '}
            <Link to="/register" style={{
              color: '#C6A667', fontWeight: 500, textDecoration: 'none',
            }}>
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}