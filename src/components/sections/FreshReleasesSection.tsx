import { useCartStore } from '../../store/cartStore'
import productsData from '../../data/products.json'
import Button from '../ui/Button'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

export default function FreshReleasesSection() {
  const { addItem, openCart } = useCartStore()
  const freshProducts = productsData.filter(p => !p.featured).slice(0, 2)

  return (
    <section className="fresh-releases-section" style={{ padding: '100px 64px', background: 'transparent' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <h2 className="anim-fade-up" style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 'clamp(28px, 3.5vw, 46px)',
          fontWeight: 700, color: '#ffffff',
          marginBottom: 56, lineHeight: 1.1,
        }}>
          Fresh Releases Refined for You
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>
          {freshProducts.map((product, index) => (
            <div
              key={product.id}
              className={`anim-fade-up fresh-releases__row${index % 2 !== 0 ? ' fresh-releases__row--reversed' : ''}`}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                alignItems: 'center',
                gap: 56,
              }}
            >
              {index % 2 === 0 ? (
                <>
                  <FreshImage src={product.image} alt={product.name} />
                  <FreshInfo product={product} onAdd={() => { addItem(product); openCart() }} />
                </>
              ) : (
                <>
                  <FreshInfo product={product} onAdd={() => { addItem(product); openCart() }} />
                  <FreshImage src={product.image} alt={product.name} />
                </>
              )}
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 56 }}>
          <Button variant="outline" iconRight={true}>Explore Collection</Button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .fresh-releases-section {
            padding: 60px 20px !important;
          }
          .fresh-releases__row {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          /* On mobile, always show image first then info */
          .fresh-releases__row--reversed {
            direction: ltr !important;
          }
          .fresh-releases__row--reversed > *:first-child {
            order: 2;
          }
          .fresh-releases__row--reversed > *:last-child {
            order: 1;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .fresh-releases-section {
            padding: 80px 32px !important;
          }
          .fresh-releases__row {
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  )
}

function FreshImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div style={{ borderRadius: 28, overflow: 'hidden', aspectRatio: '488/387', background: '#0f1f1c' }}>
      <img src={src} alt={alt} loading="lazy"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </div>
  )
}

function FreshInfo({ product, onAdd }: { product: any; onAdd: () => void }) {
  return (
    <div style={{ padding: '8px 0' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
        <span style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 'clamp(26px, 2.8vw, 38px)',
          fontWeight: 600, color: '#ffffff', lineHeight: 1.1,
        }}>
          {product.name}
        </span>
        <span style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500, color: '#ffffff' }}>
          [ {product.volume} ]
        </span>
      </div>
      <p style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#a4a4a4', marginBottom: 14 }}>
        {product.type}
      </p>
      <p style={{ fontFamily: FONT_BODY, fontSize: 15, color: '#ffffff', lineHeight: 1.5, marginBottom: 22 }}>
        {product.description}
      </p>
      <p style={{ fontFamily: FONT_BODY, fontSize: 22, fontWeight: 700, color: '#ffffff', marginBottom: 14 }}>
        ${product.price.toFixed(2)}
      </p>
      <button onClick={onAdd} style={{
        fontFamily: FONT_DISPLAY, fontSize: 12, fontWeight: 400,
        color: '#c6a667', textDecoration: 'underline',
        textTransform: 'uppercase', letterSpacing: '0.05em',
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
      }}>
        ADD TO CART
      </button>
    </div>
  )
}