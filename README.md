# essentia
**"Where Scent Meets Identity"** — Frontend Website

---

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

Dev server berjalan di: `http://localhost:5173`

---

## 📁 Folder Structure

```
src/
├── animations/          ← GSAP modules (jangan taruh animasi di komponen)
│   ├── heroAnimation.ts
│   ├── scrollAnimations.ts
│   └── uiAnimations.ts
├── components/
│   ├── ui/              ← Atomic components (Button, Badge, Card...)
│   ├── layout/          ← Navbar, Footer, Layout
│   └── sections/        ← Hero, CustomerFavorite, About...
├── data/                ← Mock JSON data
│   ├── products.json
│   ├── articles.json
│   └── categories.json
├── hooks/               ← Custom hooks
│   └── useScrollAnimation.ts
├── pages/               ← Route-level components
├── store/               ← Zustand stores
│   ├── cartStore.ts
│   └── wishlistStore.ts
├── styles/
│   └── globals.css      ← CSS variables + base styles
└── utils/
    └── gsapConfig.ts    ← GSAP registration + defaults
```

---

## 🎨 Design System

Semua nilai desain ada di dokumen-dokumen ini (taruh di root project):
- `01_PRD.md` — Product requirements & milestones
- `02_DESIGN_TOKENS.md` — Colors, typography, spacing, shadows
- `03_ANIMATION_SPEC.md` — GSAP animation spec per section
- `04_COMPONENT_INVENTORY.md` — Component registry & props
- `05_PAGE_STRUCTURE_MAP.md` — HTML hierarchy & naming

---

## ⚡ GSAP Usage

**Selalu import dari `@utils/gsapConfig`, bukan langsung dari `gsap`:**
```ts
// ✅ Benar
import { gsap, ScrollTrigger } from '@utils/gsapConfig'

// ❌ Jangan
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
```

**Selalu pakai `gsap.context()` di useEffect:**
```ts
useEffect(() => {
  const ctx = gsap.context(() => {
    // animasi di sini
  })
  return () => ctx.revert() // wajib cleanup
}, [])
```

**Atau pakai hook:**
```ts
useScrollAnimation(() => {
  initScrollAnimations()
}, [])
```

---

## 🔧 Path Aliases

```ts
@/              → src/
@components/    → src/components/
@pages/         → src/pages/
@animations/    → src/animations/
@hooks/         → src/hooks/
@store/         → src/store/
@data/          → src/data/
@utils/         → src/utils/
```

---

## 📋 Development Rules

1. **Warna** — selalu dari `tailwind.config.js` atau CSS variables di `globals.css`
2. **Animasi** — semua GSAP code masuk ke `src/animations/`, bukan inline di komponen
3. **Data** — ambil dari `src/data/*.json`, jangan hardcode di komponen
4. **Komponen** — cek `04_COMPONENT_INVENTORY.md` sebelum buat baru
5. **Structure** — ikuti `05_PAGE_STRUCTURE_MAP.md` untuk class names dan hierarki
6. **Cleanup** — setiap `useEffect` dengan GSAP wajib return `ctx.revert()`

---

## 🗺️ Phase Progress

- [ ] **Phase 0** — Project Setup ← *kamu di sini*
- [ ] **Phase 1** — Layout Foundation (Navbar, Footer, base components)
- [ ] **Phase 2** — Hero Cinematic Animation
- [ ] **Phase 3** — Landing Page Sections
- [ ] **Phase 4** — Collection & Product Detail
- [ ] **Phase 5** — Cart, Checkout, Orders
- [ ] **Phase 6** — Auth, Quiz, Journal, About
- [ ] **Phase 7** — Polish & QA
