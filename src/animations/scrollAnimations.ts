import { gsap, ScrollTrigger } from '../utils/gsapConfig';

/**
 * initSectionTitleReveal()
 * Semua elemen dengan class .section-title
 * Sesuai Animation Spec B.1
 */
export function initSectionTitleReveal() {
  gsap.utils.toArray<HTMLElement>('.section-title').forEach((title) => {
    gsap.fromTo(
      title,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/**
 * initProductCardReveal()
 * Staggered reveal untuk setiap .product-grid
 * Sesuai Animation Spec B.2
 */
export function initProductCardReveal() {
  gsap.utils.toArray<HTMLElement>('.product-grid').forEach((grid) => {
    const cards = grid.querySelectorAll('.product-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/**
 * initAboutSectionReveal()
 * Image parallax kiri + text slide-up kanan
 * Sesuai Animation Spec B.3
 */
export function initAboutSectionReveal() {
  // Image parallax
  gsap.to('.about__image', {
    y: '-8%', ease: 'none',
    scrollTrigger: {
      trigger: '.about-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.5,
    },
  });

  // Text fade + slide-up
  gsap.fromTo(
    '.about__text-content',
    { opacity: 0, x: 30 },
    {
      opacity: 1, x: 0, duration: 1.0, ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top 70%',
        toggleActions: 'play none none none',
      },
    }
  );
}

/**
 * initLeafParallax()
 * Daun-daun dekoratif di Customer Favorite section
 * Sesuai Animation Spec B.4
 */
export function initLeafParallax() {
  gsap.to('.leaf-decoration-left', {
    y: '-12%', ease: 'none',
    scrollTrigger: {
      trigger: '.customer-favorite-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2,
    },
  });

  gsap.to('.leaf-decoration-right', {
    y: '-8%', ease: 'none',
    scrollTrigger: {
      trigger: '.customer-favorite-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2.5,
    },
  });
}

/**
 * initFadeInElements()
 * Generic fade-in untuk .anim-fade-in
 * Sesuai Animation Spec B.5
 */
export function initFadeInElements(container: Document | HTMLElement = document) {
  gsap.utils.toArray<HTMLElement>('.anim-fade-in', container).forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

/**
 * initNavbarScroll()
 * Navbar transparent → solid saat scroll melewati hero
 * Sesuai Animation Spec C.1
 */
export function initNavbarScroll() {
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'bottom top',
    onEnter: () => {
      gsap.to('.navbar', {
        backgroundColor: 'rgba(10, 20, 18, 0.95)',
        backdropFilter: 'blur(12px)',
        duration: 0.4,
        ease: 'power2.out',
      });
    },
    onLeaveBack: () => {
      gsap.to('.navbar', {
        backgroundColor: 'transparent',
        backdropFilter: 'none',
        duration: 0.4,
        ease: 'power2.out',
      });
    },
  });
}

/**
 * openCartDrawer() / closeCartDrawer()
 * Sesuai Animation Spec C.2
 */
export function openCartDrawer() {
  gsap.fromTo('.cart-drawer',
    { x: '100%' },
    { x: '0%', duration: 0.45, ease: 'power3.out' }
  );
  gsap.fromTo('.cart-overlay',
    { opacity: 0, display: 'block' },
    { opacity: 1, duration: 0.3, ease: 'power2.out' }
  );
  document.body.style.overflow = 'hidden';
}

export function closeCartDrawer() {
  gsap.to('.cart-drawer', { x: '100%', duration: 0.4, ease: 'power3.in' });
  gsap.to('.cart-overlay', {
    opacity: 0, duration: 0.3, ease: 'power2.in',
    onComplete: () => {
      const overlay = document.querySelector<HTMLElement>('.cart-overlay');
      if (overlay) {
        overlay.style.display = 'none';
      }
    },
  });
  document.body.style.overflow = '';
}
