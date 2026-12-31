# Revital Daycare — AGENTS.md

## Project
Static HTML daycare site (ages 3–5, Reggio Emilia) served via **Cloudflare Workers** (`wrangler.jsonc`, assets from repo root). No build step, no framework, no tests.

- Repo: `revitaldaycare-dev/website` (`main` branch, origin `https://github.com/revitaldaycare-dev/website.git`)
- Domains: `revitaldaycare.com` (apex) + `www.revitaldaycare.com` → **301 to apex** (Worker `src/index.js`)
- Owner: Revital Edry / Itamar Nadjar — 20628 Londelius St, Winnetka, CA 91306 | (818) 943-5983 | revitaldaycare@gmail.com

## Stack & Wiring
- Worker: [`src/index.js`](src/index.js) — www redirect, `POST /api/contact`, security/CSP/cache headers, `env.ASSETS` fallback.
- Config: [`wrangler.jsonc`](wrangler.jsonc) — `assets.directory="./"`, `run_worker_first:true`, `not_found_handling:"404-page"`, custom domains for apex + www.
- Pages:
  - New design: `index.html`, `year-round-care.html`, `seasonal-camps.html`, `enrichment.html`, `gallery.html` (clean URLs via [`_redirects`](_redirects), shared layout/facts in `assets/js/site.js` + `assets/js/site-settings.js`, styles in `assets/css/style.css`).
  - Legacy content pages (not yet migrated): `winnetka.html`, `blog/*.html`, `team/*.html`, `404.html` — use `assets/css/legacy.css` and `assets/js/legacy.js`.
  - Learning in Action: `learning-in-action/` — synced copy from the standalone repo `C:\website` (`node scripts/sync-website.mjs <this-repo>`); edit it in the standalone repo only.
  - Photos: `photos/A1..D1` for page photo slots, `photos/gallery/<category>/` for the gallery; `images/` holds legacy/responsive photos.
- SEO: `sitemap.xml`, `robots.txt`, `llms.txt`, JSON-LD (static in page heads; `schemas.js` was removed with the retired redirect pages), Open Graph/Twitter tags.
- Service worker: [`sw.js`](sw.js) (v6; registered by both `assets/js/site.js` and `assets/js/legacy.js`), served with `Cache-Control: no-cache`. Bump `CACHE_NAME` when changing the precache list.
- Redirects live only in [`_redirects`](_redirects): clean-URL rewrites (200), retired legacy pages 301 to new routes, and `/styles.css` → `/assets/css/legacy.css` + `/script.js` → `/assets/js/legacy.js` (200) so cached/legacy URLs keep working. Retired legacy HTML files were deleted; add new redirects to `_redirects` instead of restoring stubs.
- Docs: `docs/README.md` indexes plans, audits, content and setup notes. `docs/` is not deployed.

## Commands
```bash
npm install
npm run dev               # local dev (Worker + assets) on :8787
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
- Manual trigger: Actions tab → Run workflow, or `gh workflow run deploy-and-check.yml`.

## Constraints — Do Not Break
- **www 301** must stay in [`src/index.js`](src/index.js) — apex is canonical.
- **No critical-CSS inlining** — previously rejected, do not re-add.
- **CSP**: `script-src 'self' https://static.cloudflareinsights.com` (no `unsafe-inline` for scripts). `style-src` keeps `'unsafe-inline'`. Defined in `src/index.js` — keep in sync if adding external scripts.
- **_redirects**: new design pages rewrite clean URLs to `.html` (`200`); retired legacy URLs `301` to new pages. Both `/path` and `/path.html` forms must stay covered when removing a legacy page.
- **Facts** live in `assets/js/site-settings.js` (ages 3–5, hours Mon–Thu 8:00–4:00, Fri 8:00–3:00, phone, camps, gallery categories). Keep JSON-LD/schema hours and ages in sync. The license number is currently inconsistent between `site-settings.js` (`195700750`, marked CHECK) and legacy content pages (`197312451`) — confirm with the owner and unify before changing.
- **Contact form**: `POST /api/contact` in Worker (validates name/email/message/consent, forwards to `env.CONTACT_WEBHOOK` if set, else returns `{success:true}`). New-design pages currently use call/text/email links rather than the form; the endpoint is only exercised by tests/legacy JS.

## Gotchas
- [`.assetsignore`](.assetsignore) excludes from deploys: `*.md`, `docs/`, `package.json`, `package-lock.json`, `wrangler.jsonc`, `src/`, `.github/`, `.omo/`, `.codegraph/`, `.wrangler/`, `legacy/`, retired `images/infant-*` + `images/toddler-*`.
- Cache headers are set in Worker, not `_headers`: successful images/css/js (except LIA css/js and `/sw.js`) `immutable` 1y; LIA css/js `max-age=3600`; HTML `max-age=3600, must-revalidate`; `/sw.js` `no-cache`; 404 responses never `immutable`.
- `Link: rel=preload` is set for new-design pages (`/assets/css/style.css`) and legacy pages (`/assets/css/legacy.css`), but not for `/learning-in-action/*`.
- `POST /api/contact` should be tested with both `application/json` and `multipart/form-data` when changing the Worker.
- Private folders `drive-download-…/` and `science /` are gitignored and never deployed.
