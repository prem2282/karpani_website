# Karpanai Website — Build Progress

Trackable checklist for the marketing site at **karpanai.in**. Check boxes as you complete (`[x]`). Update **Last worked on** and **Resume at** when you pause.

**Related:** [SITE_PLAN.md](SITE_PLAN.md) · [BRAND_DESIGN.md](BRAND_DESIGN.md) · [TECH_STACK.md](TECH_STACK.md) · App launch [STEP10](../docs/STEP10_CLOSED_BETA_AND_LAUNCH_CHECKLIST.md) Part A

| Field | Value |
|-------|--------|
| **Last worked on** | _2026-08-02_ |
| **Resume at** | **Phase 0A** — Scaffold Astro + semantic design tokens |
| **Phase goal** | Phase 0 live (legal URLs) → Phase 1 full marketing site → DNS cutover |
| **Domain** | https://karpanai.in |
| **Support email** | support@karpanai.in |

### Legend

| Tag | Meaning |
|-----|---------|
| **👤 You** | Manual: DNS, Netlify, copy approval, legal review |
| **💻 Repo** | Work in `karpanai_website/` |
| **🔗 App** | Change in `karpanai_app/` Flutter repo |

---

## Progress at a glance

| Area | Done | Total | Notes |
|------|------|-------|-------|
| Planning & brand docs | 4 | 4 | SITE_PLAN, BRAND_DESIGN v1.1, TECH_STACK v1.1, PROGRESS |
| Phase 0 — Scaffold & legal | 0 | 26 | Unblocks store review |
| Phase 1 — Marketing pages | 0 | 24 | Full home + apps + books |
| Phase 2 — Polish & growth | 0 | 12 | i18n, press, forms |
| Deploy & DNS | 0 | 8 | Cutover from old SPA |
| App integration | 0 | 4 | Settings links |

---

## Phase 0A — Project scaffold (💻 Repo)

Foundation before any visible page.

- [ ] `npm create astro@latest` with React + Tailwind + TypeScript
- [ ] Folder structure per [TECH_STACK.md](TECH_STACK.md) §4
- [ ] Semantic CSS variables (`--bg-base`, `--text-primary`, etc.) per [BRAND_DESIGN.md](BRAND_DESIGN.md) §3.2
- [ ] Tailwind theme: `karpanai` colors + elevation + z-index scales
- [ ] Font packages V1: Fraunces (600,700) + DM Sans (400,500,600) only
- [ ] `global.css`: dark marketing defaults + CSS `@keyframes` hero fade-up (T0)
- [ ] `MarketingLayout.astro` + `LegalLayout.astro` (legal = zero JS)
- [ ] `SkipLink.astro` + `<main id="main-content">` landmark
- [ ] `SiteHeader.astro` — scroll glass behavior (§7.2)
- [ ] `MobileNav.tsx` — Radix Dialog sheet `< lg`
- [ ] `StickyMobileCta.astro` — fixed bottom bar, hides at footer
- [ ] `SiteFooter.astro` — links to legal + support
- [ ] `scripts/sync-assets.mjs` — copy logo to `public/brand/`
- [ ] `scripts/motion-prefs.ts` — `prefersReducedMotion()` helper
- [ ] ESLint + Prettier configured
- [ ] `npm run build` succeeds locally
- [ ] README.md with dev/build/deploy commands

---

## Phase 0B — Animation foundation (💻 Repo)

Not plain vanilla — wire core motion once, reuse on all marketing pages.

- [ ] Install: `gsap`, `lenis`, `motion`, `embla-carousel-react`, Radix accordion/dialog/dropdown
- [ ] `SmoothScrollProvider.tsx` — Lenis + `scrollerProxy`; init on `load` only (T2)
- [ ] `scroll-setup.ts` + `gsap-reveals.ts` — `[data-reveal]` utility
- [ ] `HeroMotion.tsx` — optional T2 upgrade; **CSS hero must work without it**
- [ ] CSS starfield (not canvas) — hero ambient
- [ ] View Transitions on marketing layout only (not legal)
- [ ] Reduced-motion: Lenis/parallax off; accordion still animates
- [ ] Performance: LCP = hero H1 in SSR; home JS < 120 KB gzip

---

## Phase 0C — Legal & compliance pages (💻 Repo + 👤 You)

**Store blocker** — must be live at stable URLs before App Store / Play submission.

### Content

- [ ] Draft `content/legal/privacy.md` (topics per [SITE_PLAN.md](SITE_PLAN.md) §5.5)
- [ ] Draft `content/legal/terms.md` (topics per SITE_PLAN §5.6)
- [ ] 👤 You: review legal copy (advisor if possible)
- [ ] Support page copy: restore purchases, delete account, contact

### Implementation

- [ ] `/privacy` — LegalLayout, typography plugin, light theme, **0 JS**
- [ ] `/terms` — same
- [ ] `/support` — light theme; FAQ accordion (`client:visible`)
- [ ] Minimal `/` — mobile-first: H1 → CTAs → footer (mockup optional)
- [ ] Meta titles + descriptions on all Phase 0 pages
- [ ] `robots.txt` + `sitemap.xml` (Astro integration)

### Verify

- [ ] Mobile-readable (375px) — CTAs above fold, sticky bottom CTA visible
- [ ] No login required
- [ ] Privacy URL loads in < 3s on 4G throttling

---

## Phase 0D — Deploy preview (👤 You)

- [ ] Netlify site created (or Amplify app)
- [ ] Connect repo / `karpanai_website` base directory if monorepo
- [ ] `netlify.toml` build config
- [ ] Preview URL works (e.g. `*.netlify.app`)
- [ ] 👤 You: open `/privacy` on phone — acceptable for store forms

---

## Phase 1A — Home page (💻 Repo)

Cinematic marketing home per [BRAND_DESIGN.md](BRAND_DESIGN.md) §9.

- [ ] Hero: CSS fade-up stagger (T0) — H1 is LCP, no JS required
- [ ] Hero: cosmic gradient + CSS starfield (T2, lazy)
- [ ] Hero mobile layout: text → badges → mockup (§9 mobile wireframe)
- [ ] Hero desktop: side-by-side text + mockup; parallax `md+` only
- [ ] `StickyMobileCta` on home
- [ ] Section: What is Karpanai?
- [ ] Section: Featured title card → `/books/kamba-ramayanam`
- [ ] Section: 4× FeatureCard with scroll reveal
- [ ] Section: Screenshot carousel (Embla)
- [ ] Section: Download CTA band (repeat badges)
- [ ] OG image `og-default.jpg`
- [ ] Lighthouse mobile ≥ 90; LCP < 2.5s

---

## Phase 1B — Apps page (💻 Repo)

- [ ] `/apps` — feature grid, platform badges
- [ ] Device frames with 3–5 screenshots from `assets/store/`
- [ ] FAQ accordion (restore purchases, account, web player)
- [ ] JSON-LD `MobileApplication` schema
- [ ] System requirements copy (iOS / Android min versions)

---

## Phase 1C — Books pages (💻 Repo)

- [ ] `/books` — grid with single Kamba Ramayanam card (hover animation)
- [ ] `/books/kamba-ramayanam` — synopsis EN (+ TA placeholder)
- [ ] Kandam grid (8 kandams, accent chips)
- [ ] Pricing note (informational; in-app purchase disclaimer)
- [ ] OG image per book
- [ ] CTA blocks → store badges

---

## Phase 1D — About & remaining (💻 Repo)

- [ ] `/about` — mission, brand story (optional for launch)
- [ ] 404 page — on-brand, link home
- [ ] Header “Get the app” → Radix Dropdown with store badges
- [ ] Favicon + apple-touch-icon from app icon

---

## Phase 1E — Store links & beta mode (👤 You + 💻 Repo)

Until public launch:

- [ ] App Store URL (or TestFlight public link text if no store URL yet)
- [ ] Play Store internal testing link or public listing URL
- [ ] Beta banner component: “Join closed beta” when stores not public
- [ ] `data/site.json` — single place for all external URLs

---

## Phase 2 — Growth & polish

- [ ] Tamil / English language toggle + Noto Tamil fonts
- [ ] Theme toggle (dark ↔ light) — deferred from V1
- [ ] Beta waitlist form (Netlify Forms)
- [ ] Plausible analytics + disclosure in privacy policy
- [ ] `/press` — logo SVG, screenshots zip
- [ ] Second book page template (empty state on `/books`)
- [ ] “Also available on” outbound links (Kindle, etc.)
- [ ] `sync-book-catalog.mjs` from `config/product_catalog.json`
- [ ] Print stylesheet for legal pages
- [ ] Cookie notice (only if adding non-essential trackers)

---

## Phase 3 — DNS cutover & legacy redirects (👤 You)

- [ ] List old SPA routes from `karpanai_in` (bookmarks)
- [ ] `_redirects` / `amplify.yml` redirect map
- [ ] Deploy production build to Netlify/Amplify
- [ ] 👤 You: lower TTL on DNS 24h before cutover
- [ ] Point `karpanai.in` apex → new host
- [ ] `www` → apex redirect
- [ ] HTTPS certificate active
- [ ] Smoke test all routes + old redirects

---

## App integration (🔗 App)

- [ ] Settings → Privacy policy → `https://karpanai.in/privacy`
- [ ] Settings → Terms → `https://karpanai.in/terms`
- [ ] Settings → Contact support → mailto or `/support`
- [ ] Update [STEP10](../docs/STEP10_CLOSED_BETA_AND_LAUNCH_CHECKLIST.md) Part A checkboxes

---

## Quality gate (before public launch)

- [ ] All links work (no `#` placeholders)
- [ ] Store badges use official Apple/Google assets
- [ ] WCAG AA contrast — verify pairs in BRAND_DESIGN §3.3
- [ ] Skip link + keyboard nav through mobile sheet
- [ ] `prefers-reduced-motion` verified
- [ ] Privacy policy matches App Store privacy labels
- [ ] Privacy policy matches Play Data safety form
- [ ] Cross-browser: Safari iOS, Chrome Android, desktop Chrome
- [ ] `flutter analyze` unaffected (website is separate folder)

---

## What to do next (start here)

1. **Phase 0A** — Scaffold Astro project with locked stack from [TECH_STACK.md](TECH_STACK.md)
2. **Phase 0B** — Lenis + GSAP + HeroMotion (prove animation quality early)
3. **Phase 0C** — Privacy + terms drafts → deploy preview
4. **👤 You** — Approve legal copy → submit store privacy URLs
5. **Phase 1A** — Full home page
6. DNS cutover when marketing pages ready

---

## Decision log

| Date | Decision | Notes |
|------|----------|-------|
| 2026-08-02 | Astro + Tailwind + GSAP + Motion + Lenis | See TECH_STACK.md |
| 2026-08-02 | Dark cinematic default for marketing | Light for legal |
| 2026-08-02 | UI architect review v1.1 | CSS-first hero, motion tiers, mobile-first |
| 2026-08-02 | V1 fonts EN-only | Tamil fonts deferred to i18n phase |
| 2026-08-02 | Legal pages zero JS | Faster, simpler store compliance |
| _TBD_ | Primary language at launch | EN recommended for store review |
| _TBD_ | Netlify vs Amplify | Netlify recommended |
| 2026-08-02 | Support email | support@karpanai.in (website + app Settings) |

---

*Last updated: 2026-08-02 · v1.1*
