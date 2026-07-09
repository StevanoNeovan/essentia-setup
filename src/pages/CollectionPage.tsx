import { useState, useMemo } from 'react'
import { useCartStore } from '../store/cartStore'
import { Link } from 'react-router-dom'
import productsData from '../data/products.json'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const COLLECTION_PRODUCTS = [
  ...productsData,
  {
    id: 'blush-horizon',
    name: 'Blush Horizon',
    volume: '100 ML',
    type: 'Extrait de Perfume',
    price: 130.00,
    originalPrice: 230.00,
    image: '/assets/images/products/blush-horizon.jpg',
    category: 'Floral',
    featured: false,
    slug: 'blush-horizon',
    description: 'A soft floral with peach and rose.'
  },
  {
    id: 'rosy-flutter',
    name: 'Rosy Flutter',
    volume: '100 ML',
    type: 'Extrait de Perfume',
    price: 130.00,
    originalPrice: 230.00,
    image: '/assets/images/products/rosy-flutter.jpg',
    category: 'Floral',
    featured: false,
    slug: 'rosy-flutter',
    description: 'Light rose petals with a fresh green heart.'
  },
  {
    id: 'luna-drift',
    name: 'Luna Drift',
    volume: '100 ML',
    type: 'Extrait de Perfume',
    price: 130.00,
    originalPrice: 230.00,
    image: '/assets/images/products/luna-drift.jpg',
    category: 'Oriental',
    featured: false,
    slug: 'luna-drift',
    description: 'Warm amber and musk with a smoky dry-down.'
  },
]

const CATEGORIES = ['All', 'Floral', 'Woody', 'Oriental', 'Fresh', 'Aquatic', 'Citrus', 'Spicy', 'Unisex']

export default function CollectionPage() {
  const { addItem, openCart } = useCartStore()
  const [activeCategory, setActiveCategory] = useState('All')
  const [filterOpen, setFilterOpen] = useState(false)

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return COLLECTION_PRODUCTS
    return COLLECTION_PRODUCTS.filter(p =>
      p.category.toLowerCase() === activeCategory.toLowerCase()
    )
  }, [activeCategory])

  return (
    <main id="collection" style={{ background: '#0a0f0e', minHeight: '100vh' }}>

      {/* ── HERO BANNER ──────────────────────────────────────────── */}
      <section className="collection__hero" style={{
        position: 'relative',
        width: '100%',
        height: 620,
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: "url('/assets/images/long-bg6.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          backgroundRepeat: 'no-repeat',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.75) 100%)',
        }} />

        <div className="collection__hero-text" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: '0 64px 48px',
          textAlign: 'center',
        }}>
          <h1 style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 56, fontWeight: 600,
            color: '#ffffff', lineHeight: '84px',
            marginBottom: 12,
          }}>
            Fragrance
          </h1>
          <p style={{
            fontFamily: FONT_BODY,
            fontSize: 18, fontWeight: 400,
            color: '#ffffff', lineHeight: '27px',
            maxWidth: 845,
          }}>
            Essentia is a modern fragrance house dedicated to transforming scent into emotion. We craft refined, expressive perfumes through thoughtful composition, blending contemporary artistry with subtle storytelling. Each fragrance is designed to feel personal, immersive, and effortlessly elegant — inviting you to experience aroma not just as a scent, but as a reflection of mood, memory, and identity.
          </p>
        </div>
      </section>

      {/* ── FILTER + GRID ─────────────────────────────────────────── */}
      <section className="collection__body" style={{ padding: '0 64px 80px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>

          {/* Filter bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '28px 0 20px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            marginBottom: 32,
          }}>
            {/* Filters dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setFilterOpen(v => !v)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600,
                  color: '#ffffff', background: 'none', border: 'none',
                  cursor: 'pointer',
                }}
              >
                {activeCategory === 'All' ? 'Filters' : activeCategory}
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                  <path d="M1 1l7 7 7-7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>

              {filterOpen && (
                <div style={{
                  position: 'absolute', top: '100%', left: 0, marginTop: 8,
                  background: '#0f1f1c',
                  border: '1px solid rgba(61,148,129,0.25)',
                  borderRadius: 12, padding: '8px 0',
                  minWidth: 160, zIndex: 50,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                }}>
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setFilterOpen(false) }}
                      style={{
                        display: 'block', width: '100%',
                        padding: '9px 20px', textAlign: 'left',
                        fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500,
                        color: activeCategory === cat ? '#3d9481' : '#d2d2d2',
                        background: activeCategory === cat ? 'rgba(61,148,129,0.1)' : 'none',
                        border: 'none', cursor: 'pointer',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => { if (activeCategory !== cat) e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
                      onMouseLeave={e => { if (activeCategory !== cat) e.currentTarget.style.background = 'none' }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Results count */}
            <span style={{
              fontFamily: FONT_BODY, fontSize: 18, fontWeight: 600,
              color: '#ffffff',
            }}>
              {filtered.length} Results
            </span>
          </div>

          {/* Product grid */}
          {filtered.length > 0 ? (
            <div className="collection__grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '32px 24px',
            }}>
              {filtered.map(product => (
                <CollectionCard
                  key={product.id}
                  product={product}
                  onAdd={() => { addItem(product as any); openCart() }}
                />
              ))}
            </div>
          ) : (
            <p style={{
              fontFamily: FONT_BODY, fontSize: 16, color: '#777777',
              textAlign: 'center', padding: '60px 0',
            }}>
              No fragrances in this category.
            </p>
          )}

        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .collection__hero {
            height: 480px !important;
          }
          .collection__hero-text {
            padding: 0 24px 36px !important;
          }
          .collection__hero-text h1 {
            font-size: 36px !important;
            line-height: 1.2 !important;
          }
          .collection__hero-text p {
            font-size: 14px !important;
            line-height: 1.6 !important;
          }
          .collection__body {
            padding: 0 20px 60px !important;
          }
          .collection__grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 24px 16px !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .collection__hero {
            height: 520px !important;
          }
          .collection__hero-text {
            padding: 0 40px 40px !important;
          }
          .collection__body {
            padding: 0 32px 80px !important;
          }
          .collection__grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </main>
  )
}

// ── Product Card ──────────────────────────────────────────────────
function CollectionCard({ product, onAdd }: { product: any; onAdd: () => void }) {
  const [imgHovered, setImgHovered] = useState(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      <Link to={`/collection/${product.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        <div
          onMouseEnter={() => setImgHovered(true)}
          onMouseLeave={() => setImgHovered(false)}
          style={{
            width: '100%',
            aspectRatio: '304 / 313',
            background: '#ffffff',
            overflow: 'hidden',
            marginBottom: 8,
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center',
              display: 'block',
              transform: imgHovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        </div>
      </Link>

      <p style={{
        fontFamily: FONT_DISPLAY,
        fontSize: 16, fontWeight: 700,
        color: '#ffffff', lineHeight: '57px',
        margin: 0,
      }}>
        {product.name} - {product.type}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, lineHeight: '57px' }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: '#ffffff' }}>
          ${product.price.toFixed(2)}
        </span>
        {product.originalPrice && (
          <span style={{
            fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500,
            color: '#D2D2D2', textDecoration: 'line-through',
          }}>
            ${product.originalPrice.toFixed(2)}
          </span>
        )}
      </div>

      <AddToCartBtn onAdd={onAdd} />
    </div>
  )
}

function AddToCartBtn({ onAdd }: { onAdd: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onAdd}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500,
        color: hovered ? '#d4bc85' : '#c6a667',
        textDecoration: 'underline',
        background: 'none', border: 'none',
        cursor: 'pointer', padding: 0,
        textAlign: 'left', lineHeight: '57px',
        transition: 'color 0.2s',
      }}
    >
      Add to Cart
    </button>
  )
}