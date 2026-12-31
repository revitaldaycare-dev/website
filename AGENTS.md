# Revital Daycare — AGENTS.md

## Project
Static HTML daycare site (ages 3–5, Reggio Emilia) served via **Cloudflare Workers** (`wrangler.jsonc`, assets from repo root). No build step, no framework, no tests.

- Repo: `revitaldaycare-dev/website` (`main` branch, origin `https://github.com/revitaldaycare-dev/website.git`)
- Domains: `revitaldaycare.com` (apex) + `www.revitaldaycare.com` → **301 to apex** (Worker `src/index.js`)
- Owner: Revital Edry / Itamar Nadjar — 20628 Londelius St, Winnetka, CA 91306 | (818) 943-5983 | revitaldaycare@gmail.com

## Stack & Wiring
- Worker: [`src/index.js`](src/index.js) — www redirect, `POST /api/contact`, security/CSP/cache headers, `env.ASSETS` fallback. `src/lighthouse-worker.js` is a stale duplicate — do not wire as `main`.
- Config: [`wrangler.jsonc`](wrangler.jsonc) — `assets.directory="./"`, `run_worker_first:true`, `not_found_handling:"404-page"`, custom domains for apex + www.
- Pages:
  - New design: `index.html`, `year-round-care.html`, `seasonal-camps.html`, `enrichment.html`, `gallery.html` (clean URLs via [`_redirects`](_redirects), shared layout/facts in `assets/js/site.js` + `assets/js/site-settings.js`, styles in `assets/css/style.css`).
  - Content pages: `winnetka.html`, `blog/*.html`, `team/*.html`, `404.html` (legacy stylesheet `styles.css`, `script.js`).
  - Learning in Action: `learning-in-action/` — synced copy from the standalone repo `C:\website` (`node scripts/sync-website.mjs <this-repo>`); edit it in the standalone repo only.
  - Photos: `photos/A1..D1` for page photo slots, `photos/gallery/<category>/` for the gallery; `images/` holds legacy/responsive photos.
- SEO: `sitemap.xml`, `robots.txt`, `llms.txt`, JSON-LD (static in page heads for new design/content pages; `schemas.js` for legacy redirecting pages), Open Graph/Twitter tags.
- Service worker: `sw.js` (registered by `assets/js/site.js`), served with `Cache-Control: no-cache`.

## Commands
```bash
npm install
npm run dev               # local dev (Worker + assets)
npm run deploy            # deploy to Cloudflare (needs CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID)
npx wrangler deployments list
curl -I https://revitaldaycare.com/
curl -I https://www.revitaldaycare.com/   # must be 301 → https://revitaldaycare.com/
```
Node `>=22.0.0`; `wrangler` is pinned to `4.156.0`.

## Deploy & Verify (GitHub)
**Deploy path is GitHub → Workers.** Pushing to `main` triggers CI; do not deploy from a laptop unless fixing an outage.

- Single workflow: [`.github/workflows/deploy-and-check.yml`](.github/workflows/deploy-and-check.yml)
  - `deploy` job: `cloudflare/wrangler-action@v4` with `wranglerVersion: "4.156.0"`.
  - `check` job: waits 30s, checks apex `200` for main routes + `/learning-in-action/`, confirms internal files (`/.github/...`, `/src/...`, `/wrangler.jsonc`, `/package.json`, `/AGENTS.md`) return `404`, asserts `www` is `301`, security headers exist, and 404 responses are not cached `immutable`.
- Secrets required in GitHub repo settings: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- Manual trigger: `gh workflow run deploy-and-check.yml` or Actions tab → Run workflow.

## Constraints — Do Not Break
- **www 301** must stay in [`src/index.js`](src/index.js) — apex is canonical.
- **No critical-CSS inlining** — previously rejected, do not re-add.
- **CSP**: `script-src 'self' https://static.cloudflareinsights.com` (no `unsafe-inline` for scripts). `style-src` keeps `'unsafe-inline'`. Defined in `src/index.js` — keep in sync if adding external scripts.
- **_redirects**: new design pages rewrite clean URLs to `.html` (`200`); legacy pages `/program`, `/about`, `/faq`, etc. `301` to the new pages.
- **Facts** live in `assets/js/site-settings.js` (ages 3–5, hours Mon–Thu 8:00–4:00, Fri 8:00–3:00, phone, camps). Keep JSON-LD/schema hours and ages in sync.
- **Contact form**: `POST /api/contact` in Worker (validates name/email/message/consent, forwards to `env.CONTACT_WEBHOOK` if set, else returns `{success:true}`).

## Gotchas
- [`.assetsignore`](.assetsignore) excludes from deploys: `*.md`, `package.json`, `wrangler.jsonc`, `src/`, `.github/`, `.omo/`, `.codegraph/`, `.wrangler/`, legacy, retired `images/infant-*` + `images/toddler-*`.
- Cache headers are set in Worker, not `_headers`: successful images/css/js (except LIA css/js) `immutable` 1y; LIA css/js `max-age=3600`; HTML `max-age=3600, must-revalidate`; `/sw.js` `no-cache`; 404 responses never `immutable`.
- `POST /api/contact` should be tested with both `application/json` and `multipart/form-data` when changing the Worker.
- Private folders `drive-download-…/` and `science /` are gitignored and never deployed.
