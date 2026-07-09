import { useState } from 'react'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const TESTIMONIALS = [
  { quote: "I love how the scent blends naturally with my skin. It feels clean, balanced, and perfect for both work and evening plans. A new essential in my routine.", name: "Julian Reyes", role: "Product Designer", rating: 5 },
  { quote: "Essentia captures emotions in a way no other brand does. The fragrance stays soft yet present throughout the day, and I constantly get compliments without even trying.", name: "Alina Hart", role: "Creative Director", rating: 4 },
  { quote: "Essentia's perfumes carry emotion. They're soft, expressive, and deeply memorable. I've already recommended them to all my friends.", name: "Hana Vierra", role: "Photographer", rating: 5 },
]

function TestimonialCard({ quote, name, role, rating }: typeof TESTIMONIALS[0]) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', padding: '28px 28px 40px',
        background: 'linear-gradient(323deg, rgba(198,166,103,0.05) 0%, rgba(61,148,129,0.05) 100%)',
        border: '1px solid #1a5c50', borderRadius: 32, overflow: 'hidden',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      <div aria-hidden="true" style={{
        position: 'absolute', top: 14, left: 12,
        fontFamily: FONT_DISPLAY, fontSize: 100, fontWeight: 700,
        color: 'rgba(226,211,171,0.5)', lineHeight: 0.7, pointerEvents: 'none',
      }}>"</div>

      <p style={{
        fontFamily: FONT_BODY, fontSize: 15, color: '#ffffff',
        lineHeight: 1.55, textAlign: 'center',
        marginBottom: 24, paddingTop: 44, position: 'relative', zIndex: 1,
      }}>
        {quote}
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 16 }}>
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} width="18" height="18" viewBox="0 0 20 20"
            style={{ fill: i < rating ? '#eac564' : '#e8e8e8', flexShrink: 0 }}>
            <path d="M10 1l2.39 7.26H19l-5.39 3.94 2.06 7.26L10 15.27l-5.67 4.19 2.06-7.26L1 7.26h6.61L10 1z"/>
          </svg>
        ))}
      </div>
      <p style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 700, color: '#ffffff', textAlign: 'center', marginBottom: 4 }}>{name}</p>
      <p style={{ fontFamily: FONT_BODY, fontSize: 14, color: '#a4a4a4', textAlign: 'center' }}>{role}</p>
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section" style={{ padding: '0px 64px', background: 'transparent' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <h2 className="anim-fade-up" style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 'clamp(28px, 3.5vw, 46px)',
          fontWeight: 700, color: '#ffffff',
          textAlign: 'center', marginBottom: 52,
        }}>
          Expressions of Gratitude
        </h2>
        <div
          className="testimonials__grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className={`anim-fade-up stagger-${i + 1}`}>
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .testimonials-section {
            padding: 60px 20px !important;
          }
          .testimonials__grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .testimonials-section {
            padding: 0 32px !important;
          }
          .testimonials__grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  )
}