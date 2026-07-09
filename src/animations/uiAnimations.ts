/**
 * uiAnimations.ts
 * ─────────────────────────────────────────────────────────────
 * Micro-animations untuk UI elements: navbar, cart drawer,
 * button hover. Spec: 03_ANIMATION_SPEC.md – Bagian C
 * ─────────────────────────────────────────────────────────────
 */

import { gsap, ScrollTrigger } from '@/utils/gsapConfig'

const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ─────────────────────────────────────────────────────────────
// C.1 — Navbar Transparent → Solid on Scroll
// ─────────────────────────────────────────────────────────────
export function initNavbarScroll(): void {
  if (prefersReducedMotion()) return

  ScrollTrigger.create({
    trigger: '.hero',
    start: 'bottom top',
    onEnter: () => {
      gsap.to('.navbar', {
        backgroundColor: 'rgba(10, 20, 18, 0.95)',
        backdropFilter: 'blur(12px)',
        duration: 0.4,
        ease: 'power2.out',
      })
    },
    onLeaveBack: () => {
      gsap.to('.navbar', {
        backgroundColor: 'transparent',
        backdropFilter: 'none',
        duration: 0.4,
        ease: 'power2.out',
      })
    },
  })
}

// ─────────────────────────────────────────────────────────────
// C.2 — Cart Drawer Open/Close
// Dipanggil langsung dari CartDrawer component
// ─────────────────────────────────────────────────────────────
export function openCartDrawer(onComplete?: () => void): void {
  gsap.fromTo(
    '.cart-drawer',
    { x: '100%' },
    {
      x: '0%',
      duration: 0.45,
      ease: 'power3.out',
      onComplete,
    }
  )
  gsap.fromTo(
    '.cart-overlay',
    { opacity: 0 },
    { opacity: 1, duration: 0.3, ease: 'power2.out' }
  )
  // Prevent body scroll
  document.body.style.overflow = 'hidden'
}

export function closeCartDrawer(onComplete?: () => void): void {
  gsap.to('.cart-drawer', {
    x: '100%',
    duration: 0.4,
    ease: 'power3.in',
    onComplete,
  })
  gsap.to('.cart-overlay', {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in',
  })
  // Restore body scroll
  document.body.style.overflow = ''
}

// ─────────────────────────────────────────────────────────────
// C.3 — Button Hover (subtle scale)
// Dipanggil sekali pada mount, applies ke semua .btn-hover
// ─────────────────────────────────────────────────────────────
export function initButtonHover(): void {
  if (prefersReducedMotion()) return

  document.querySelectorAll<HTMLElement>('.btn-hover').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, { scale: 1.03, duration: 0.25, ease: 'power2.out' })
    })
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { scale: 1, duration: 0.25, ease: 'power2.out' })
    })
  })
}

// ─────────────────────────────────────────────────────────────
// C.4 — Page Transition Helpers
// Dipanggil saat navigate antar pages
// ─────────────────────────────────────────────────────────────
export function pageEnter(element: HTMLElement): void {
  if (prefersReducedMotion()) return

  gsap.fromTo(
    element,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
  )
}

export function pageExit(element: HTMLElement, onComplete?: () => void): void {
  if (prefersReducedMotion()) {
    onComplete?.()
    return
  }

  gsap.to(element, {
    opacity: 0,
    y: -12,
    duration: 0.25,
    ease: 'power2.in',
    onComplete,
  })
}
