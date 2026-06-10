import { useMemo, useEffect, useRef } from 'react'
import ProductCard from '../ui/ProductCard'
import { useCartStore } from '../../store/cartStore'
import productsData from '../../data/products.json'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"

export default function CustomerFavoriteSection() {
  const { addItem, openCart } = useCartStore()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  const featured = useMemo(() => productsData.filter(p => p.featured).slice(0, 3), [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    if (titleRef.current) observer.observe(titleRef.current)
    if (cardsRef.current) Array.from(cardsRef.current.children).forEach(c => observer.observe(c))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="customer-favorite-section"
      id="customer-favorite"
      style={{
        position: 'relative',
        padding: '100px 64px 80px',
        background: 'transparent',   // ← long-bg dari HomePage yang tampil
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <h2
          ref={titleRef}
          className="section-title anim-fade-up"
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 'clamp(20px, 2vw, 28px)',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#ffffff',
            textAlign: 'center',
            marginBottom: 52,
          }}
        >
          CUSTOMER FAVORITE
        </h2>

        <div
          ref={cardsRef}
          className="product-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}
        >
          {featured.map((product, i) => (
            <div key={product.id} className={`anim-fade-up stagger-${i + 1}`}>
              <ProductCard
                {...product}
                onAddToCart={() => { addItem(product); openCart() }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}