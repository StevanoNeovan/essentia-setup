import { Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import Button from '../components/ui/Button'
import Divider from '../components/ui/Divider'

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore()
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <main style={{ paddingTop: 120, minHeight: '80vh', background: '#080e0d', paddingBottom: 80 }}>
      <div className="container">
        <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 40, fontWeight: 700, color: '#ffffff', marginBottom: 40 }}>
          Shopping Bag
        </h1>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontFamily: 'Inter, sans-serif', color: '#777777', marginBottom: 24 }}>Your bag is empty.</p>
            <Link to="/collection">
              <Button variant="outline" iconRight={true}>Explore Collection</Button>
            </Link>
          </div>
        ) : (
          <div className="cart__layout" style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 48 }}>

            {/* ── Items list ──────────────────────────────────── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {items.map(item => (
                <div
                  key={item.id}
                  style={{
                    display: 'grid', gridTemplateColumns: '80px 1fr',
                    gap: 20, padding: '20px',
                    background: '#0f1f1c', borderRadius: 16,
                  }}
                >
                  <img
                    src={item.image} alt={item.name}
                    style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 10 }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: '#ffffff', marginBottom: 4 }}>
                        {item.name}
                      </p>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#777777' }}>
                        [{item.volume}]
                      </p>
                      <div style={{ display: 'flex', gap: 12, marginTop: 12, alignItems: 'center' }}>
                        <div style={{ display: 'inline-flex', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 9999 }}>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{ width: 32, height: 32, color: '#bbbbbb', background: 'none', border: 'none', cursor: 'pointer' }}
                          >
                            −
                          </button>
                          <span style={{ width: 32, textAlign: 'center', color: '#ffffff', fontFamily: 'Inter, sans-serif', lineHeight: '32px' }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            style={{ width: 32, height: 32, color: '#bbbbbb', background: 'none', border: 'none', cursor: 'pointer' }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, color: '#ffffff', fontSize: 18 }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        style={{ color: '#606060', fontSize: 12, marginTop: 8, fontFamily: 'Inter, sans-serif', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Order Summary ───────────────────────────────── */}
            <div style={{ background: '#0f1f1c', borderRadius: 16, padding: 28, height: 'fit-content' }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 20, fontWeight: 700, color: '#ffffff', marginBottom: 20 }}>
                Order Summary
              </h3>
              <Divider />
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0', fontFamily: 'Inter, sans-serif', color: '#a4a4a4', fontSize: 15 }}>
                <span>Subtotal</span>
                <span style={{ color: '#ffffff', fontWeight: 700 }}>${total.toFixed(2)}</span>
              </div>
              <Link to="/checkout">
                <Button variant="primary" size="lg" iconRight={true} style={{ width: '100%', justifyContent: 'center' }}>
                  Proceed to Checkout
                </Button>
              </Link>
            </div>

          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cart__layout {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .cart__layout {
            grid-template-columns: 1fr 300px !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </main>
  )
}