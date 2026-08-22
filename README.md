# Karpanai Marketing Website

Static marketing site for [karpanai.in](https://karpanai.in) — mobile-first, built with Astro + Tailwind + React islands.

## Requirements

- **Node.js 22+** (see `.node-version`)

```bash
nvm use 22   # or: nvm install 22
```

## Commands

```bash
cd karpanai_website
npm install
npm run dev      # http://localhost:4321
npm run build    # output → dist/
npm run preview  # preview production build
```

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, features, download CTAs |
| `/apps` | App features & FAQ |
| `/books` | Catalog hub |
| `/books/kamba-ramayanam` | Title landing |
| `/privacy` | Privacy policy (store requirement) |
| `/account-deletion` | Account & data deletion (Play / App Store) |
| `/terms` | Terms of service |
| `/refunds` | Refund & cancellation policy |
| `/support` | Help & contact |
| `/about` | Brand story |

## Deploy (Netlify)

**Full steps:** [DEPLOY.md](DEPLOY.md) — this repo → GitHub → Netlify → `karpanai.in`.

Quick Netlify settings (repo **root**, not a monorepo subfolder):

| Setting | Value |
|---------|--------|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node | 22 (`netlify.toml`) |

When live on stores: edit `src/data/site.json` — set store URLs and `launch.showBanner: false`.

## Docs

- [SITE_PLAN.md](SITE_PLAN.md) — site map & content plan
- [BRAND_DESIGN.md](BRAND_DESIGN.md) — design system
- [TECH_STACK.md](TECH_STACK.md) — architecture
- [PROGRESS.md](PROGRESS.md) — build checklist

## Config

Edit `src/data/site.json` for support email, store links, and nav.
