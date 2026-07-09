import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import productsData from '../data/products.json'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const PRODUCTS_EXTENDED: Record<string, any> = {
  'lotus-mirage': {
    topNotes:    'Fresh Water Accord, Bergamot, Dewy Pear',
    middleNotes: 'Lotus Blossom, White Peony, Soft Jasmine',
    bottomNotes: 'Clean Musk, Sandalwood, Amber Mist',
    description: 'Lotus Mirage is a serene aquatic–floral fragrance inspired by still waters and blooming lotus petals. It opens with a soft, dewy freshness that feels light and airy, before unfolding into a gentle floral heart that is calm, pure, and quietly captivating. Subtle watery accords and smooth musks linger on the skin, creating an elegant trail that evokes balance, clarity, and effortless grace — like drifting across a tranquil lake at dawn.',
    rating: 4.8,
    reviews: [
      { id: 1, name: 'Sophie',  city: 'Surabaya', rating: 5, title: 'EXQUISITE FRAGRANCE', number: 1, date: '11 days ago', text: 'The scent is absolutely divine. Long-lasting and sophisticated. I receive compliments every time I wear it. Worth every penny.', recommend: true },
      { id: 2, name: 'Renna',   city: 'Surabaya', rating: 5, title: 'LOVE ESSENTIA!',      number: 2, date: '11 days ago', text: 'Great purchase experience, Arrived safe and well packaged.', recommend: true },
      { id: 3, name: 'Shieny',  city: 'Surabaya', rating: 4, title: 'FRAGRANCE GUY',       number: 3, date: '11 days ago', text: 'I bought this for my wife for Christmas. She really love the fragrance. She discovered the fragrance during black Friday 2024 at Neiman Marcus in Tyson Corner. It is her go to fragrance.', recommend: true },
    ],
    ratingBreakdown: { 5: 2, 4: 1, 3: 0, 2: 0, 1: 0 },
  },
}

const DEFAULT_EXTENDED = {
  topNotes: 'Bergamot, Lemon, Pink Pepper',
  middleNotes: 'Rose, Jasmine, Iris',
  bottomNotes: 'Musk, Sandalwood, Amber',
  description: 'A carefully composed fragrance that captures the essence of its character — blending carefully selected notes into a unified, lasting experience that feels both familiar and entirely your own.',
  rating: 4.8,
  reviews: [
    { id: 1, name: 'Sophie',  city: 'Surabaya', rating: 5, title: 'EXQUISITE FRAGRANCE', number: 1, date: '11 days ago', text: 'The scent is absolutely divine. Long-lasting and sophisticated. I receive compliments every time I wear it. Worth every penny.', recommend: true },
    { id: 2, name: 'Renna',   city: 'Surabaya', rating: 5, title: 'LOVE ESSENTIA!',      number: 2, date: '11 days ago', text: 'Great purchase experience, Arrived safe and well packaged.', recommend: true },
    { id: 3, name: 'Shieny',  city: 'Surabaya', rating: 4, title: 'FRAGRANCE GUY',       number: 3, date: '11 days ago', text: 'I bought this for my wife for Christmas. She really love the fragrance. She discovered the fragrance during black Friday 2024 at Neiman Marcus in Tyson Corner. It is her go to fragrance.', recommend: true },
  ],
  ratingBreakdown: { 5: 2, 4: 1, 3: 0, 2: 0, 1: 0 },
}

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20"
          style={{ fill: i <= Math.round(rating) ? '#eac564' : '#e8e8e8', flexShrink: 0 }}>
          <path d="M10 1l2.39 7.26H19l-5.39 3.94 2.06 7.26L10 15.27l-5.67 4.19 2.06-7.26L1 7.26h6.61L10 1z"/>
        </svg>
      ))}
    </div>
  )
}

export default function ProductDetailPage() {
  const { id } = useParams()
  const { addItem, openCart } = useCartStore()
  const [qty, setQty] = useState(1)

  const product  = productsData.find(p => p.id === id || p.slug === id)
  const extended = (id && PRODUCTS_EXTENDED[id]) ? PRODUCTS_EXTENDED[id] : DEFAULT_EXTENDED

  if (!product) {
    return (
      <main style={{ paddingTop: 120, textAlign: 'center', minHeight: '60vh', background: '#080e0d' }}>
        <p style={{ color: '#a4a4a4', fontFamily: FONT_BODY }}>Product not found.</p>
        <Link to="/collection" style={{ color: '#3d9481', display: 'inline-block', marginTop: 16 }}>
          ← Back to Collection
        </Link>
      </main>
    )
  }

  const related = productsData.filter(p => p.id !== product.id).slice(0, 3)
  const totalReviews = extended.reviews.length
  const breakdown = extended.ratingBreakdown as Record<number, number>

  return (
    <main style={{ background: '#080e0d', minHeight: '100vh', paddingTop: 72 }}>

      {/* ── PRODUCT MAIN ─────────────────────────────────────────── */}
      <section className="pd__main-section" style={{ padding: '0 66px 80px' }}>
        <div
          className="pd__main-grid"
          style={{
            maxWidth: 1320, margin: '0 auto',
            display: 'grid', gridTemplateColumns: '675fr 574fr',
            gap: 64, alignItems: 'start',
            paddingTop: 100,
          }}
        >
          {/* LEFT — image */}
          <div style={{
            overflow: 'hidden',
            background: '#0f1f1c',
            aspectRatio: '675 / 695',
          }}>
            <img
              src={product.image} alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          {/* RIGHT — info */}
          <div style={{ paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 0 }}>
            <h1 style={{
              fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 700,
              color: '#ffffff', lineHeight: '57px', marginBottom: 24,
            }}>
              {product.name} - {product.type}
            </h1>

            <p style={{
              fontFamily: FONT_BODY, fontSize: 18, fontWeight: 400,
              color: '#ffffff', lineHeight: '27px',
              marginBottom: 32, textAlign: 'justify',
            }}>
              {extended.description}
            </p>

            {/* Notes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
              {[
                ['Top Notes',    extended.topNotes],
                ['Middle Notes', extended.middleNotes],
                ['Bottom Notes', extended.bottomNotes],
              ].map(([label, value]) => (
                <div key={label}>
                  <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 700, color: '#ffffff', lineHeight: '27px' }}>{label}</p>
                  <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 400, color: '#ffffff', lineHeight: '27px' }}>{value}</p>
                </div>
              ))}
            </div>

            {/* Review count link */}
            <p style={{
              fontFamily: FONT_BODY, fontSize: 18, fontWeight: 400,
              color: '#ffffff', lineHeight: '27px', marginBottom: 16,
            }}>
              Review{' '}
              <span style={{ color: '#c6a667' }}>(</span>
              <span style={{ color: '#c6a667', textDecoration: 'underline' }}>{totalReviews}</span>
              <span style={{ color: '#c6a667' }}>)</span>
            </p>

            {/* Pricing */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 20 }}>
              <span style={{ fontFamily: FONT_BODY, fontSize: 40, fontWeight: 500, color: '#ffffff', lineHeight: '57px' }}>
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 500, color: '#D2D2D2', textDecoration: 'line-through', lineHeight: '57px' }}>
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Qty selector */}
            <div style={{ marginBottom: 16 }}>
              <QtySelector value={qty} onChange={setQty} />
            </div>

            {/* Add to Cart */}
            <AddCartBtn onClick={() => { addItem({ ...product, quantity: qty } as any); openCart() }} />
          </div>
        </div>
      </section>

      {/* ── YOU MAY ALSO LIKE ─────────────────────────────────────── */}
      <section className="pd__related-section" style={{ padding: '0 66px 80px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: FONT_DISPLAY, fontSize: 48, fontWeight: 600,
            color: '#ffffff', lineHeight: '84px', textAlign: 'center', marginBottom: 32,
          }}>
            YOU MAY ALSO LIKE
          </h2>

          <div className="pd__related-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 72, alignItems: 'start' }}>
            {related.map(p => (
              <RelatedCard key={p.id} product={p}
                onAdd={() => { addItem(p as any); openCart() }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEW SECTION ───────────────────────────────────────── */}
      <section className="pd__review-section" style={{ padding: '0 66px 120px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>

          <h2 style={{
            fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 600,
            color: '#ffffff', lineHeight: '84px', textAlign: 'center', marginBottom: 40,
          }}>
            Review
          </h2>

          {/* Rating summary row */}
          <div className="pd__rating-summary" style={{
            display: 'grid', gridTemplateColumns: '576px 1fr',
            gap: 80, marginBottom: 40, alignItems: 'start',
          }}>
            {/* Left — Rating snapshot */}
            <div>
              <p style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400, color: '#ffffff', textTransform: 'uppercase', letterSpacing: 0.35, marginBottom: 4 }}>
                Rating Snapshot
              </p>
              <p style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400, color: '#ffffff', marginBottom: 16 }}>
                Select a row below to filter reviews.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[5,4,3,2,1].map(star => {
                  const count = breakdown[star] ?? 0
                  const max = Math.max(...Object.values(breakdown) as number[])
                  const pct = max > 0 ? (count / max) * 100 : 0
                  return (
                    <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <span style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#ffffff', width: 48 }}>{star} stars</span>
                      <div style={{ flex: 1, height: 8, background: '#ffffff', borderRadius: 9999, overflow: 'hidden' }}>
                        <div style={{
                          width: `${pct}%`, height: '100%',
                          background: '#3d9481', borderRadius: 9999,
                          transition: 'width 0.4s ease',
                        }} />
                      </div>
                      <span style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#ffffff', width: 24, textAlign: 'right' }}>{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right — Overall rating */}
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 400, color: '#ffffff', textTransform: 'uppercase', letterSpacing: 0.35, marginBottom: 12 }}>
                Overall Rating
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 8 }}>
                <span style={{ fontFamily: FONT_BODY, fontSize: 60, fontWeight: 400, color: '#ffffff', lineHeight: 1 }}>
                  {extended.rating}
                </span>
                <div>
                  <Stars rating={extended.rating} size={18} />
                  <p style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#ffffff', textDecoration: 'underline', marginTop: 4 }}>
                    {totalReviews} Reviews
                  </p>
                </div>
              </div>
              <p style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#ffffff' }}>
                {Math.round((breakdown[5] + breakdown[4]) / totalReviews * 100)}% reviewers recommend this product
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: 'rgba(255,255,255,0.25)', marginBottom: 40 }} />

          {/* Review list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
            {extended.reviews.map((review: any, i: number) => (
              <div key={review.id}>
                <div className="pd__review-item" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 32 }}>

                  {/* Left — reviewer info */}
                  <div>
                    <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500, color: '#ffffff', lineHeight: '27px' }}>
                      {review.name}
                    </p>
                    <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500, color: '#ffffff', lineHeight: '27px' }}>
                      {review.city}
                    </p>
                    <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500, color: '#ffffff', lineHeight: '27px', marginTop: 8 }}>
                      Review {review.number}
                    </p>
                  </div>

                  {/* Right — review content */}
                  <div>
                    <Stars rating={review.rating} size={13} />
                    <p style={{
                      fontFamily: FONT_BODY, fontSize: 24, fontWeight: 700,
                      color: '#ffffff', textTransform: 'uppercase', letterSpacing: 0.35,
                      lineHeight: '20px', marginTop: 8, marginBottom: 4,
                    }}>
                      {review.title}
                    </p>
                    <p style={{ fontFamily: FONT_BODY, fontSize: 18, fontWeight: 500, color: '#ffffff', lineHeight: '27px', marginBottom: 8 }}>
                      {review.date}
                    </p>
                    <p style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: '#ffffff', lineHeight: '26px', marginBottom: 12 }}>
                      {review.text}
                    </p>
                    {review.recommend && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                          <path d="M1 4l3 3L10 1" stroke="#4baf82" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: '#ffffff' }}>
                          Yes, I recommend this product.
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {i < extended.reviews.length - 1 && (
                  <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginTop: 48 }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        /* ── Mobile ── */
        @media (max-width: 768px) {
          .pd__main-section {
            padding: 0 20px 60px !important;
          }
          .pd__main-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            padding-top: 40px !important;
          }
          .pd__main-grid h1 {
            font-size: 28px !important;
            line-height: 1.2 !important;
            margin-bottom: 16px !important;
          }
          .pd__main-grid p {
            font-size: 15px !important;
          }

          .pd__related-section {
            padding: 0 20px 60px !important;
          }
          .pd__related-section h2 {
            font-size: 28px !important;
            line-height: 1.3 !important;
          }
          .pd__related-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }

          .pd__review-section {
            padding: 0 20px 80px !important;
          }
          .pd__rating-summary {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .pd__review-item {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }

        /* ── Tablet ── */
        @media (min-width: 769px) and (max-width: 1024px) {
          .pd__main-section {
            padding: 0 32px 80px !important;
          }
          .pd__main-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 40px !important;
            padding-top: 60px !important;
          }
          .pd__main-grid h1 {
            font-size: 32px !important;
            line-height: 1.2 !important;
          }

          .pd__related-section {
            padding: 0 32px 80px !important;
          }
          .pd__related-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 32px !important;
          }

          .pd__review-section {
            padding: 0 32px 80px !important;
          }
          .pd__rating-summary {
            grid-template-columns: 1fr 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </main>
  )
}

// ── Qty Selector ────────────────────────────────────────────────
function QtySelector({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center',
      background: 'rgba(21,64,57,0.20)',
      borderRadius: 22, border: '0.92px solid rgba(240,232,207,0.30)',
      padding: '4px 12px', gap: 16,
    }}>
      <button onClick={() => onChange(Math.max(1, value - 1))}
        style={{ color: '#ffffff', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
          <rect x="0.5" y="0.5" width="18" height="18" stroke="white" strokeWidth="1.57"/>
        </svg>
      </button>
      <span style={{ fontFamily: FONT_BODY, fontSize: 21, fontWeight: 700, color: '#ffffff', minWidth: 20, textAlign: 'center', lineHeight: '42px' }}>
        {value}
      </span>
      <button onClick={() => onChange(value + 1)}
        style={{ color: '#ffffff', background: 'none', border: 'none', cursor: 'pointer', width: 25, height: 25, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
          <rect x="0.5" y="0.5" width="20" height="20" fill="white"/>
        </svg>
      </button>
    </div>
  )
}

// ── Add to Cart Button ──────────────────────────────────────────
function AddCartBtn({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: FONT_BODY, fontSize: 24, fontWeight: 500,
        color: hovered ? '#d4bc85' : '#c6a667',
        textDecoration: 'underline',
        background: 'none', border: 'none', cursor: 'pointer',
        padding: 0, lineHeight: '57px', transition: 'color 0.2s',
        textAlign: 'left',
      }}
    >
      Add to Cart
    </button>
  )
}

// ── Related Card ────────────────────────────────────────────────
function RelatedCard({ product, onAdd }: { product: any; onAdd: () => void }) {
  const [hovered, setHovered] = useState(false)
  const [addHovered, setAddHovered] = useState(false)

  return (
    <div>
      <Link to={`/collection/${product.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            width: '100%', aspectRatio: '335/435',
            borderRadius: 32, overflow: 'hidden',
            marginBottom: 12,
          }}
        >
          <img src={product.image} alt={product.name}
            style={{
              width: '100%', height: '100%', objectFit: 'cover', display: 'block',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        </div>
      </Link>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 2 }}>
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 32, fontWeight: 700, color: '#ffffff', lineHeight: '57px' }}>
          {product.name}
        </span>
      </div>
      <p style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: '#ffffff', lineHeight: '57px' }}>
        [ {product.volume} ]
      </p>
      <p style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 400, color: '#ffffff', lineHeight: '57px' }}>
        {product.type}
      </p>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 500, color: '#ffffff', lineHeight: '57px' }}>
          ${product.price.toFixed(2)}
        </span>
        {product.originalPrice && (
          <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: '#D2D2D2', textDecoration: 'line-through', lineHeight: '57px' }}>
            ${product.originalPrice.toFixed(2)}
          </span>
        )}
      </div>

      <button
        onClick={onAdd}
        onMouseEnter={() => setAddHovered(true)}
        onMouseLeave={() => setAddHovered(false)}
        style={{
          fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 400,
          color: addHovered ? '#d4bc85' : '#c6a667',
          textDecoration: 'underline', textTransform: 'uppercase',
          background: 'none', border: 'none', cursor: 'pointer',
          padding: 0, lineHeight: '57px', transition: 'color 0.2s',
        }}
      >
        ADD TO CART
      </button>
    </div>
  )
}