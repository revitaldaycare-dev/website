# Website Improvement Plan — December 2026

**Date:** 2026-12-30
**Site:** <https://revitaldaycare.com> (Cloudflare Workers, static assets from repo root)
**Scope:** `revitaldaycare-dev/website` (the merged site, including `/learning-in-action/`).
Learning in Action is edited in the standalone repo `C:\website` and synced here.

This plan supersedes the August 2026 plans for forward work. Those documents remain in
`docs/plans/` and `docs/audits/` as history; many of their findings refer to pages that have
since been retired or redesigned.

---

## 1. Where the site stands (baseline)

Completed in December 2026:

- New-design pages: `/`, `/year-round-care`, `/seasonal-camps`, `/enrichment`, `/gallery`,
  plus `/learning-in-action/` (88 photos, 5 areas).
- Worker: `www` → apex 301, `POST /api/contact`, CSP/security headers, cache rules that never
  mark 404s immutable, `/sw.js` `no-cache`, Learning in Action CSS/JS limited to 1 hour.
- Retired legacy pages are 301-redirected via `_redirects`; their HTML stubs and `schemas.js`
  were removed. `styles.css` / `script.js` moved to `assets/css/legacy.css` /
  `assets/js/legacy.js` (old URLs still resolve via `_redirects`).
- Docs moved into `docs/`; root `README.md` added; stale `src/lighthouse-worker.js`,
  `.pagesignore` and empty `GEMINI.md` removed.

Live measurement (Playwright 1.66 + axe-core 4.14 + Lighthouse 13.9, 2026-12-30): Lighthouse
averages are Performance 93.1 mobile / 97.5 desktop, Accessibility 98.2, Best Practices 91.3,
SEO 100. The full results, including the performance and accessibility findings that feed the
items below, are in
[docs/audits/PLAYWRIGHT-LIGHTHOUSE-AUDIT-2026-12-30.md](../audits/PLAYWRIGHT-LIGHTHOUSE-AUDIT-2026-12-30.md).

Still true today:

| Area | Current state |
| --- | --- |
| Pages | 5 new-design pages, Learning in Action, and 6 legacy pages (`winnetka.html`, 2 blog posts, 2 team pages, `404.html`) |
| Redirects | 13 retired HTML files removed; all still 301 via `_redirects` (verified locally) |
| Repo weight | ~50 MB excluding `.git`/`node_modules` — `images/` 22 MB, Learning in Action 14 MB, `photos/` 10 MB, `assets/` 3.7 MB |
| Sitemap | 11 URLs; legacy pages still listed with `.html` URLs and `lastmod` 2026-09-02 |
| Docs | `docs/` holds 20 historical files plus this plan and `docs/README.md` |

---

## 2. Prioritized backlog

Priority key: **P0** = accuracy/legal/trust or broken user path; **P1** = visible quality or SEO
gain; **P2** = polish/maintenance.

| # | Priority | Item | Effort | Impact |
| --- | --- | --- | --- | --- |
| 1 | P0 | Confirm and unify the CDSS license number | S | High — trust/legal accuracy |
| 2 | P0 | Publish a live Privacy Policy page | S–M | High — legal/trust, consent link |
| 3 | P0 | Decide the contact path: tour form + webhook, or remove the dead endpoint | M | High — inquiries must not vanish |
| 4 | P0 | Make sitemap URLs and canonical URLs agree (clean vs `.html`) | S | Medium — SEO hygiene |
| 5 | P1 | Migrate the 6 remaining legacy pages to the new design | M–L | High — consistency, removes stale facts/nav |
| 6 | P1 | Add intrinsic dimensions to gallery images (83 of 88 lack them) | S | Medium — CLS/performance |
| 7 | P1 | Strengthen thin pages: seasonal camps (static HTML) and enrichment | M | High — SEO/content |
| 8 | P1 | Refresh blog/content cadence and update sitemap `lastmod` | Ongoing | Medium — freshness |
| 9 | P1 | Local SEO: Google Business Profile, reviews, citations | Ongoing | High — local discovery |
| 10 | P2 | Prune unused images and compress/convert the largest assets | M | Medium — deploy size, speed |
| 11 | P2 | Automate checks: dead links, meta/JSON-LD, sitemap, redirects, Lighthouse | M | Medium — prevents regressions |
| 12 | P2 | Service worker: stop hand-bumping `CACHE_NAME`, add offline fallback | S | Low–Medium |
| 13 | P2 | IndexNow ping on deploy + Search Console/Bing verification | S | Low–Medium |
| 14 | P2 | Trim CSP allowances that are not used (e.g. `google-analytics.com` connect-src) | S | Low |

---

## 3. Details and acceptance criteria

### P0-1. Confirm and unify the license number

**Problem:** The new design reads `licenseNumber` from `assets/js/site-settings.js`
(`195700750`, with a `CHECK against the paper license` comment). Legacy live pages
(`winnetka.html`, blog posts, `404.html`) hardcode `CDSS License #197312451`.

**Do:**
1. Confirm the correct number against the CDSS license/paper certificate with the owner.
2. Update `assets/js/site-settings.js` and every hardcoded occurrence, and make JSON-LD match.
3. After migrating legacy pages (P1-5), remove hardcoded duplicates so `data-site="licenseNumber"`
   is the only source.

**Done when:** `rg '195700750|197312451'` shows a single value used consistently everywhere.

**Same fix, hours:** Legacy pages (`winnetka.html`, `404.html`) show `6:30 AM - 6:00 PM` in
their footer while their own JSON-LD and `site-settings.js` say `8:00 AM - 4:00 PM`
(Mon–Thu, Fri to 3:00 PM). Confirm real hours with the owner and make footer, `site-settings.js`
and all JSON-LD agree. (Live audit 2026-12-30.)

### P0-2. Publish a live Privacy Policy page

**Problem:** `/privacy` and `/privacy.html` currently 301 to `/`; there is no reachable policy.
The removed `privacy.html` held usable policy text (recover from git history) but also carried
the stale license number and legacy layout.

**Do:**
- Create a new-design `privacy.html` with `/privacy` rewrite (`200`) in `_redirects`, removing
  the two 301 rules for `/privacy` and `/privacy.html`.
- Cover: what is collected (contact details, analytics if enabled), how it is used, third-party
  services (Google Fonts, Cloudflare, Instagram), photo consent, contact method, "last updated".
- Link it from the shared footer in `assets/js/site.js` (so every new-design page has it) and
  add it to `sitemap.xml`.
- If a contact form is added (P0-3), link the policy next to the consent checkbox.

**Done when:** `/privacy` returns `200`, is linked from the footer, and is in the sitemap.

### P0-3. Decide and finish the contact path

**Problem:** New-design pages only offer call/text/email links; no live page renders
`#contactForm`. Yet `POST /api/contact` is still deployed, and `assets/js/legacy.js` still has
the form handler. Without `env.CONTACT_WEBHOOK`, the Worker returns `{success:true}` without
sending anything.

**Do (pick one):**
- **Option A — keep web inquiries:** add an accessible tour-request form to the `#contact`
  section of `index.html` (name, email, phone, program, message, consent), wired to
  `POST /api/contact` in `assets/js/site.js` with status/error messaging and a `mailto:` fallback.
  Set the `CONTACT_WEBHOOK` secret in Cloudflare and verify real delivery to
  `revitaldaycare@gmail.com`. Optionally return an error (not success) when no webhook is set.
- **Option B — phone/text/email only:** remove `/api/contact` from `src/index.js`, delete the
  form handler from `assets/js/legacy.js`, and update `AGENTS.md`.

**Done when:** either a submitted test message arrives in the inbox, or the unused endpoint and
handler are gone. Test both `application/json` and `multipart/form-data` if keeping the API.

### P0-4. Sitemap and canonical URLs agree

**Problem:** `sitemap.xml` lists `/winnetka.html`, `/blog/*.html`, `/team/*.html`, while
`_redirects` also serves clean URLs (`/winnetka`, `/team/revital-edry`) with `200` and canonical
tags point at the `.html` form. New-design pages canonically use clean URLs but `.html` variants
also return `200` (canonical resolves this, so lower risk).

**Do:**
- Pick one canonical form per page. Recommended: clean URLs (`/winnetka`, `/team/revital-edry`)
  with `301` from the `.html` form, matching the new pages; or keep `.html` and `301` clean →
  `.html` (drop the `200` rewrites).
- Update canonical tags, `_redirects`, `sitemap.xml` and internal links to match.
- Refresh `lastmod` dates whenever a page's content changes (or generate them in CI).

**Also seen live (2026-12-30):** `/index.html`, `/year-round-care.html` (and the other
new-design `.html` aliases), `/learning-in-action` (no trailing slash) and
`/team/revital-edry` return `200` duplicates alongside their canonical URL; `/about/`,
`/winnetka/` and `/year-round-care/` return `404` while the non-slash form works; and
`http://www.` → `https://www.` → apex is a two-hop redirect. All have correct canonical tags
today, so this is low-risk cleanup: 301 alternate forms to the canonical URL in one hop.

**Done when:** every URL in `sitemap.xml` returns `200` and its canonical equals its own URL;
no alternate URL returns `200` without pointing to the canonical.

### P1-5. Migrate remaining legacy pages to the new design

**Problem:** `winnetka.html`, `blog/choosing-preschool-winnetka.html`,
`blog/prek-kindergarten-readiness.html`, `team/revital-edry.html`,
`team/itamar-nadjar.html` and `404.html` still use the old stylesheet/script. Their nav and
footer link to retired URLs (`/about.html`, `/program.html`, `/contact.html`,
`/privacy.html`) that 301, and they hardcode old facts (license number, old phone format).

**Do:**
- Rebuild each page on the shared header/footer (`#site-header`, `#site-footer`, `site.js`,
  `site-settings.js`, `assets/css/style.css`), keeping the existing URLs/copy and JSON-LD.
- Rewrite internal links to current clean routes; link the privacy page; remove legacy-only
  markup/scripts.
- Rebuild `404.html` on the new design (keep `noindex`).
- Once no page uses them, delete `assets/css/legacy.css` and `assets/js/legacy.js` and their
  alias rules only if no cached HTML depends on them (keep the `_redirects` aliases for a
  release, or indefinitely — they cost one rule each).

**Done when:** no served HTML references `legacy.css`/`legacy.js`, every internal link resolves
in one hop (no 301 chains), and facts come from `site-settings.js`.

### P1-6. Gallery image dimensions

**Problem:** 83 of 88 `<img>` elements in `gallery.html` have no `width`/`height` (the grid is
square thumbnails, so `width="400" height="400"` is a safe placeholder if thumbs are square) and
one image in `learning-in-action/index.html` lacks dimensions.

**Do:** add `width`/`height` (or CSS `aspect-ratio` with a fixed grid row) to every gallery
image; regenerate the Learning in Action file in `C:\website` and sync. Re-audit with a script
that counts `<img>` missing `alt`, `width` or `height`.

**Done when:** audit reports `noWH=0` for all served pages.

### P1-7. Strengthen thin pages

**Problem:** `seasonal-camps.html` has ~103 words in static HTML — camp cards are rendered by
JavaScript from `site-settings.js`, so crawlers and no-JS visitors see little. `enrichment.html`
(~135 words) and `gallery.html` (~61 words) are also thin.

**Do:**
- Render the current camps as static HTML in `seasonal-camps.html` (the script can still
  reorder/hide past camps), or add a `<noscript>`/static list with dates, hours, ages and rates.
  Add `Event`/`Offer` structured data only if dates are stable; keep the existing JSON-LD valid.
- Add 2–3 short FAQ items to `/seasonal-camps` (e.g. hours, what to bring, ages) with `FAQPage`
  JSON-LD; add a short intro paragraph and 2–3 internal links to `/enrichment`,
  `/year-round-care` and `/learning-in-action/` on the thin pages.
- Add descriptive copy around the gallery on `/gallery` (what each area is, link to Learning in
  Action).
- **No-JS content:** on the new-design pages the shared header/nav/footer, contact links, phone
  number and camp cards are inserted by JavaScript; raw HTML contains `#` placeholders and only
  a handful of real links. Rendering the header/footer (or at least nav links and contact
  details) as static HTML would improve crawl reliability, no-JS usability and accessibility.

**Done when:** each core page has ≥ 250 words of static, useful copy and passes the JSON-LD
check.

### P1-8. Content cadence and freshness

- Refresh the two blog posts and publish on the cadence in `docs/content/CONTENT-CALENDAR.md`
  (remove or update that calendar if the cadence changes).
- Update `sitemap.xml` `lastmod` when content changes.
- Point blog posts at the new routes and add links to/from the new pages.

### P1-9. Local SEO

The August 2026 local audits (`docs/audits/LOCAL-SEO-ANALYSIS.md`,
`docs/content/GBP-SETUP-CHECKLIST.md`, `docs/content/GBP-READY-CONTENT.md`) remain the reference.
Focus on: consistent NAP (address is hidden on-site except city; phone format), Google Business
Profile fields matching `site-settings.js`, review requests, and a handful of accurate local
citations. Do not add doorway pages for other cities (the old city pages are 301'd — keep them
that way).

### P2-10. Asset pruning and compression

- `images/` is 22 MB, much of it unused by served pages (e.g. `images/daycare-photo-*.jpg`,
  many `-400w`/`-800w` variants, unused `assets/art/*.webp`). Verify references before deleting;
  git history keeps them.
- Largest files: `photos/B4.png` (0.74 MB), `assets/art/meadow.webp` (0.68 MB),
  `images/outdoor-play.jpg` (0.53 MB), `images/story-time.jpg` (0.52 MB), `photos/A2.jpg`
  (0.47 MB). Convert remaining JPEG/PNG photos to WebP/AVIF, add `srcset` where a page still
  serves full-size images on mobile.
- Extend `.assetsignore` only for genuinely non-public files; prefer deletion of dead assets.

### P2-11. Automated checks

Add a dependency-free script (Node/Python) runnable locally and in the `check` job for:
- internal links returning 200/301 (no 404s, no redirect chains);
- `<title>`, meta description, canonical, single `<h1>`, image `alt` + dimensions;
- JSON-LD parses;
- sitemap URLs match canonical 200 pages;
- retired URLs still 301.

Optionally add Lighthouse CI budgets (performance/accessibility/SEO) on pull requests.

### P2-12. Service worker

`sw.js` uses a hand-bumped `CACHE_NAME` (currently `v6`). Consider runtime caching only, or a
build-free version stamp (e.g. update `CACHE_NAME` in the deploy workflow), and add an offline
fallback page. Keep `/sw.js` at the root with `Cache-Control: no-cache`.

### P2-13. IndexNow

`indexnow-key.txt` is deployed at the root. Add a post-deploy step to submit changed URLs to
`https://api.indexnow.org/indexnow` (Bing/Yandex and partners) using the key. Verify the site in
Google Search Console and Bing Webmaster Tools if not already done.

### P2-14. CSP tidy-up

`connect-src` allows `https://www.google-analytics.com` and `https://cloudflareinsights.com`;
no Google Analytics script is loaded (only Cloudflare insights may be auto-injected). Remove
unused allowances once confirmed, keeping `script-src` free of `unsafe-inline` and CSP in sync
with any new third parties.

---

## 4. Suggested sequencing

1. **Week 1 (accuracy/legal):** P0-1 license number, P0-2 privacy page, P0-3 contact decision,
   P0-4 canonical/sitemap. Small, independently verifiable commits.
2. **Weeks 2–3 (consistency):** P1-5 legacy migration, P1-6 image dimensions; then delete legacy
   assets.
3. **Weeks 3–4 (content/SEO):** P1-7 thin pages, P1-8 blog/lastmod, P1-9 local SEO.
4. **Later (maintenance):** P2-10 through P2-14 as time allows.

## 5. Guardrails (from AGENTS.md)

- Do not break the `www` → apex 301; apex is canonical.
- Do not inline critical CSS; keep scripts free of inline JS (`script-src 'self'` + Cloudflare
  insights only). Any new script/style/font source must be added to the CSP in `src/index.js`.
- Keep cache rules: 404s never `immutable`, `/sw.js` `no-cache`, Learning in Action CSS/JS at
  `max-age=3600`; bump `CACHE_NAME` in `sw.js` when its precache list changes.
- Facts belong in `assets/js/site-settings.js`; keep JSON-LD hours/ages/license in sync.
- Deploy only through the GitHub Actions workflow (`deploy-and-check.yml`); verify live with the
  same checks after deploy.
