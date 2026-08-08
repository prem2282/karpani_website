# Karpanai Marketing Site — Plan & Brainstorm

**Domain:** [karpanai.in](https://karpanai.in)  
**Purpose:** Public marketing / home site for the Karpanai brand — promote the mobile apps, host legal pages required by App Store & Play, and grow into a hub for future products (ebooks, audiobooks on third-party stores, new titles).  
**Constraint:** Do **not** modify `karpanai_in/` (legacy web player SPA). This folder is a **new** frontend-only project.

**Status:** Planning complete — ready to scaffold. See companion docs below.

| Document | Purpose |
|----------|---------|
| [BRAND_DESIGN.md](BRAND_DESIGN.md) | Colors, typography, motion, components, wireframes |
| [TECH_STACK.md](TECH_STACK.md) | Astro + Tailwind + GSAP + Motion + Lenis (not vanilla) |
| [PROGRESS.md](PROGRESS.md) | Trackable build checklist |

---

## 1. Why a new site (vs. the old SPA)

| Old site (`karpanai_in`) | New site (`karpanai_website`) |
|--------------------------|-------------------------------|
| Full audiobook player in the browser | No playback — discovery & conversion only |
| Login-gated listening | Guest-friendly marketing pages |
| Tied to legacy CDN / referer security | Links out to App Store / Play for the real product |
| Hard to satisfy store legal requirements | First-class `/privacy`, `/terms`, support contact |
| Single-product feel | Room for catalog, press, “also available on…”, future books |

The mobile app is the product. The website is the **front door**: trust, storytelling, download links, and compliance.

---

## 2. Goals (ordered)

### Launch blockers (store submission)
1. **Privacy policy** at `https://karpanai.in/privacy`
2. **Terms of service** at `https://karpanai.in/terms` (strongly recommended)
3. **Support contact** visible — `support@karpanai.in`
4. Mobile-readable, no login, fast HTTPS

### Marketing goals
5. Explain what Karpanai is in one scroll (Tamil audiobooks, starting with Kamba Ramayanam)
6. Drive **App Store** and **Google Play** installs (badges + deep links when live)
7. Build brand credibility (quality narration, art, Tamil heritage)
8. Capture interest for **beta / waitlist** before public launch (optional form)

### Future goals
9. Per-title landing pages as catalog grows
10. “Also available on” links (Kindle, Apple Books, Audible, etc.) without selling on-web in V1
11. Press / about-the-creator page
12. Lightweight blog or “updates” for launch notes (optional, Phase 2)

---

## 3. Audience

| Segment | What they need from the site |
|---------|------------------------------|
| Tamil readers / listeners | Emotional hook, sample content feel, app screenshots |
| Diaspora (US, UK, SG, etc.) | English + Tamil; USD pricing context; store badges |
| App Store / Play reviewers | Working privacy URL, clear app description alignment |
| Future retail partners | Professional presence, contact, catalog overview |
| You (operator) | Easy to update copy, add a book, swap store links |

**Tone:** Warm, respectful, literary — not flashy startup. Premium cultural product, not a generic “audiobook app.”

---

## 4. Proposed site map

```
/                          Home — hero, value prop, download CTAs, featured title
/apps                      Mobile apps (iOS + Android features, screenshots, FAQ)
/books                     Catalog hub (all titles; V1 = Kamba Ramayanam)
/books/kamba-ramayanam     Title landing (kandams, pricing overview, in-app purchase note)
/privacy                   Privacy policy (required)
/terms                     Terms of service (recommended)
/support                   Help, contact, account deletion instructions
/about                     Brand story, mission (optional at launch)
/press                     Logos, one-pager (Phase 2)
```

**URL rules**
- Lowercase, hyphenated slugs (`/books/kamba-ramayanam`)
- Stable legal URLs — never rename `/privacy` or `/terms` after stores link them
- `www` → apex redirect (`karpanai.in`)

**Redirects from legacy SPA (when you cut over DNS)**
- Old player routes → `/apps` or `/books/kamba-ramayanam` (decide per route; avoid 404s for bookmarks)
- Document redirect map in deploy config before go-live

---

## 5. Page-by-page content outline

### 5.1 Home (`/`)

**Hero**
- Headline (EN): *“Tamil audiobooks, beautifully told.”*  
  (TA alternative: *“தமிழ் நூல்களைக் கேளுங்கள் — கர்பணையில்.”*)
- Subhead: Kamba Ramayanam available now on iPhone & Android
- Primary CTA: App Store + Google Play badges (or “Join beta” until public)
- Hero visual: app mockup or landscape player art (reuse store assets)

**Sections (scroll)**
1. **What is Karpanai?** — Audiobook app for Tamil literature; guest browse, sign in to sync & purchase
2. **Featured title** — Kamba Ramayanam card → `/books/kamba-ramayanam`
3. **Why listeners love it** — 3–4 bullets: narration, chapter art, resume across devices, kandam or full book purchase
4. **Screenshots** — carousel (portrait player, catalog, landscape art timeline)
5. **Download** — repeat store CTAs
6. **Footer** — Privacy · Terms · Support · © Karpanai

### 5.2 Apps (`/apps`)

Deeper product page for people comparing apps.

| Block | Content |
|-------|---------|
| Platforms | iOS (`in.karpanai.app`) · Android (`in.karpanai.karpanai_app`) |
| Features | Background play, speed, sleep timer, lock screen controls, favorites, cross-device sync |
| Guest → sign in | Browse free chapters; Google / Apple sign-in for purchases & library |
| Purchases | In-app only (Apple / Google); RevenueCat; restore purchases |
| Privacy | Link to `/privacy` |
| System requirements | iOS 15+ / Android 8+ (confirm from `pubspec` / store listings) |
| FAQ | “Do I need an account?” “How do I restore purchases?” “Is there a web player?” → No, use the app |

### 5.3 Books hub (`/books`)

Grid of titles. **V1:** single card (Kamba Ramayanam).  
**Future:** each book links to `/books/{slug}`.

Each card: cover, short description, “Available in app” + optional “Also on Kindle” badges.

### 5.4 Title page — Kamba Ramayanam (`/books/kamba-ramayanam`)

Marketing detail, **not** a storefront (no web checkout in V1).

- Synopsis (Tamil + English)
- Structure: 8 kandams (Bala → Yuddha 3)
- **Pricing overview** (informational): launch kandam ~$9.99, full book ~$49.99 — *actual price in app / local currency*
- Art & narration highlights
- “Get the app” CTAs
- **Third-party availability** (when ready): “Ebook on Amazon · Audiobook on …” — outbound links only

### 5.5 Privacy (`/privacy`) — **required**

Must align with App Store privacy labels and Play Data safety. Draft sections:

| Section | Topics |
|---------|--------|
| Introduction | Karpanai app + website; operator contact |
| Information we collect | Google/Apple account (email, name), playback progress, favorites, purchase entitlements |
| How we use it | Sync library, deliver content, support |
| Third parties | Google, Apple, Google Play, RevenueCat, AWS (Cognito, API, CDN) |
| Data retention | Account data kept while account active |
| Deletion | Email request until in-app delete ships; what gets deleted |
| Children | Not directed at under 13 (adjust if needed) |
| Changes | Last updated date |
| Contact | support@karpanai.in |

### 5.6 Terms (`/terms`) — **recommended**

| Section | Topics |
|---------|--------|
| Acceptance | Using app / site |
| Service description | Digital audiobook licenses via IAP |
| Purchases | Apple/Google handle payment; no refunds via Karpanai directly |
| License | Personal, non-transferable listening |
| Account | Sign-in requirements, termination |
| Content | Copyright, restrictions on redistribution |
| Disclaimer | As-is service |
| Governing law | India (confirm with advisor) |
| Contact | Same as privacy |

### 5.7 Support (`/support`)

- Email: `mailto:support@karpanai.in`
- **Restore purchases:** open app → Settings → Restore
- **Delete account:** manual email process (beta) → link to privacy section
- **Report a problem:** what to include (device, OS, app version)
- Links: Privacy · Terms · Apps FAQ

### 5.8 About (`/about`) — optional at launch

- Mission: preserve and present Tamil literary classics in modern audio form
- Short founder note (optional)
- No need for heavy personal site — link to prem_profile if desired

---

## 6. Features the site can offer (no backend)

| Feature | Phase | Notes |
|---------|-------|-------|
| App Store / Play badges + links | Launch | Use official badge assets |
| Smart app banner (iOS) | Launch | Meta tag on mobile |
| Android intent / Play link | Launch | `market://` fallback |
| Open Graph + Twitter cards | Launch | Share previews for `/books/...` |
| Bilingual copy (EN + TA) | Launch or 1.1 | Start EN for store review; add TA toggle |
| Screenshot / art gallery | Launch | From `assets/store/` |
| FAQ accordion | Launch | Reduces support email |
| Beta signup (Netlify Forms / Formspree) | Beta | No server; watch spam |
| `/books` from JSON | 1.1 | Single source: export from `product_catalog.json` at build time |
| Press kit (`/press`) | 2 | Logo SVG, screenshots zip |
| Blog / changelog | 2 | MDX posts or external Substack link |
| Analytics (Plausible / GA4) | Launch | Privacy policy must disclose |
| Cookie banner | EU only if using non-essential cookies | Plausible often cookieless |
| `/.well-known/apple-app-site-association` | If universal links | Host on same domain |
| `/.well-known/assetlinks.json` | Android App Links | Same |

**Explicitly out of scope for V1 website**
- Web audio playback (stays in app)
- Web login / account management
- Web payments (Stripe) — deferred per app roadmap
- Downloading MP3s from the site

---

## 7. Design direction

**Full spec:** [BRAND_DESIGN.md](BRAND_DESIGN.md)

Summary:
- **Reference sites:** Audible, Storytel, Blinkist, MasterClass — cinematic dark marketing, art-led heroes, scroll storytelling
- **Palette:** App tokens — purple `#4A148C`, gold accent `#D4A574`, cosmic night gradients from onboarding starfield
- **Typography:** Fraunces + DM Sans (Latin), Noto Serif/Sans Tamil
- **Motion:** CSS-first hero (LCP-safe) → GSAP reveals → Lenis/parallax as T2 delight — see BRAND_DESIGN §8
- **Modes:** Dark marketing (V1 only); light legal/support — theme toggle deferred to Phase 2

---

## 8. Technical approach

**Full spec:** [TECH_STACK.md](TECH_STACK.md) · **Build tracker:** [PROGRESS.md](PROGRESS.md)

**Locked stack:** Astro 5 + Tailwind 4 + React islands + GSAP + Motion + Lenis + Embla + Radix UI. Static output to Netlify or Amplify. No vanilla-only site.

**Content as data**
- `content/books/kamba-ramayanam.md` — title copy
- `content/legal/privacy.md`, `terms.md` — versioned legal text
- Optional `data/books.json` generated from `config/product_catalog.json`

**Repo layout:** see TECH_STACK.md §4

---

## 9. Hosting: Netlify vs AWS Amplify

| | Netlify | Amplify Hosting |
|--|---------|-----------------|
| Deploy | Git push → build | Git push → build |
| Custom domain | Easy DNS | Route 53 or external DNS |
| HTTPS | Auto | Auto (ACM) |
| Forms | Built-in (beta signup) | Need external form service |
| Redirects | `_redirects` file | `amplify.yml` redirects |
| Cost | Free tier generous | Free tier OK; fits if rest on AWS |
| DX | Fastest for static marketing | Good if you want one AWS bill |

**Recommendation:** **Netlify** for speed to launch (privacy URL this week). Move to Amplify later only if you want everything in AWS — no user-facing difference.

**DNS cutover note:** `karpanai.in` currently points at the old SPA. Plan a maintenance window: deploy new site → test on Netlify preview URL → switch DNS → add redirects for old deep links.

---

## 10. SEO & metadata

- **Title template:** `{page} · Karpanai — Tamil Audiobooks`
- **Meta description:** Kamba Ramayanam and Tamil literary audiobooks on iOS & Android
- **Structured data:** `MobileApplication` schema on `/apps` (name, operatingSystem, offers)
- **Canonical URLs** on all pages
- **sitemap.xml** + `robots.txt`
- Tamil keywords in copy where natural (கம்ப ராமாயணம், தமிழ் ஆடியோ புத்தகம்)

---

## 11. Phased rollout

**Trackable checklist:** [PROGRESS.md](PROGRESS.md) (Phase 0A–3 with per-task boxes)

| Phase | Goal |
|-------|------|
| **0A** | Astro scaffold + brand tokens |
| **0B** | Animation foundation (Lenis, GSAP, Motion) |
| **0C** | Legal pages — store blocker |
| **0D** | Netlify preview deploy |
| **1** | Full marketing pages (home, apps, books) |
| **2** | i18n, analytics, press kit |
| **3** | DNS cutover + legacy redirects |

---

## 12. Open decisions (for you)

| # | Decision | Status |
|---|----------|--------|
| 1 | Primary language at launch (EN / TA / bilingual) | **Open** — EN recommended for store review |
| 2 | Domain: replace SPA at apex vs `app.karpanai.in` for legacy | **Open** |
| 3 | Support email | **Decided** — `support@karpanai.in` |
| 4 | Analytics: Plausible vs GA4 vs none | **Open** — Plausible recommended |
| 5 | Framework | **Decided** — Astro + React islands ([TECH_STACK.md](TECH_STACK.md)) |
| 6 | Design / motion | **Decided** — [BRAND_DESIGN.md](BRAND_DESIGN.md) |
| 7 | Operator / legal entity name on privacy policy | **Open** |
| 8 | Refund wording in terms | **Open** — mirror Apple/Google |

---

## 13. Relationship to `karpanai_app` repo

| Item | Location |
|------|----------|
| Mobile app | `karpanai_app/` (Flutter) |
| Legacy web player | `karpanai_in/` — **untouched** |
| New marketing site | `karpanai_website/` — this folder |
| Product IDs & pricing reference | `config/product_catalog.json` |
| Store screenshots & IAP art | `assets/store/` |
| Launch checklist (privacy URL) | `docs/STEP10_CLOSED_BETA_AND_LAUNCH_CHECKLIST.md` Part A |

Cross-link in docs when site goes live; no code coupling required beyond optional catalog sync script.

---

## 14. Next steps

1. Review [BRAND_DESIGN.md](BRAND_DESIGN.md) — colors, typography, hero wireframe
2. Answer remaining open decisions (§12)
3. **Phase 0A** — Scaffold per [PROGRESS.md](PROGRESS.md)
4. **Phase 0B** — Wire Lenis + GSAP + hero Motion early (validate feel)
5. **Phase 0C** — Draft privacy & terms → Netlify preview
6. DNS cutover when Phase 1 complete

---

*Last updated: 2026-08-02 · v1.2*
