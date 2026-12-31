# Revital Daycare — website

Static site for **Revital Daycare**, a licensed Winnetka, CA childcare program for ages 3–5 (Reggio Emilia inspired). Served through Cloudflare Workers from this repository.

- Live: <https://revitaldaycare.com/>
- Learning in Action showcase: <https://revitaldaycare.com/learning-in-action/>
- Deploy: push to `main` → GitHub Actions `.github/workflows/deploy-and-check.yml` (deploys with Wrangler `4.156.0`, then checks the live site)
- Agent/contributor notes: [AGENTS.md](AGENTS.md)
- Plans, audits, content and setup notes: [docs/README.md](docs/README.md)

## Folder map

```
index.html, year-round-care.html,   New-design pages (shared header/footer from assets/js/site.js)
seasonal-camps.html, enrichment.html,
gallery.html
winnetka.html, blog/, team/, 404.html  Legacy content pages (still on assets/css/legacy.css + assets/js/legacy.js)
learning-in-action/                 Synced copy of the standalone Learning in Action repo (C:\website)
assets/css/style.css                New-design styles
assets/css/legacy.css               Legacy content page styles
assets/js/site.js, site-settings.js New-design layout, interactions and site facts (phone, hours, camps)
assets/js/legacy.js                 Legacy content page scripts
assets/art/, assets/img/            Illustrations, logo, favicon
photos/, images/                    Photos for the new pages and legacy pages
src/index.js                        Cloudflare Worker: www redirect, /api/contact, headers, cache rules
_redirects                          Clean-URL rewrites, retired legacy 301s, old asset aliases
sw.js                               Service worker (precache + runtime caching)
sitemap.xml, robots.txt, llms.txt   SEO / AI-search files
docs/                               Plans, audits, content and setup notes (not deployed)
```

## Local preview

```bash
npm install
npm run dev        # http://localhost:8787 (Worker + static assets)
npm run deploy     # manual deploy; CI does this on push to main
```

Requires Node.js 22 or newer. See [AGENTS.md](AGENTS.md) for cache/CSP/redirect constraints.

## Editing

- **Facts** (phone, hours, ages, camps, gallery categories): `assets/js/site-settings.js`. Keep JSON-LD hours/ages in the HTML in sync.
- **Learning in Action**: edit only in the standalone repo (`C:\website`), then sync with `node scripts/sync-website.mjs <this-repo>`.
- **Retired pages**: there are no stub files; add the 301 rule to `_redirects`.
- **Worker changes**: `src/index.js` — test `/api/contact` with JSON and `multipart/form-data`, plus redirects and 404 caching.
