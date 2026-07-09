import { useEffect, useRef } from 'react'
import React from 'react'
import Button from '../ui/Button'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

const FEATURES = [
  {
    icon: (
      <svg width="34" height="34" viewBox="0 0 43 43" fill="none">
        <rect x="19.6" y="9.7" width="3.6" height="12.9" rx="1.8" stroke="#C9A86A" strokeWidth="3.2"/>
        <rect x="3.6" y="3.6" width="35.7" height="35.7" rx="5" stroke="#C9A86A" strokeWidth="3.2"/>
      </svg>
    ),
    title: 'Long Lasting', desc: '12+ hour wear time',
  },
  {
    icon: (
      <svg width="34" height="34" viewBox="0 0 43 43" fill="none">
        <path d="M9.8 39.3c-3.6-3.6-6.2-9-6.2-14.6 0-10.7 8.7-19.4 19.4-19.4s19.4 8.7 19.4 19.4c0 5.6-2.6 11-6.2 14.6" stroke="#C9A86A" strokeWidth="3.2" strokeLinecap="round"/>
        <path d="M7.2 21.4c1.6-4.8 5.7-8.7 10.7-10.2" stroke="#C9A86A" strokeWidth="3.2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Natural Essence', desc: '100% Organic Ingredients',
  },
  {
    icon: (
      <svg width="34" height="34" viewBox="0 0 43 43" fill="none">
        <rect x="3.6" y="3.6" width="35.7" height="35.7" rx="5" stroke="#C9A86A" strokeWidth="3.2"/>
        <rect x="3.6" y="28.6" width="7.1" height="7.1" stroke="#C9A86A" strokeWidth="3.2"/>
      </svg>
    ),
    title: 'Fresh & Elegant', desc: 'Sophisticated scent profiles',
  },
]

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '28px 24px 36px',
        background: 'linear-gradient(323deg, rgba(198,166,103,0.05) 0%, rgba(61,148,129,0.05) 100%)',
        border: '1px solid #1a5c50', borderRadius: 32,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      <div style={{
        width: 72, height: 72, borderRadius: '50%',
        background: 'rgba(201,168,106,0.10)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {icon}
      </div>
      <p style={{ fontFamily: FONT_DISPLAY, fontSize: 15, fontWeight: 700, color: '#ffffff', textAlign: 'center' }}>{title}</p>
      <p style={{ fontFamily: FONT_BODY, fontSize: 12, color: '#a4a4a4', textAlign: 'center' }}>{desc}</p>
    </div>
  )
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRef     = useRef<HTMLImageElement>(null)
  const textRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    if (imgRef.current)  observer.observe(imgRef.current)
    if (textRef.current) observer.observe(textRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current
      const img = imgRef.current
      if (!section || !img) return
      const rect = section.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
      img.style.transform = `translateY(${(progress - 0.5) * -50}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="about-section"
      id="about"
      style={{
        padding: '0px 64px',
        background: 'transparent',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div
          className="about__hero-grid"
          style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            alignItems: 'center', gap: 80, marginBottom: 60,
          }}
        >
          {/* Image */}
          <div className="about__image-wrapper" style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '4/5', background: 'transparent' }}>
            <img
              ref={imgRef}
              className="about__image anim-fade-in"
              src="/assets/images/about-image.png"
              alt="About Essentia"
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '80% center', willChange: 'transform' }}
            />
          </div>

          {/* Text */}
          <div ref={textRef} className="about__text-content anim-fade-up">
            <h2 style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 'clamp(22px, 3vw, 38px)', fontWeight: 600,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              color: '#ffffff', marginBottom: 28, lineHeight: 1.1,
            }}>
              ABOUT ESSENTIA
            </h2>
            {[
              'We believe fragrance is an invisible language — capable of expressing what words cannot. Through soft, bold, and captivating notes, Essentia creates perfumes that celebrate identity, feeling, and the intimate moments that define you.',
              'Each blend is thoughtfully crafted to linger with intention — whispering warmth, confidence, and character. Our mission is to create fragrances that become part of your personal narrative, accompanying you through the memories you make and the moments you cherish.',
              'We explore the art of perfumery with curiosity and depth, carefully balancing tradition and innovation. Every Essentia scent is a tribute to the beauty of contrasts — all harmonized to create an experience that feels uniquely yours.',
            ].map((p, i) => (
              <p key={i} style={{ fontFamily: FONT_BODY, fontSize: 15, color: '#ffffff', lineHeight: 1.55, marginBottom: 16, textAlign: 'justify' }}>
                {p}
              </p>
            ))}
            <div style={{ marginTop: 24 }}>
              <Button variant="outline" iconRight={true}>Know More</Button>
            </div>
          </div>
        </div>

        {/* Unified Feature Container */}
        <div
          className="about__features-container"
          style={{
            maxWidth: 1500,
            margin: '-130px auto 0',
            padding: '60px 50px',
            background: 'linear-gradient(323deg, rgba(198,166,103,0.05) 0%, rgba(61,148,129,0.05) 100%)',
            backdropFilter: 'blur(50px)',
            WebkitBackdropFilter: 'blur(50px)',
            border: '1px solid #1a5c50',
            boxShadow: `0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08)`,
            borderRadius: 36,
          }}
        >
          <div
            className="about__features-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 40,
            }}
          >
            {FEATURES.map((feature, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                {/* Circle */}
                <div
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: '50%',
                    background: 'rgba(201,168,106,0.10)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                  }}
                >
                  {feature.icon}
                </div>

                <h3
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: 10,
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: 14,
                    color: '#a4a4a4',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-section {
            padding: 60px 20px !important;
          }
          .about__hero-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            margin-bottom: 32px !important;
          }
          .about__image-wrapper {
            aspect-ratio: 4/3 !important;
          }
          .about__features-container {
            margin: 0 auto !important;
            padding: 36px 24px !important;
            border-radius: 24px !important;
          }
          .about__features-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .about-section {
            padding: 0 32px !important;
          }
          .about__hero-grid {
            gap: 40px !important;
          }
          .about__features-container {
            margin: -60px auto 0 !important;
            padding: 48px 32px !important;
          }
          .about__features-grid {
            gap: 24px !important;
          }
        }
      `}</style>
    </section>
  )
}