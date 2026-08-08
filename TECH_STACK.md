# Karpanai Website — Tech Stack & Animation Architecture

**Purpose:** Locked-in frontend stack for a **polished, animated** marketing site — not plain HTML/CSS. Static output for Netlify or Amplify.

**Related:** [BRAND_DESIGN.md](BRAND_DESIGN.md) · [SITE_PLAN.md](SITE_PLAN.md) · [PROGRESS.md](PROGRESS.md)

**Architect review (v1.1):** CSS-first hero for LCP, lazy T2 motion init, Radix mobile nav, motion conflict rules, EN-only fonts in V1.

---

## 1. Stack summary

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | [Astro 5](https://astro.build) | Fast static HTML, MD content, partial hydration for animation islands only |
| **UI components** | [React 19](https://react.dev) (islands) | Ecosystem for Motion + Radix; not a full SPA |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com) | Design tokens, responsive, `@tailwindcss/typography` |
| **Component primitives** | [Radix UI](https://www.radix-ui.com) | Accordion, Dialog (mobile nav), Dropdown (store CTA) |
| **Headless patterns** | Hand-rolled Radix + Tailwind | Add shadcn only if velocity needed |
| **Scroll animations** | [GSAP 3](https://gsap.com) + ScrollTrigger | Industry standard for marketing scroll storytelling |
| **Component motion** | [Motion](https://motion.dev) (Framer Motion) | Hero stagger, micro-interactions in React islands |
| **Smooth scroll** | [Lenis](https://lenis.darkroom.engineering) | Buttery scroll on marketing pages |
| **Carousel** | [Embla Carousel](https://www.embla-carousel.com) | Lightweight, touch-friendly screenshot gallery |
| **Icons** | [Lucide React](https://lucide.dev) | Consistent stroke icons |
| **Content** | Markdown + MDX | Legal pages, book copy |
| **Fonts** | `@fontsource` packages | V1: Fraunces + DM Sans only; defer Tamil until i18n |
| **Images** | Astro `<Image />` + sharp | WebP/AVIF, responsive srcset |
| **Page transitions** | Astro View Transitions | Subtle fade between routes |
| **Forms** | Netlify Forms or Formspree | Beta signup, no backend |
| **Analytics** | Plausible (recommended) | Lightweight, privacy-friendly |
| **Lint / format** | ESLint + Prettier | Consistent TS/TSX/Astro |

**Explicitly rejected for this project**
- Plain vanilla HTML/CSS only — insufficient for target polish
- Full Next.js SPA — overkill for static marketing
- Heavy animation libraries on every page (AOS alone feels dated) — use GSAP + Motion deliberately
- jQuery / Bootstrap — not aligned with modern DX

---

## 2. Architecture: static first, hydrate on demand

```
┌─────────────────────────────────────────────────────────────┐
│  Astro page (static HTML)                                   │
│  ├── Server-rendered content (SEO, legal prose)             │
│  ├── Tailwind + global CSS tokens                           │
│  └── React islands (client:visible or client:idle)          │
│       ├── HeroMotion.tsx      (Motion stagger)              │
│       ├── ScreenshotCarousel.tsx (Embla)                    │
│       ├── FAQAccordion.tsx    (Radix)                         │
│       └── SmoothScroll.tsx    (Lenis + GSAP setup)          │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼ build
                   dist/ static files
                          │
                          ▼
              Netlify / Amplify CDN
```

**Hydration rule:** Only islands that need JS get JS. Legal pages = **zero** client JS in V1.

**LCP rule (critical):** Hero H1, subhead, and store badges are **static Astro/HTML + CSS animations**. Motion island is progressive enhancement only — see BRAND_DESIGN §8.1.

```astro
---
// Hero pattern — text is SSR; motion is optional upgrade
---
<section class="hero">
  <h1 class="hero-title animate-fade-up">Tamil audiobooks, beautifully told.</h1>
  <p class="hero-sub animate-fade-up [animation-delay:120ms]">…</p>
  <div class="animate-fade-up [animation-delay:240ms]">
    <StoreBadges />
  </div>
  <!-- Optional: only if motion prefs allow -->
  <HeroMotion client:visible class="hidden motion-ok:block" />
</section>
```

---

## 3. Animation implementation map

Follow motion tiers in [BRAND_DESIGN.md](BRAND_DESIGN.md) §8.1. **Max 3 subsystems per page.**

| UI moment | Tool | Implementation notes | Tier |
|-----------|------|----------------------|------|
| Hero headline fade-up | **CSS** `@keyframes` | SSR HTML; `animation-delay` stagger | T0 |
| Hero stagger (upgrade) | Motion | Only if `!prefersReducedMotion` | T2 |
| Hero phone mockup float | CSS `@keyframes` | `hover:hover` desktop; off on mobile | T2 |
| Section reveal on scroll | GSAP ScrollTrigger | `[data-reveal]`, `once: true`, `y: 24` | T1 |
| Parallax hero art | GSAP ScrollTrigger | `md+` only; `yPercent: 10` max | T2 |
| Header glass on scroll | `IntersectionObserver` + class | No GSAP needed | T1 |
| Feature card stagger | GSAP timeline | Children of `[data-reveal="cards"]` | T1 |
| Screenshot carousel | Embla | `client:visible`, `loop: true`, no autoplay | T1 |
| FAQ expand | Radix Accordion | CSS grid `0fr→1fr` | T1 |
| Book card hover | CSS | `@media (hover: hover)` only | T0 |
| Page route change | View Transitions | Marketing pages only; not legal | T3 |
| Starfield | **CSS** twinkle V1 | Canvas deferred to Phase 2 | T2 |
| Smooth scroll | Lenis | Init after `load`; **off** on legal | T2 |

### Motion init order (home page)

```
1. SSR HTML + CSS hero animations     (immediate — LCP)
2. Header scroll class                (DOMContentLoaded)
3. GSAP ScrollTrigger reveals         (requestIdleCallback)
4. Lenis + parallax + starfield       (window.load, if !reducedMotion)
5. Embla carousel                     (client:visible — when in viewport)
```

### Known conflicts — avoid

| Combination | Problem | Fix |
|-------------|---------|-----|
| Lenis + View Transitions | Double scroll smoothing | Disable Lenis during transition |
| Lenis + Astro scroll restoration | Jump on back navigation | `history.scrollRestoration = 'manual'` |
| GSAP scrub + Lenis without proxy | Desynced triggers | `ScrollTrigger.scrollerProxy` (required) |
| Motion wraps H1 as only render path | LCP waits for JS | CSS-first, Motion as overlay |

### GSAP + Lenis boilerplate (reference)

```ts
// src/scripts/scroll-setup.ts — imported once in BaseLayout (client:idle)
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Required when Lenis is the scroller
  ScrollTrigger.scrollerProxy(document.body, {
    scrollTop(value) {
      if (arguments.length) lenis.scrollTo(value);
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: innerWidth, height: innerHeight };
    },
  });
}
```

---

## 4. Project structure

```
karpanai_website/
├── BRAND_DESIGN.md
├── TECH_STACK.md
├── SITE_PLAN.md
├── PROGRESS.md
├── README.md
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
├── public/
│   ├── brand/              # logo, favicon, og images
│   ├── fonts/              # optional self-hosted subsets
│   └── _redirects          # Netlify redirects
├── src/
│   ├── styles/
│   │   ├── global.css      # @import tailwind; CSS variables from BRAND_DESIGN
│   │   └── legal.css       # prose overrides
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── MarketingLayout.astro   # Lenis + GSAP + dark hero
│   │   └── LegalLayout.astro       # light, minimal JS
│   ├── components/
│   │   ├── ui/             # Button, Card, SectionLabel (Tailwind)
│   │   ├── SiteHeader.astro
│   │   ├── SiteFooter.astro
│   │   ├── SkipLink.astro
│   │   ├── StickyMobileCta.astro
│   │   ├── BookCard.astro
│   │   └── islands/        # React — client hydrated
│   │       ├── MobileNav.tsx       # Radix Dialog
│   │       ├── StoreCtaDropdown.tsx  # Radix Dropdown
│   │       ├── HeroMotion.tsx        # optional T2 upgrade
│   │       ├── SmoothScrollProvider.tsx
│   │       ├── ScreenshotCarousel.tsx
│   │       ├── FAQAccordion.tsx
│   │       └── StarfieldBackground.tsx  # CSS V1
│   ├── scripts/
│   │   ├── motion-prefs.ts
│   │   ├── scroll-setup.ts
│   │   └── gsap-reveals.ts
│   ├── content/
│   │   ├── legal/
│   │   │   ├── privacy.md
│   │   │   └── terms.md
│   │   └── books/
│   │       └── kamba-ramayanam.md
│   ├── data/
│   │   └── site.json        # store URLs, support email, nav
│   └── pages/
│       ├── index.astro
│       ├── apps.astro
│       ├── books/
│       │   ├── index.astro
│       │   └── kamba-ramayanam.astro
│       ├── privacy.astro
│       ├── terms.astro
│       ├── support.astro
│       └── about.astro
└── scripts/
    └── sync-assets.mjs      # copy logos/screenshots from parent repo
```

---

## 5. Dependencies (`package.json` sketch)

```json
{
  "dependencies": {
    "@astrojs/react": "^4",
    "@astrojs/mdx": "^4",
    "@fontsource/dm-sans": "^5",
    "@fontsource/fraunces": "^5",
    "@radix-ui/react-accordion": "^1",
    "@radix-ui/react-dialog": "^1",
    "@radix-ui/react-dropdown-menu": "^2",
    "astro": "^5",
    "embla-carousel-react": "^8",
    "gsap": "^3",
    "lenis": "^1",
    "lucide-react": "^0.4",
    "motion": "^12",
    "react": "^19",
    "react-dom": "^19"
  },
  "devDependencies": {
    "@tailwindcss/typography": "^0.5",
    "@tailwindcss/vite": "^4",
    "tailwindcss": "^4",
    "typescript": "^5",
    "prettier": "^3",
    "prettier-plugin-astro": "^0.14"
  }
}
```

---

## 6. Performance budget

| Metric | Target |
|--------|--------|
| Lighthouse Performance | ≥ 90 mobile |
| LCP | < 2.5s on 4G — **hero H1 is LCP element** |
| Total JS (home) | < 120 KB gzip (reduced — CSS hero) |
| Legal pages JS | **0 KB** in V1 |
| Images | WebP/AVIF, `loading="lazy"` below fold |
| Fonts | 2 families V1; preload Fraunces 700 only |

**Techniques**
- CSS hero animations (T0) — no JS on critical path
- `client:visible` for carousel, FAQ
- `client:idle` for Lenis/GSAP — after `requestIdleCallback`
- `content-visibility: auto` on below-fold `<section>`
- Preload: hero gradient is CSS; preload one hero art webp if used
- No Tamil font files until Phase 2 i18n

---

## 7. Hosting & CI

### Netlify (recommended)

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### AWS Amplify

```yaml
# amplify.yml
version: 1
frontend:
  phases:
    build:
      commands:
        - npm ci
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
```

---

## 8. Local development

```bash
cd karpanai_website
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

---

## 9. Similar sites — what they use (industry reference)

| Site | Typical stack | Lesson for us |
|------|---------------|---------------|
| Storytel marketing | Custom + animation heavy | Scroll sections → GSAP |
| Linear.app | React + Motion | Micro-interactions → Motion for hero only |
| Stripe.com | Custom + canvas/WebGL | Overkill; skip WebGL for V1 |
| Vercel templates | Astro + Tailwind | Our baseline |
| Apple product pages | Custom video + scroll | Emulate *feel* with parallax + mockups, not video |

---

## 10. Technical decisions (locked)

| # | Decision | Status |
|---|----------|--------|
| 1 | Hero animation | **CSS-first (T0)**; Motion is optional upgrade |
| 2 | Starfield | **CSS twinkle V1**; canvas Phase 2 |
| 3 | View Transitions | Marketing pages only; **not** legal |
| 4 | Lenis | Marketing only; init after `load`; off if reduced-motion |
| 5 | Mobile nav | **Radix Dialog** sheet `< lg` |
| 6 | Fonts V1 | Fraunces + DM Sans only (no Tamil until i18n) |
| 7 | shadcn/ui | **Deferred** — hand-rolled Radix first |
| 8 | i18n | Phase 2 — add Noto Tamil then |

---

*Last updated: 2026-08-02 · v1.1 (UI architect review)*
