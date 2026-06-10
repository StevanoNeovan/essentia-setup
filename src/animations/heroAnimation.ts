import { gsap, ScrollTrigger } from '../utils/gsapConfig';

/**
 * playHeroIntro()
 * Dipanggil sekali saat mount, SETELAH assets loaded.
 * NO ScrollTrigger — murni timeline berbasis waktu.
 */
export function playHeroIntro() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    gsap.set([
      '.hero__bg-overlay',
      '.hero__leaves-back',
      '.hero__bottle',
      '.hero__leaves-front',
      '.hero__headline',
      '.hero__subtitle-cta',
      '.navbar',
    ], { opacity: 1, y: 0, x: 0, scale: 1 });
    return;
  }

  // Set initial hidden state
  gsap.set('.hero__bg-overlay',    { opacity: 0 });
  gsap.set('.hero__leaves-back',   { opacity: 0, scale: 1.1 });
  gsap.set('.hero__bottle',        { opacity: 0, y: 40, scale: 0.92 });
  gsap.set('.hero__leaves-front',  { opacity: 0, x: -30 });
  gsap.set('.hero__headline',      { opacity: 0, y: 30 });
  gsap.set('.hero__subtitle-cta',  { opacity: 0, y: 20 });
  gsap.set('.navbar',              { opacity: 0, y: -20 });

  const tl = gsap.timeline({ delay: 0.3 });

  tl
    .to('.hero__bg-overlay', {
      opacity: 1, duration: 1.0, ease: 'power2.out',
    })
    .to('.hero__leaves-back', {
      opacity: 0.7, scale: 1, duration: 1.4, ease: 'power3.out',
    }, '-=0.6')
    .to('.hero__bottle', {
      opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out',
    }, '-=0.8')
    .to('.hero__leaves-front', {
      opacity: 0.6, x: 0, duration: 1.0, ease: 'power2.out',
    }, '-=0.6')
    .to('.hero__headline', {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
    }, '-=0.5')
    .to('.hero__subtitle-cta', {
      opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
    }, '-=0.4')
    .to('.navbar', {
      opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
    }, '-=0.8');

  return tl;
}

/**
 * initHeroScrollParallax()
 * Pin hero + parallax scroll per layer.
 * Sesuai Animation Spec A.3
 */
export function initHeroScrollParallax() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // Pin hero selama 200vh
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: '+=200%',
    pin: true,
    pinSpacing: true,
    scrub: 1,
  });

  // Background leaves — paling lambat
  gsap.to('.hero__leaves-back', {
    y: '-15%', scale: 1.15, opacity: 0.4, ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: 'top top', end: '+=200%', scrub: 1.5,
    },
  });

  // Bottle — sedang
  gsap.to('.hero__bottle', {
    y: '-8%', scale: 0.85, ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: 'top top', end: '+=100%', scrub: 1,
    },
  });

  // Front leaves — lebih cepat
  gsap.to('.hero__leaves-front', {
    y: '-25%', opacity: 0, ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: 'top top', end: '+=150%', scrub: 1,
    },
  });

  // Headline text
  gsap.to('.hero__headline', {
    y: '-20%', opacity: 0, ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: 'top top', end: '+=80%', scrub: 0.8,
    },
  });

  // Subtitle + CTA — paling cepat hilang
  gsap.to('.hero__subtitle-cta', {
    y: '-30%', opacity: 0, ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: 'top top', end: '+=60%', scrub: 0.6,
    },
  });
}

/**
 * initHeroOutro()
 * Wordmark "essentia" muncul oversized saat scroll.
 * Sesuai Animation Spec A.4
 */
export function initHeroOutro() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  gsap.set('.hero__wordmark-outro', {
    opacity: 0,
    scale: 2.5,
    color: '#123029',
  });

  // Wordmark appear
  gsap.to('.hero__wordmark-outro', {
    opacity: 1, ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: '+=80%', end: '+=100%', scrub: 1,
    },
  });

  // Wordmark scale down + fade
  gsap.to('.hero__wordmark-outro', {
    scale: 1, opacity: 0, ease: 'power2.inOut',
    scrollTrigger: {
      trigger: '.hero', start: '+=130%', end: '+=180%', scrub: 1,
    },
  });

  // Bottle fade completely
  gsap.to('.hero__bottle', {
    opacity: 0, ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: '+=100%', end: '+=130%', scrub: 0.5,
    },
  });
}
