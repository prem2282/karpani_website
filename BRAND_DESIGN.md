# Karpanai — Brand & Visual Design System

**Purpose:** Single source of truth for the marketing site (`karpanai.in`) look, feel, motion, and voice. Aligns with the Flutter app theme in `lib/core/theme/` so web and mobile feel like one product.

**Related:** [SITE_PLAN.md](SITE_PLAN.md) · [TECH_STACK.md](TECH_STACK.md) · [PROGRESS.md](PROGRESS.md)

**Architect review (v1.1):** Tightened motion budget (protect LCP), mobile-first hero order, semantic tokens, contrast pairs, component states, sticky mobile CTA, and nuanced reduced-motion rules.

---

## 1. Brand positioning

| Dimension | Karpanai |
|-----------|----------|
| **Category** | Premium Tamil literary audiobooks |
| **V1 hero product** | Kamba Ramayanam — full epic, kandam-by-kandam or complete book |
| **Promise** | Classical Tamil literature, lovingly narrated — immersive listening with rich chapter art |
| **Personality** | Reverent · warm · cinematic · trustworthy · modern |
| **Not** | Generic podcast app, cheap ebook dump, flashy startup, religious propaganda site |

**One-line tagline (EN):** *Tamil audiobooks, beautifully told.*  
**Tamil:** *தமிழ் நூல்களைக் கேளுங்கள் — கர்பணையில்.*

---

## 2. Competitive reference (what “good” looks like)

We are not copying these sites — we borrow **patterns** that work for premium audio / literary products.

| Reference | URL pattern | What to borrow |
|-----------|-------------|----------------|
| **Audible** | audible.com | Dark cinematic hero, large cover art, “start listening” CTA, trust through polish |
| **Storytel** | storytel.com | Scroll storytelling, feature blocks, app screenshots in device frames |
| **Blinkist** | blinkist.com | Crisp feature grid, social proof, smooth section transitions |
| **MasterClass** | masterclass.com | Premium dark mode, generous typography, full-bleed imagery |
| **Apple Books / App promos** | apple.com | Device mockups, parallax hero, minimal chrome |
| **Spotify** (podcast landing) | open.spotify.com | Bold headline + art-led sections (adapt mood, not neon green) |

**Karpanai differentiation:** Tamil literary heritage + illustrated chapter art + kandam structure — lean into **warm cosmic night** (app onboarding starfield) and **parchment gold** (landscape player overlays), not Audible orange or Spotify green.

---

## 3. Color system

Derived from `lib/core/theme/app_colors.dart` and player/onboarding UI. **Do not invent a new palette** — extend the app tokens for web.

### 3.1 Core tokens

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--color-primary` | `#4A148C` | 74, 20, 140 | CTAs, links, focus rings, logo accent |
| `--color-primary-light` | `#7B1FA2` | 123, 31, 162 | Hover states, gradients, highlights |
| `--color-accent` | `#D4A574` | 212, 165, 116 | Gold accents, dividers, badges, kandam labels |
| `--color-accent-muted` | `#B8956A` | 184, 149, 106 | Borders (matches art timeline overlay) |
| `--color-surface-light` | `#FAF7F2` | 250, 247, 242 | Light mode page background |
| `--color-surface-dark` | `#1A1410` | 26, 20, 16 | Dark mode base, footer |
| `--color-card-light` | `#FFFFFF` | 255, 255, 255 | Cards on light surface |
| `--color-card-dark` | `#2A221C` | 42, 34, 28 | Cards on dark surface |
| `--color-text-primary` | `#1A1410` | 26, 20, 16 | Body on light |
| `--color-text-inverse` | `#F5F0EB` | 245, 240, 235 | Body on dark |
| `--color-text-parchment` | `#F2E8D5` | 242, 232, 213 | Hero subcopy on dark imagery |
| `--color-cosmic-deep` | `#050816` | 5, 8, 22 | Hero gradient start (onboarding) |
| `--color-cosmic-mid` | `#0B1B3A` | 11, 27, 58 | Hero gradient mid |
| `--color-cosmic-purple` | `#1A0F2E` | 26, 15, 46 | Hero gradient end / glow |

### 3.2 Semantic tokens (use these in components — not raw hex)

| Token | Dark mode | Light mode | Usage |
|-------|-----------|------------|-------|
| `--bg-base` | `surface-dark` | `surface-light` | Page background |
| `--bg-elevated` | `card-dark` | `card-light` | Cards, header glass |
| `--bg-muted` | `#221A15` | `#F0EBE4` | Alternating sections |
| `--text-primary` | `text-inverse` | `text-primary` | Body copy |
| `--text-secondary` | `#C9BEB3` | `#5C5248` | Subheads, meta |
| `--text-muted` | `#9A8F84` | `#7A7068` | Captions, labels |
| `--border-subtle` | `rgba(212,165,116,0.18)` | `rgba(74,20,140,0.12)` | Card edges |
| `--border-strong` | `accent-muted` | `primary` | Focus, active chips |
| `--overlay-scrim` | `rgba(5,8,22,0.72)` | `rgba(26,20,16,0.55)` | Hero art dimming |
| `--focus-ring` | `accent` | `primary` | Keyboard focus (see §12) |

| Token | Value | Usage |
|-------|-------|-------|
| `--color-success` | `#2E7D32` | “Free chapter” badges |
| `--color-error` | `#CF6679` (dark) / `#B00020` (light) | Form errors |
| `--gradient-hero` | `cosmic-deep → cosmic-mid → cosmic-purple` | Home hero background |
| `--gradient-cta` | `primary → primary-light` | Primary buttons |
| `--gradient-gold` | `accent-muted → accent` | Decorative lines, kandam chips |
| `--glass-panel` | `rgba(14,14,18,0.62)` + `blur(12px)` | Floating cards over art |

### 3.3 Verified contrast pairs (WCAG AA)

Spot-check with WebAIM before launch. Fix failures by using `--text-secondary` instead of muting primary further.

| Foreground | Background | Ratio | Pass | Usage |
|------------|------------|-------|------|-------|
| `#F5F0EB` | `#1A1410` | ~14:1 | ✅ | Body on dark |
| `#F2E8D5` | `#0B1B3A` | ~11:1 | ✅ | Hero subcopy on cosmic |
| `#D4A574` | `#1A1410` | ~7:1 | ✅ | Gold labels on dark (large text) |
| `#D4A574` | `#050816` | ~8:1 | ✅ | Section labels |
| `#4A148C` | `#FAF7F2` | ~9:1 | ✅ | Links on legal pages |
| `#1A1410` | `#FAF7F2` | ~16:1 | ✅ | Legal body |
| `#7B1FA2` | `#FAF7F2` | ~5.5:1 | ✅ | Hover links (light) |
| `#9A8F84` | `#1A1410` | ~4.6:1 | ✅ | Captions on dark (min AA) |

**Avoid:** `#D4A574` on `#FAF7F2` for small text (~2.5:1) — use `--text-secondary` on light surfaces instead.

### 3.4 Light vs dark mode

| Mode | Default? | When |
|------|----------|------|
| **Dark** | Yes (marketing) | Home, `/apps`, `/books` — cinematic, art-forward |
| **Light** | Legal / support | `/privacy`, `/terms`, `/support` — readability, print-friendly |

Implementation: `prefers-color-scheme` + manual toggle in header (Phase 2). **V1:** marketing pages dark-only; legal/support light-only — avoids half-built theme switching during store rush.

### 3.5 Tailwind mapping (for implementation)

```js
// tailwind.config — extend theme.colors
karpanai: {
  primary: { DEFAULT: '#4A148C', light: '#7B1FA2' },
  accent: { DEFAULT: '#D4A574', muted: '#B8956A' },
  surface: { light: '#FAF7F2', dark: '#1A1410' },
  card: { light: '#FFFFFF', dark: '#2A221C' },
  parchment: '#F2E8D5',
  cosmic: { deep: '#050816', mid: '#0B1B3A', purple: '#1A0F2E' },
}
```

---

## 4. Typography

### 4.1 Font families

| Role | Latin | Tamil | Fallback |
|------|-------|-------|----------|
| **Display / H1–H2** | [Fraunces](https://fonts.google.com/specimen/Fraunces) (soft serif, literary) | [Noto Serif Tamil](https://fonts.google.com/noto/specimen/Noto+Serif+Tamil) | Georgia, serif |
| **UI / body** | [DM Sans](https://fonts.google.com/specimen/DM+Sans) | [Noto Sans Tamil](https://fonts.google.com/noto/specimen/Noto+Sans+Tamil) | system-ui, sans-serif |
| **Legal prose** | DM Sans | Noto Sans Tamil | — |
| **Monospace** | JetBrains Mono | — | code snippets only |

**Why not Roboto on web?** App uses Roboto for Material; web uses Fraunces + DM Sans for a more **publisher / literary** feel while staying readable. Logo wordmark stays unchanged.

### 4.2 Font loading (performance-critical)

Tamil webfonts are large. **Load only what you render.**

| Package | Weights | Preload? |
|---------|---------|----------|
| `@fontsource/fraunces` | 600, 700 | 700 (hero H1 only) |
| `@fontsource/dm-sans` | 400, 500, 600 | 400 (body) |
| `@fontsource/noto-serif-tamil` | 600, 700 | defer — load when TA locale active |
| `@fontsource/noto-sans-tamil` | 400, 600 | defer — load when TA locale active |

- `font-display: swap` on all faces
- V1 English launch: **do not** download Tamil fonts until Phase 2 i18n (saves ~200–400 KB)
- Use `size-adjust` fallback stack to reduce CLS: `system-ui, "Segoe UI", sans-serif`

### 4.3 Type scale (fluid clamp)

| Style | Size | Weight | Line height | Letter-spacing |
|-------|------|--------|-------------|----------------|
| `display-xl` | `clamp(2.5rem, 5vw, 4rem)` | 700 | 1.1 | -0.02em |
| `display-lg` | `clamp(2rem, 4vw, 3rem)` | 600 | 1.15 | -0.01em |
| `heading-md` | `1.5rem` | 600 | 1.25 | 0 |
| `body-lg` | `1.125rem` | 400 | 1.6 | 0 |
| `body-md` | `1rem` | 400 | 1.65 | 0 |
| `label` | `0.875rem` | 600 | 1.4 | 0.04em (uppercase for section labels) |
| `legal` | `1rem` | 400 | 1.75 | 0 (max-width 65ch) |

**Tamil adjustment (when enabled):** `body-md` → `1.0625rem`, `line-height: 1.75` for script legibility.

### 4.4 Bilingual rules

- Tamil headlines: Noto Serif Tamil, `line-height +0.1` vs Latin equivalent
- Mixed EN/TA on same line: **avoid** — stack lines or use locale toggle
- Section labels: uppercase EN (`FEATURED TITLE`) — no fake small-caps via CSS `font-variant`
- **Copy review:** verify Tamil tagline spelling with a native speaker before launch

---

## 5. Layout, grid & breakpoints

### 5.1 Breakpoints (Tailwind defaults)

| Token | Min width | Layout behavior |
|-------|-----------|-----------------|
| `sm` | 640px | 2-col feature grid |
| `md` | 768px | Side-by-side hero (text + mockup) |
| `lg` | 1024px | Full nav visible; hamburger hidden |
| `xl` | 1280px | `--page-max` centered |
| `2xl` | 1536px | Optional wider art bleed |

### 5.2 Spacing scale (4px base)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | `4px` | Icon gaps |
| `--space-2` | `8px` | Tight stacks |
| `--space-3` | `12px` | Chip padding |
| `--space-4` | `16px` | Card padding (mobile) |
| `--space-6` | `24px` | Card padding (desktop) |
| `--space-8` | `32px` | Section sub-blocks |
| `--space-12` | `48px` | Between components |
| `--page-max` | `1200px` | Content container |
| `--page-gutter` | `clamp(1rem, 4vw, 2rem)` | Horizontal padding |
| `--section-y` | `clamp(4rem, 10vh, 7rem)` | Vertical section rhythm |
| `--radius-sm` | `8px` | Chips, inputs |
| `--radius-md` | `12px` | Cards (matches app) |
| `--radius-lg` | `20px` | Mockups, hero art |
| `--radius-full` | `9999px` | Pills, CTA buttons |

### 5.3 Elevation (shadow scale)

| Level | Shadow | Usage |
|-------|--------|-------|
| `elevation-0` | none | Flat sections |
| `elevation-1` | `0 2px 8px rgba(5,8,22,0.12)` | Cards at rest |
| `elevation-2` | `0 8px 24px rgba(5,8,22,0.18)` | Hover cards |
| `elevation-3` | `0 24px 80px rgba(5,8,22,0.45)` | Hero art plate, mockup |

### 5.4 Z-index scale

| Token | Value | Element |
|-------|-------|---------|
| `--z-base` | 0 | Content |
| `--z-elevated` | 10 | Cards, mockups |
| `--z-header` | 50 | Sticky header |
| `--z-mobile-cta` | 60 | Sticky download bar (mobile) |
| `--z-overlay` | 100 | Mobile nav sheet |
| `--z-modal` | 110 | Dialogs (future) |

### 5.5 Grid patterns

- **Marketing:** 12-column desktop; single column `< md`
- **Feature rows:** asymmetric 7/5 or 6/6 at `lg`; **text always first in DOM** for SEO and screen readers
- **Books grid:** 1 col → 2 col (`sm`) → 3 col (`lg`)
- **Legal:** single column `max-w-prose` (65ch), optional sticky TOC at `xl`

### 5.6 Safe areas & viewport

- Hero min-height: `min(100dvh, 900px)` — use `dvh` not `vh` (iOS address bar)
- Pad sticky footer/CTA: `padding-bottom: env(safe-area-inset-bottom)`
- Respect `prefers-reduced-data` (future): serve static hero image instead of starfield

---

## 6. Imagery & art direction

### 6.1 Photography / illustration style

- **Hero:** blurred Kamba Ramayanam landscape art + cosmic gradient overlay (60% opacity)
- **Screenshots:** real app captures in **iPhone 15 / Pixel 7** device frames (CSS or PNG mockup)
- **Book covers:** IAP promo 1024×1024 crops — never stretched
- **Texture:** subtle paper grain on light legal pages (optional 3% opacity PNG)

### 6.2 Image treatment

```css
/* Standard hero art plate — Tailwind: rounded-lg shadow-elevation-3 ring-1 ring-accent/25 */
.art-plate {
  border-radius: var(--radius-lg);
  box-shadow: var(--elevation-3);
  outline: 1px solid rgba(212, 165, 116, 0.25);
}
```

### 6.3 Asset sources (repo)

| Asset | Path |
|-------|------|
| App icon / logo | Copy via `scripts/sync-app-logo.sh` → `karpanai_website/public/brand/` |
| Store screenshots | `assets/store/app-store-connect/` |
| IAP promo art | `assets/store/app-store-connect/iap-promo-1024x1024/` |
| Chapter art samples | CDN or exported webp from catalog |

---

## 7. Components (UI kit)

Build once in `src/components/ui/`, reuse everywhere. Style with Tailwind + Radix primitives (see [TECH_STACK.md](TECH_STACK.md)).

### 7.1 Component inventory

| Component | Description |
|-----------|-------------|
| **SiteHeader** | Sticky; transparent → glass on scroll; see §7.2 |
| **MobileNav** | Radix Dialog/Sheet; full-height menu `< lg` |
| **StickyMobileCta** | Fixed bottom bar `< md`: “Get the app” — hides when footer visible |
| **SiteFooter** | Dark surface; Privacy · Terms · Support |
| **Button** | Primary / secondary / ghost — see §7.3 |
| **StoreBadges** | Official Apple + Google SVGs; min height 44px tap target |
| **DeviceMockup** | Phone frame; static image inside; optional CSS float |
| **BookCard** | Cover, title, kandam count; hover lift desktop only |
| **FeatureCard** | Lucide icon + title + body |
| **SectionLabel** | Uppercase gold eyebrow above headings |
| **Section** | Wrapper: `section-y`, `data-reveal` hook for GSAP |
| **FAQAccordion** | Radix Accordion; one item open at a time |
| **ScreenshotCarousel** | Embla; dots + prev/next; swipe on touch |
| **KandamGrid** | 8 kandams; chips, not buttons (informational) |
| **GlassPanel** | Frosted card over hero art |
| **StarfieldBackground** | CSS-only V1; optional canvas Phase 2 |
| **LegalProse** | `@tailwindcss/typography` + sticky TOC |
| **SkipLink** | “Skip to content” — first focusable element |

### 7.2 SiteHeader behavior

| State | Visual |
|-------|--------|
| Top of page | `bg-transparent`, no border |
| Scrolled (`> 48px`) | `bg-cosmic-deep/80 backdrop-blur-md border-b border-subtle` |
| Mobile | Logo left; hamburger right; **no** inline nav links |
| Desktop (`≥ lg`) | Logo · Apps · Books · About · `[Get the app]` pill CTA |

**Get the app (desktop):** primary pill button → opens Radix Dropdown with store badges, not a dead link.

### 7.3 Button variants & states

| Variant | Default | Hover | Focus | Disabled |
|---------|---------|-------|-------|----------|
| **Primary** | `gradient-cta` | `brightness-110` | `ring-2 ring-accent offset-2` | `opacity-50` |
| **Secondary** | `border border-accent text-accent` | `bg-accent/10` | `ring-2 ring-accent` | `opacity-50` |
| **Ghost** | transparent | `bg-white/5` | `ring-2 ring-accent` | — |

Sizes: `sm` (32px), `md` (44px — default), `lg` (52px hero CTA).

**Touch:** `:active` scale `0.98` on mobile; no hover-dependent-only affordances.

---

## 8. Motion & interaction design

**Principle:** Motion supports storytelling; never blocks content or hurts LCP. Respect `prefers-reduced-motion`.

### 8.1 Motion budget (architect rule)

**Max 3 animated subsystems active per page.** Prevents jank on mid-range Android.

| Tier | Allowed on home | Library | LCP impact |
|------|-----------------|---------|------------|
| **T0 — Critical path** | Hero text visible in SSR HTML | CSS only | None — ship this first |
| **T1 — Enhance** | Section reveals, header glass | CSS + GSAP (once) | Low if below fold |
| **T2 — Delight** | Lenis, parallax, starfield, mockup float | Lenis + GSAP scrub + CSS | Medium — lazy-init after `load` |
| **T3 — Optional** | View Transitions between routes | Astro | Skip on legal pages |

**LCP rule:** The LCP element is the **hero H1** (text). It must render in first HTML payload — **never** wait for React hydration. Enhance with Motion only as progressive upgrade (`client:visible`).

**Do not combine** on first paint: Lenis + parallax scrub + canvas starfield. Init T2 after `window.load` or `requestIdleCallback`.

### 8.2 Global motion tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances |
| `--ease-in-out` | `cubic-bezier(0.45, 0, 0.55, 1)` | Hovers |
| `--duration-fast` | `150ms` | Buttons, toggles |
| `--duration-normal` | `300ms` | Cards, accordions |
| `--duration-slow` | `600ms` | Section reveals |
| `--duration-hero` | `800ms` | Hero stagger (snappier than 1.2s) |
| `--stagger-sm` | `80ms` | Feature cards |
| `--stagger-md` | `120ms` | Hero children |

### 8.3 Page-level patterns

| Pattern | Library | Where | Tier |
|---------|---------|-------|------|
| Hero text fade-up | CSS `@keyframes` + `animation-delay` | Home hero H1, subhead, CTAs | T0 |
| Hero stagger (upgrade) | Motion island | Same elements, if JS loaded | T2 |
| Scroll section reveals | GSAP ScrollTrigger | `[data-reveal]` sections | T1 |
| Parallax hero art | GSAP scrub | Background only, `md+` | T2 |
| Header glass | CSS class on scroll | All marketing | T1 |
| Carousel | Embla | Screenshot gallery, `client:visible` | T1 |
| Hover lift | CSS `@media (hover: hover)` | Book cards — desktop only | T0 |
| Starfield | CSS twinkle (V1) | Hero ambient | T2 |
| Smooth scroll | Lenis | Marketing only; off on legal | T2 |
| Route transition | View Transitions | Marketing → marketing | T3 |

### 8.4 Reduced motion (nuanced — do not nuke all transitions)

```ts
// src/scripts/motion-prefs.ts
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

When `prefers-reduced-motion: reduce`:
- **Disable:** Lenis, parallax scrub, starfield, mockup float, hero stagger
- **Keep:** accordion open/close (short), focus rings, opacity fades ≤ 200ms
- **Scroll reveals:** show final state immediately (`gsap.set(el, { opacity: 1, y: 0 })`)

Do **not** use blanket `animation-duration: 0.01ms !important` on `*` — it breaks Radix height animations.

---

## 9. Page templates (wireframe intent)

### Home — desktop (`≥ md`)

```
┌─────────────────────────────────────────────────────────────┐
│ [Logo]     Apps   Books   About          [Get the app ▾]   │
├─────────────────────────────────────────────────────────────┤
│  ★ starfield + art blur (T2, lazy)                        │
│  ┌─────────────────────┐    ┌──────────┐                   │
│  │ Tamil audiobooks,   │    │ phone    │  parallax T2    │
│  │ beautifully told.   │    │ mockup   │                   │
│  │ subhead             │    └──────────┘                   │
│  │ [App Store][Play]   │                                   │
│  └─────────────────────┘                                   │
├─────────────────────────────────────────────────────────────┤
│  FEATURED TITLE → book card + synopsis                       │
│  WHY KARPANAI → 4 feature cards (2×2 grid)                   │
│  INSIDE THE APP → Embla carousel                             │
│  DOWNLOAD CTA → gradient band + badges                       │
│  Footer                                                      │
└─────────────────────────────────────────────────────────────┘
```

### Home — mobile (`< md`) — **build this first**

```
┌──────────────────────┐
│ [Logo]        [≡]    │
├──────────────────────┤
│ H1 (LCP — no wait)   │
│ subhead              │
│ [App Store]          │
│ [Google Play]        │
│ (mockup — optional,  │
│  smaller, below CTAs)│
├──────────────────────┤
│ sections stack…      │
├──────────────────────┤
│ Footer               │
├──────────────────────┤
│ ▓ Get the app ▓      │  ← StickyMobileCta (hides at footer)
└──────────────────────┘
```

**Mobile priority:** CTAs above the fold before decorative mockup. Many visitors arrive from store review flows on phone.

### Apps / Books — shared patterns

- **Hero strip:** shorter than home (40vh), same cosmic gradient
- **Content sections:** alternate `--bg-base` / `--bg-muted` for rhythm
- **Books title page:** cover + synopsis top; kandam grid below; sticky sidebar CTA at `lg`

### Legal / Support — “readable document” (light only in V1)

- `max-w-prose`, `legal` type scale
- Sticky TOC at `xl` (anchor links)
- No Lenis, no View Transitions, no starfield
- `print:` styles — hide header nav, show URL footer

---

## 10. Voice & copy guidelines

| Do | Don't |
|----|-------|
| “Listen to Kamba Ramayanam” | “Stream unlimited audio” |
| “Kandam” (explain once in FAQ) | Heavy Sanskrit jargon without context |
| “Purchase in the app” | “Buy now” on web (no web checkout) |
| Respect for Tamil literary tradition | Hype / exclamation overload |
| Clear support path | Hidden contact info |

**CTA hierarchy**
1. Primary: Get the app (store badges)
2. Secondary: Explore Kamba Ramayanam
3. Tertiary: Learn more / FAQ

---

## 11. Logo & wordmark

- Use existing Karpanai logo from app assets
- Clear space: minimum height of logo on all sides
- On dark: full-color or white knock-out
- On light: primary purple logo
- Never rotate, stretch, or add drop-shadow beyond spec

---

## 12. Accessibility

| Requirement | Target |
|-------------|--------|
| Color contrast | WCAG AA — verified pairs in §3.3 |
| Focus visible | `ring-2 ring-offset-2`: gold on dark, purple on light |
| Skip link | First tab stop → `#main-content` |
| Touch targets | ≥ 44×44px (buttons, nav, carousel controls) |
| Images | Meaningful `alt`; decorative `alt=""` |
| Language | `lang="en"` on `<html>`; `lang="ta"` on TA blocks |
| Keyboard | Nav, accordion, carousel, mobile sheet |
| Carousel | `aria-roledescription="carousel"`, live region for slide changes |
| Motion | `prefers-reduced-motion` — see §8.4 |
| Landmarks | `<header>`, `<main id="main-content">`, `<footer>`, `<nav aria-label>` |
| Headings | One `h1` per page; no level skips |

---

## 13. Favicon & OG

| Asset | Size | Notes |
|-------|------|-------|
| favicon.ico | 32×32 | From app icon |
| apple-touch-icon | 180×180 | |
| og-default.jpg | 1200×630 | Dark cosmic bg + logo + tagline |
| og-book-kamba.jpg | 1200×630 | Cover + title for share links |

---

## 14. Design deliverables checklist

Before coding each phase, confirm:

- [ ] Semantic tokens (§3.2) wired in `global.css` — components use `--text-primary`, not hex
- [ ] Contrast pairs (§3.3) spot-checked in WebAIM
- [ ] Fonts: EN-only weights for V1 (§4.2)
- [ ] Logo + favicon in `public/brand/`
- [ ] Mobile hero wireframe (§9) implemented before desktop parallax
- [ ] `SkipLink` + `#main-content` landmark
- [ ] `StickyMobileCta` on marketing layouts
- [ ] Reduced-motion path tested (§8.4 — accordion still works)
- [ ] Lighthouse mobile LCP < 2.5s with T0 hero only

---

## 15. Anti-patterns (do not ship)

| Anti-pattern | Why |
|--------------|-----|
| Hero H1 rendered only after React loads | Kills LCP and SEO |
| Lenis + View Transitions + parallax together on first paint | Jank, especially Android |
| Hover-only interactions on mobile | No hover on touch |
| Gold small text on cream background | Fails contrast (§3.3) |
| Autoplay carousel | Distracting; off by default |
| Tamil + English in one `<h1>` without `lang` | Screen reader confusion |
| Blanket `!important` on all animations | Breaks accordion, feels cheap |

---

*Last updated: 2026-08-02 · v1.1 (UI architect review)*
