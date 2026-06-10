import { useEffect } from 'react'
import HeroSection from '../components/sections/HeroSection'
import CustomerFavoriteSection from '../components/sections/CustomerFavoriteSection'
import AboutSection from '../components/sections/AboutSection'
import FreshReleasesSection from '../components/sections/FreshReleasesSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import NewsletterSection from '../components/sections/NewsletterSection'

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target) }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    const timer = setTimeout(() => {
      document.querySelectorAll('.anim-fade-up, .anim-fade-in').forEach(el => observer.observe(el))
    }, 100)
    return () => { clearTimeout(timer); observer.disconnect() }
  }, [])

  return (
    <main id="home" style={{ position: 'relative' }}>

      {/* Dark base — area di luar long-bg tetap gelap */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: -1,
        background: '#080e0d', pointerEvents: 'none',
      }} />

      {/*
        Long background — satu gambar mengalir dari Hero sampai Newsletter.
        Semua section pakai background: transparent sehingga ini tembus.
      */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 0,
        backgroundImage: "url('/assets/images/long-bg6.png')",
        backgroundSize: '100% auto',
        backgroundPosition: 'top center',
        //repeat background bagian bawahnya aja, gi
        backgroundRepeat: 'repeat',
        pointerEvents: 'none',
      }} />

      {/* Sections — posisi di atas background layer */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection />
        <CustomerFavoriteSection />
        <AboutSection />
        <FreshReleasesSection />
        <TestimonialsSection />
        <NewsletterSection />
      </div>

    </main>
  )
}