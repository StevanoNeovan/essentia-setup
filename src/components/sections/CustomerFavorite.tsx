import { useMemo } from 'react';
import SectionTitle from '../ui/SectionTitle';
import ProductCard from '../ui/ProductCard';
import { useCart } from '../../hooks/useCart';
import productsData from '../../data/products.json';

/**
 * CustomerFavoriteSection
 * Grid 3 produk featured dengan staggered reveal.
 * Animasi scroll dihandle oleh useScrollAnimation di parent (HomePage).
 */
export default function CustomerFavoriteSection() {
  const { addItem } = useCart();

  const featuredProducts = useMemo(
    () => productsData.filter((p) => p.featured).slice(0, 3),
    []
  );

  return (
    <section
      className="customer-favorite-section"
      id="customer-favorite"
      style={{
        position: 'relative',
        padding: '100px 0 80px',
        background: '#080e0d',
        overflow: 'hidden',
      }}
    >
      {/* Leaf decorations — parallax target */}
      <div
        className="leaf-decoration-left"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -120,
          top: 0,
          width: 420,
          height: 600,
          backgroundImage: "url('/assets/images/leaf-left.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <div
        className="leaf-decoration-right"
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: -80,
          bottom: 0,
          width: 380,
          height: 520,
          backgroundImage: "url('/assets/images/leaf-right.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionTitle align="center" className="section-title" style={{ marginBottom: 56 }}>
          CUSTOMER FAVORITE
        </SectionTitle>

        <div
          className="product-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 32,
            marginTop: 56,
          }}
        >
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              className="product-card"
              onAddToCart={() => addItem(product)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}