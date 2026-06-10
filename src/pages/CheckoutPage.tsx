import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'

const FONT_LOGO    = "Qaligo"
const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

function InputField({
  placeholder, type = 'text', value, onChange
}: { placeholder: string; type?: string; value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: '100%', height: 46,
        background: 'transparent',
        border: `1px solid ${focused ? '#ffffff' : 'rgba(255,255,255,0.35)'}`,
        borderRadius: 6, padding: '0 16px',
        color: '#ffffff', fontFamily: FONT_BODY,
        fontSize: 16, fontWeight: 500,
        outline: 'none', transition: 'border-color 0.2s',
      }}
    />
  )
}

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items } = useCartStore()
  const [email, setEmail] = useState('')
  const [newsletter, setNewsletter] = useState(false)
  const [discountCode, setDiscountCode] = useState('')
  const [discountFocused, setDiscountFocused] = useState(false)

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const shipping = 0 // FREE

  const handlePay = () => navigate('/orders')

  return (
    <div style={{
      minHeight: '100vh', background: '#000000',
      display: 'flex', flexDirection: 'column',
    }}>

      {/* ── Logo header ────────────────────────────────────────── */}
      <div style={{
        textAlign: 'center', padding: '32px 0 24px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{
          fontFamily: FONT_LOGO, fontSize: 10,
          color: '#ffffff',
        }}>
          essentia
        </span>
      </div>

      {/* ── Main content ───────────────────────────────────────── */}
      <div style={{ flex: 1, padding: '40px 64px 80px' }}>
        <div style={{ maxWidth: 1102, margin: '0 auto' }}>

          {/* Back + Checkout heading */}
          <div style={{ marginBottom: 32 }}>
            <button
              onClick={() => navigate(-1)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500,
                color: '#a4a4a4', background: 'none', border: 'none',
                cursor: 'pointer', padding: 0, marginBottom: 12,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={e => (e.currentTarget.style.color = '#a4a4a4')}
            >
              <svg width="16" height="14" viewBox="0 0 16 14" fill="none">
                <path d="M15 7H1M1 7L7 1M1 7l6 6"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back
            </button>
            <h1 style={{
              fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 700,
              color: '#ffffff', lineHeight: 1.1,
            }}>
              Checkout
            </h1>
          </div>

          {/* Two-column layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '533px 1fr', gap: 80 }}>

            {/* ── LEFT: Form ────────────────────────────────────── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>

              {/* Contact */}
              <SectionLabel>Contact</SectionLabel>
              <div style={{ marginBottom: 12 }}>
                <InputField placeholder="Email" type="email" value={email} onChange={setEmail} />
              </div>
              <label style={{
                display: 'flex', alignItems: 'center', gap: 10,
                cursor: 'pointer', marginBottom: 32,
              }}>
                <div
                  onClick={() => setNewsletter(v => !v)}
                  style={{
                    width: 18, height: 18, flexShrink: 0,
                    border: '1px solid #ffffff',
                    borderRadius: 3,
                    background: newsletter ? '#ffffff' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: 'background 0.15s',
                  }}
                >
                  {newsletter && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l3 3L9 1" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  )}
                </div>
                <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: '#ffffff' }}>
                  Email me with news and offers
                </span>
              </label>

              {/* Shipping */}
              <SectionLabel>Shipping</SectionLabel>

              <div style={{ marginBottom: 8 }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginBottom: 6,
                }}>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: '#a4a4a4' }}>
                    Ship To
                  </span>
                  {/* Edit icon */}
                  <div style={{
                    width: 18, height: 18,
                    border: '2px solid #a4a4a4', borderRadius: 2,
                    cursor: 'pointer',
                  }} />
                </div>
                <p style={{
                  fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500,
                  color: '#ffffff', lineHeight: '27px',
                }}>
                  Stevano Neovan, Jl Kertajaya, Waru, Sidoarjo, East Java 61256, ID, 081234567
                </p>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.2)', margin: '12px 0' }} />

              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginBottom: 32,
              }}>
                <div>
                  <p style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: '#a4a4a4', marginBottom: 4 }}>
                    Ship Method
                  </p>
                  <p style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: '#ffffff' }}>
                    JNE - Reguler
                  </p>
                </div>
                <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
                  FREE
                </span>
              </div>

              {/* Payment */}
              <SectionLabel>Payment</SectionLabel>
              <p style={{
                fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500,
                color: '#f1d78c', lineHeight: '27px', marginBottom: 32,
              }}>
                QRIS will appear after you complete the form.
              </p>

              {/* Pay button */}
              <PayButton onClick={handlePay} />
            </div>

            {/* ── RIGHT: Cart Summary ───────────────────────────── */}
            <div>
              <SectionLabel>Cart</SectionLabel>

              {/* Items list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 24 }}>
                {items.length === 0 ? (
                  <p style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#777777' }}>
                    Your cart is empty.
                  </p>
                ) : (
                  items.map(item => (
                    <CartSummaryItem key={item.id} item={item} />
                  ))
                )}
              </div>

              {/* Discount code */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                <div style={{
                  flex: 1, height: 32,
                  border: `1px solid ${discountFocused ? '#ffffff' : 'rgba(255,255,255,0.35)'}`,
                  borderRadius: 6,
                  display: 'flex', alignItems: 'center', padding: '0 12px',
                  transition: 'border-color 0.2s',
                }}>
                  <input
                    placeholder="Discount code"
                    value={discountCode}
                    onChange={e => setDiscountCode(e.target.value)}
                    onFocus={() => setDiscountFocused(true)}
                    onBlur={() => setDiscountFocused(false)}
                    style={{
                      background: 'none', border: 'none', outline: 'none',
                      color: '#bbbbbb', fontFamily: FONT_BODY, fontSize: 12,
                      fontWeight: 500, width: '100%',
                    }}
                  />
                </div>
                <ApplyButton />
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', marginBottom: 16 }} />

              {/* Totals */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: '#ffffff' }}>Subtotal</span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: '#ffffff' }}>
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: '#ffffff' }}>Shipping</span>
                  <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 700, color: '#ffffff' }}>FREE</span>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', marginBottom: 16 }} />

              {/* Total */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: FONT_BODY, fontSize: 20, fontWeight: 700, color: '#ffffff', lineHeight: '84px' }}>Total</span>
                <span style={{ fontFamily: FONT_BODY, fontSize: 20, fontWeight: 700, color: '#ffffff' }}>
                  ${(subtotal + shipping).toFixed(2)}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

// ── Section label ────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontSize: 24, fontWeight: 700,
      color: '#ffffff', lineHeight: '57px', marginBottom: 8,
    }}>
      {children}
    </h2>
  )
}

// ── Cart summary item ────────────────────────────────────────────
function CartSummaryItem({ item }: { item: any }) {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      {/* Thumbnail */}
      <div style={{
        width: 72, height: 74, flexShrink: 0,
        overflow: 'hidden', borderRadius: 4,
        background: '#0f1f1c',
      }}>
        <img src={item.image} alt={item.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>

      {/* Info */}
      <div style={{ flex: 1 }}>
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 12, fontWeight: 700, color: '#ffffff',
          lineHeight: '16px', marginBottom: 4,
        }}>
          {item.name} - {item.type}
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 6 }}>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 500, color: '#ffffff' }}>
            ${item.price.toFixed(2)}
          </span>
          {item.originalPrice && (
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 500, color: '#d2d2d2', textDecoration: 'line-through' }}>
              ${item.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
        {/* Mini qty selector */}
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          background: 'rgba(21,64,57,0.20)',
          border: '0.6px solid rgba(240,232,207,0.30)',
          borderRadius: 14, padding: '2px 12px', gap: 8,
        }}>
          <div style={{ width: 7, height: 7, border: '0.6px solid white', borderRadius: 1 }} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, color: '#ffffff' }}>
            {item.quantity}
          </span>
          <div style={{ width: 10, height: 10, background: '#ffffff', borderRadius: 1 }} />
        </div>
      </div>
    </div>
  )
}

// ── Apply button ─────────────────────────────────────────────────
function ApplyButton() {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '6px 26px',
        background: hovered ? 'rgba(21,64,57,0.45)' : 'rgba(21,64,57,0.20)',
        border: '0.81px solid rgba(240,232,207,0.30)',
        borderRadius: 19, cursor: 'pointer', flexShrink: 0,
        fontFamily: "Inter, sans-serif", fontSize: 13,
        fontWeight: 700, color: '#ffffff',
        transition: 'background 0.2s',
      }}
    >
      Apply
    </button>
  )
}

// ── Pay button ───────────────────────────────────────────────────
function PayButton({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%', height: 48,
        background: hovered ? '#3d9481' : '#227a69',
        border: 'none', borderRadius: 9999,
        cursor: 'pointer',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 16, fontWeight: 700, color: '#ffffff',
        transition: 'background 0.25s',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      }}
    >
      Pay Now
      <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
        <path d="M1 6h12M8 1l5 5-5 5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  )
}