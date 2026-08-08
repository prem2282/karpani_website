# Deploy karpanai.in on Netlify

**This folder is its own Git repository** — not part of `karpanai_app`. Push to GitHub, then connect Netlify to that repo.

---

## 1. Verify locally

```bash
cd karpanai_website   # or wherever you cloned this repo
nvm use 22
npm install
npm run build
npm run preview   # http://localhost:4321
```

**Check these URLs:**

| Path | Purpose |
|------|---------|
| `/` | Home + coming soon banner |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/refunds` | Refund & cancellation policy |
| `/support` | Contact + FAQ |
| `/contact` | Redirects → `/support` |

Coming-soon mode: `src/data/site.json` → `launch.showBanner` (set `false` when stores go live).

---

## 2. Create GitHub repo and push (first time)

If this directory is not a git repo yet:

```bash
cd karpanai_website
git init
git add .
git status   # confirm: no .env, no node_modules (gitignored)
git commit -m "feat: initial Karpanai marketing site for karpanai.in"
git branch -M main
```

**Create the empty repo on GitHub** (pick one):

- **Web:** [github.com/new](https://github.com/new) → name e.g. `karpanai-website` → **no** README/license (you already have files) → Create
- **CLI** (if `gh` installed): `gh repo create karpanai-website --private --source=. --remote=origin --push`

**Push** (replace `YOUR_USER` with your GitHub username):

```bash
git remote add origin git@github.com:YOUR_USER/karpanai-website.git
git push -u origin main
```

Suggested repo name: **`karpanai-website`** (public is fine — marketing site only, no secrets).

---

## 3. Connect Netlify to this repo

You already have **karpanai.in** on Netlify tied to an **old repo**. Point it at the new one:

1. [Netlify](https://app.netlify.com) → select the **karpanai.in** site.
2. **Site configuration** → **Build & deploy** → **Continuous deployment** → **Link repository** / **Manage repository**.
3. Choose GitHub → authorize if needed → select **`karpanai-website`** (your new repo).
4. Build settings (**repo root** — no base directory):

   | Setting | Value |
   |---------|--------|
   | **Branch** | `main` |
   | **Base directory** | *(leave empty)* |
   | **Build command** | `npm run build` |
   | **Publish directory** | `dist` |

   `netlify.toml` in the repo root sets the same; Netlify will pick it up.

5. **Deploy site** → wait for green build.
6. Open **https://karpanai.in** (domain should already be on this Netlify site).

### If you cannot change repo on the existing site

1. **Add new site** in Netlify → Import from Git → `karpanai-website`.
2. Deploy successfully on the `*.netlify.app` URL.
3. **Old site:** Domain management → remove `karpanai.in`.
4. **New site:** Domain management → add `karpanai.in` + `www` if used.

---

## 4. DNS

If `karpanai.in` already points to Netlify, **no DNS change** when swapping repos.

Confirm **HTTPS** certificate is active under Domain management.

---

## 5. After go-live

- [ ] Incognito-test legal URLs (BillDesk / Play compliance)
- [ ] Footer: Privacy, Terms, Refunds, Support, Contact
- [ ] Resume BillDesk — use **https://karpanai.in** in the application description
- [ ] When stores are public: update `src/data/site.json` (`urls`, `launch.showBanner: false`)

---

## 6. Ongoing workflow

```bash
# edit site → commit → push → Netlify auto-deploys
git add .
git commit -m "docs: update support copy"
git push
```

---

## Relationship to `karpanai_app`

The Flutter app repo may list `karpanai_website/` in `.gitignore` so the website is only tracked in **`karpanai-website`** on GitHub. App docs that mention the site should link to this repo, not a subfolder path.

---

*Last updated: 2026-08-08*
