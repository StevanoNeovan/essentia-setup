import { useEffect } from 'react';
import { ScrollTrigger } from '../utils/gsapConfig';
import {
  initSectionTitleReveal,
  initProductCardReveal,
  initAboutSectionReveal,
  initLeafParallax,
  initFadeInElements,
  initNavbarScroll,
} from '../animations/scrollAnimations';
import { gsap } from '../utils/gsapConfig';

/**
 * useScrollAnimation
 * Inisialisasi semua scroll animations untuk HomePage.
 * Wajib dipanggil setelah DOM siap (di useEffect).
 * Cleanup otomatis saat unmount via gsap.context().revert()
 */
export function useScrollAnimation() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      initSectionTitleReveal();
      initProductCardReveal();
      initAboutSectionReveal();
      initLeafParallax();
      initFadeInElements();
      initNavbarScroll();
    });

    return () => ctx.revert(); // wajib cleanup
  }, []);
}
