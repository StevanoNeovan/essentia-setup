import { useEffect } from 'react'
import Button from '../ui/Button'
import { gsap } from '../../utils/gsapConfig'
import { ScrollTrigger } from '../../utils/gsapConfig'

const FONT_DISPLAY = "'Plus Jakarta Sans', sans-serif"
const FONT_BODY    = "Inter, sans-serif"

export default function HeroSection() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {

      // ── INTRO ────────────────────────────────────────────────────
      // Set hidden SETELAH mount (tidak di inline style),
      // sehingga kalau GSAP gagal, konten tetap visible
      gsap.set('.hero__headline',     { opacity: 0, y: 40 })
      gsap.set('.hero__subtitle-cta', { opacity: 0, y: 24 })
      gsap.set('.navbar',             { opacity: 0, y: -20 })

      const tl = gsap.timeline({ delay: 0.2 })
      tl
        .to('.hero__headline', {
          opacity: 1, y: 0, duration: 1.0, ease: 'power3.out'
        })
        .to('.hero__subtitle-cta', {
          opacity: 1, y: 0, duration: 0.8, ease: 'power2.out'
        }, '-=0.5')
        .to('.navbar', {
          opacity: 1, y: 0, duration: 0.6, ease: 'power2.out'
        }, '-=0.6')

      // ── PARALLAX: bg bergerak lebih lambat dari konten ────────────
      gsap.to('.hero__bg-image', {
        y: '20%', ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })

      // ── KONTEN FADE pada scroll ──────────────────────────────────
      // Start lebih lambat (20% bukan 0%) agar konten sempat terbaca
          gsap.to('.hero__headline', {
        y: '-12%',
        opacity: 0,
        ease: 'none',
        overwrite: 'auto',
        scrollTrigger: {
          trigger: '.hero',
          start: '25% top',
          end: '65% top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
          gsap.to('.hero__subtitle-cta', {
        y: '-16%',
        opacity: 0,
        ease: 'none',
        overwrite: 'auto',
        scrollTrigger: {
          trigger: '.hero',
          start: '20% top',
          end: '50% top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })

      // ── WORDMARK OUTRO ───────────────────────────────────────────
      gsap.set('.hero__wordmark-outro', { opacity: 0, scale: 2.5 })
      gsap.to('.hero__wordmark-outro', {
        opacity: 1, ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: '60% top', end: '75% top', scrub: 1, invalidateOnRefresh: true,
        },
      })
      gsap.to('.hero__wordmark-outro', {
        scale: 1, opacity: 0, ease: 'power2.inOut',
        scrollTrigger: {
          trigger: '.hero',
          start: '78% top', end: '95% top', scrub: 1, invalidateOnRefresh: true,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" style={{
      position: 'relative',
      height: '100vh',
      minHeight: 700,
      overflow: 'hidden',
    }}>

      {/* Flat background image — parallax target */}
      <div className="hero__bg-image" style={{
        position: 'absolute',
        top: '-20%', left: 0, right: 0, bottom: '-20%',
        zIndex: 0,
        backgroundImage: "url('/assets/images/long-bg.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundRepeat: 'no-repeat',
        willChange: 'transform',
      }} />

      {/* Gradient overlay — bottom fade */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: `linear-gradient(
          180deg,
          rgba(10,20,18,0.15) 0%,
          rgba(10,20,18,0.05) 25%,
          rgba(10,20,18,0.40) 60%,
          rgba(10,20,18,0.90) 100%
        )`,
      }} />

      {/* Content — opacity 1 by default, GSAP akan set ke 0 lalu animate in */}
        <div
          className="hero__content"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 4,
          }}
        >

          {/* Headline */}
              <h1
          className="hero__headline"
          style={{
            position: 'absolute',
            top: '120px',
            left: '60px',

            margin: 0,
            marginTop: 'clamp(24px, 4vw, 48px)',

            fontFamily: FONT_DISPLAY,
            fontSize: 'clamp(48px, 6.5vw, 92px)',
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: '-0.02em',
            color: '#fff',

            width: 'fit-content',
            whiteSpace: 'nowrap',
          }}
        >
          LET THE AROMA SPEAK
          <br />
          FOR YOU
        </h1>

          {/* CTA */}
          <div
            className="hero__subtitle-cta"
            style={{
              position: 'absolute',

              right: '64px',
              bottom: '120px',

              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 20,

              maxWidth: 340,
            }}
          >
            <p
              style={{
                fontFamily: FONT_BODY,
                fontSize: 17,
                fontWeight: 600,
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.55,
                margin: 0,
              }}
            >
              A collection that captures emotions
              <br />
              through subtle, lasting notes.
            </p>

            <Button variant="outline" iconRight>
              Explore Collection
            </Button>
          </div>

        </div>

      {/* Wordmark outro */}
      <div className="hero__wordmark-outro" aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 5,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none', userSelect: 'none',
        fontFamily: FONT_DISPLAY,
        fontSize: 'clamp(80px, 15vw, 200px)',
        fontWeight: 800, letterSpacing: '-0.04em',
        color: '#123029',
        opacity: 0,   // starts hidden, GSAP reveals on scroll
      }}>
        essentia
      </div>

    </section>
  )
}