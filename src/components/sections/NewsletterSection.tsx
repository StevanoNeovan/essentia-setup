import { useState } from 'react'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY = "Inter, sans-serif"

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [btnHovered, setBtnHovered] = useState(false)

  return (
    <section
      className="newsletter-section"
      style={{
        padding: '130px 64px 80px',
        background: 'transparent',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
        }}
      >
        <div
          className="anim-fade-up"
          style={{
            position: 'relative',
            borderRadius: 32,
            overflow: 'hidden',
            minHeight: 420,
            backgroundImage: "url('/assets/images/newsletter-bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: '#0f1f1c',
          }}
        >
          {/* Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(10,20,18,0.60)',
            }}
          />

          {/* Content */}
          <div
            className="newsletter__content"
            style={{
              position: 'relative',
              zIndex: 1,
              width: '100%',
              height: 420,
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              paddingRight: 80,
            }}
          >
            <div
              className="newsletter__inner"
              style={{
                width: 520,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 24,
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontFamily: FONT_DISPLAY,
                  fontSize: 'clamp(28px, 4vw, 46px)',
                  fontWeight: 700,
                  color: '#ffffff',
                  textAlign: 'left',
                  lineHeight: 1.2,
                }}
              >
                SUBSCRIBE NEWSLETTER
                <br />
                GET FLAT 15% OFF ON
              </h2>

              {!submitted ? (
                <div
                  className="newsletter__input-row"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    background: 'rgba(21,64,57,0.20)',
                    border: '1px solid rgba(240,232,207,0.30)',
                    borderRadius: 9999,
                    padding: '10px 10px 10px 28px',
                  }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && email.trim() && setSubmitted(true)
                    }
                    placeholder="Enter email address"
                    style={{
                      background: 'none',
                      border: 'none',
                      outline: 'none',
                      color: '#ffffff',
                      fontFamily: FONT_BODY,
                      fontSize: 15,
                      flex: 1,
                      minWidth: 0,
                    }}
                  />

                  <button
                    onClick={() => email.trim() && setSubmitted(true)}
                    onMouseEnter={() => setBtnHovered(true)}
                    onMouseLeave={() => setBtnHovered(false)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: btnHovered ? '#227a69' : '#154039',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'background 0.2s',
                    }}
                  >
                    <svg width="13" height="11" viewBox="0 0 14 12" fill="none">
                      <path
                        d="M1 6h12M8 1l5 5-5 5"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              ) : (
                <p
                  style={{
                    margin: 0,
                    fontFamily: FONT_BODY,
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#3d9481',
                  }}
                >
                  ✓ Subscribed! Check your email for your 15% off code.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .newsletter-section {
            padding: 60px 20px 60px !important;
          }
          .newsletter__content {
            height: auto !important;
            min-height: 380px !important;
            justify-content: center !important;
            align-items: flex-end !important;
            padding: 40px 24px !important;
          }
          .newsletter__inner {
            width: 100% !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .newsletter-section {
            padding: 80px 32px 60px !important;
          }
          .newsletter__content {
            padding-right: 48px !important;
          }
          .newsletter__inner {
            width: 420px !important;
          }
        }
      `}</style>
    </section>
  )
}