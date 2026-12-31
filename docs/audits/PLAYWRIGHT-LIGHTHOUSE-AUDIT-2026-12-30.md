# Playwright + Lighthouse Live Audit — December 30, 2026

**Site:** <https://revitaldaycare.com> (production, Cloudflare Worker)
**Scope:** 11 pages in Lighthouse (both mobile and desktop) and 12 URLs in Playwright
(the 11 pages plus a real 404 response), including axe-core accessibility scans, rendered-DOM
checks, interactions, internal links, service worker/offline behaviour, and `/api/contact`.
**Companion plan:** [website-improvement-plan-2026-12.md](../plans/website-improvement-plan-2026-12.md)
(item numbers such as P0-1 below refer to that plan).

## Tools and method

| Tool | Version / setup |
| --- | --- |
| Lighthouse | 13.9.1, headless Chrome 159.0.8154.113 |
| Lighthouse mobile | Emulated 412×823, DPR 1.75, Lighthouse mobile throttling (150 ms RTT, 1.47 Mbps down, 4× CPU slowdown) |
| Lighthouse desktop | Emulated 1350×940, no network/CPU throttling |
| Lighthouse pages | `/`, `/year-round-care`, `/seasonal-camps`, `/enrichment`, `/gallery`, `/learning-in-action/`, `/winnetka`, `/blog/choosing-preschool-winnetka.html`, `/blog/prek-kindergarten-readiness.html`, `/team/revital-edry.html`, `/team/itamar-nadjar.html` (11 pages × 2 modes = 22 runs) |
| Playwright | `playwright-core` 1.66.1 driving system Chrome 159 |
| Playwright viewports | Desktop 1440×900; mobile 390×844, DPR 2, `isMobile`, `hasTouch` (12 URLs × 2 = 24 page loads) |
| axe-core | 4.14.1 injected into the rendered page (CSP bypassed for the injection only; a separate clean load captured console output) |
| Node / OS | Node 24.20.0, Windows |

Service workers were blocked during the Lighthouse and normal Playwright page loads so that
stale precache would not mask live responses; a dedicated context without blocking tested
registration, caching, and offline behaviour. Raw JSON (`lh/*.json`, `pw/results.json`,
`pw/axe-console.json`, screenshots) was generated in a temporary folder and is not committed;
the numbers are reproduced in full below.

---

## 1. Executive summary

The site is in **good overall shape**. Every page loads, there are no broken images, no missing
`alt` attributes, no duplicate IDs, no empty links/buttons, no horizontal overflow on the new
design, no JavaScript errors from site code, and no failed network requests. All tested
interactions (mobile menu, gallery filters and lightbox, camps rendering, Learning in Action
nav/filter/lightbox) work on desktop and mobile. Service worker registration and offline
navigation work. Lighthouse SEO is **100** on every page and axe-core finds **zero violations**
on 7 of 12 pages.

The real problems are concentrated in **image weight**, **JavaScript-injected primary content**
(camps, photos, header/footer), **legacy-page accessibility/consistency**, and **legal/trust
facts** that still differ between old and new pages.

| Area | Mobile average | Desktop average | Notes |
| --- | --- | --- | --- |
| Performance | **93.1** (range 78–100) | **97.5** (range 85–100) | 8/11 mobile and 10/11 desktop pages score ≥ 90 |
| Accessibility | **98.2** | **98.2** | 7/11 pages at 100; 4 legacy pages at 95 |
| Best Practices | **91.3** | **91.3** | Every page 92, blog posts 88 (CSP console error on all pages; image aspect ratio on blogs) |
| SEO | **100** | **100** | All 11 pages |

Highest-impact findings:

1. **Home mobile LCP 4.7 s and enrichment mobile LCP 5.5 s (poor).** Home's LCP element is the
   logo rendered through a JS-built SVG `<image>`; enrichment's LCP is a camp photo inserted by
   JavaScript. Both are compounded by very large decorative art (e.g. `meadow.webp` is 696 KB
   and loads on every new-design page) and render-blocking CSS/Google Fonts (~0.7–1.0 s).
2. **Seasonal Camps desktop CLS 0.221.** Camp cards are injected after paint, pushing the
   contact section down.
3. **A Cloudflare-injected inline script is blocked by CSP on every page**, producing one
   console error per page load and capping Best Practices at 92 (88 on blog posts, which also
   have a distorted author avatar).
4. **Legal/trust facts still disagree across pages.** License `195700750` on new-design pages
   vs `197312451` on legacy pages; footer hours `6:30 AM–6:00 PM` on `winnetka`/`404` vs
   `8:00 AM–4:00 PM` (Fri 3:00 PM) in JSON-LD and `site-settings.js`.
5. **No live Privacy Policy.** `/privacy` and `/privacy.html` 301 to `/`; legacy footers link
   to it in a link with 1.16:1 contrast (axe serious), and new-design footers omit a privacy
   link entirely.
6. **Legacy pages need migration (plan P1-5).** Besides the facts above, team pages overflow
   to a 435 px layout on a 390 px phone (fixed 400 px portrait), blog author avatars are
   stretched (400×533 image forced into 80×80), and legacy mobile LCP is 2.4–2.6 s on team
   photos.
7. **Learning in Action works but is heavy.** Mobile TBT 395 ms (poor main-thread style/layout
   from the 88-item gallery); four 126–291 KB JPEGs load up front (783 KB) and Lighthouse
   estimates ~990 KiB of image savings on desktop.
8. **No page contains a form.** `/api/contact` validates requests correctly but is unused by
   the UI (plan P0-3).

---

## 2. Lighthouse results

Scores and lab metrics from the live site. Transfer size is the total page weight reported by
Lighthouse. Thresholds for context: Core Web Vitals "good" = LCP ≤ 2.5 s, CLS ≤ 0.1; lab TBT
"good" < 200 ms, "needs improvement" 200–600 ms. Lighthouse 13's scoring curve gives some
sub-1 audit scores even when a metric is inside the "good" band (for example desktop home at
FCP 0.75 s / LCP 1.55 s / SI 1.43 s scores 93, not 100); the findings below focus on metrics
that miss the "good" bands.

### 2.1 Mobile (emulated, throttled)

| Page | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | SI | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | **78** | 100 | 92 | 100 | 1.8 s | **4.7 s** | 143 ms | 0.006 | 4.3 s | 1,837 KiB |
| `/year-round-care` | 91 | 100 | 92 | 100 | 1.9 s | **3.3 s** | 23 ms | 0.000 | 1.9 s | 1,404 KiB |
| `/seasonal-camps` | 98 | 100 | 92 | 100 | 1.9 s | 1.9 s | 1 ms | 0.000 | 2.0 s | 1,510 KiB |
| `/enrichment` | **79** | 100 | 92 | 100 | 1.8 s | **5.5 s** | 7 ms | 0.000 | 2.0 s | 1,438 KiB |
| `/gallery` | 96 | 100 | 92 | 100 | 1.8 s | **2.6 s** | 0 ms | 0.000 | 1.8 s | 1,629 KiB |
| `/learning-in-action/` | 89 | 100 | 92 | 100 | 1.6 s | 1.6 s | **395 ms** | 0.000 | 2.0 s | 821 KiB |
| `/winnetka` | 99 | 100 | 92 | 100 | 0.8 s | 0.8 s | 111 ms | 0.000 | 1.0 s | 353 KiB |
| `/blog/choosing-preschool-winnetka.html` | 99 | 95 | 88 | 100 | 1.0 s | 1.0 s | 124 ms | 0.000 | 1.0 s | 76 KiB |
| `/blog/prek-kindergarten-readiness.html` | 100 | 95 | 88 | 100 | 1.0 s | 1.0 s | 8 ms | 0.000 | 1.0 s | 75 KiB |
| `/team/revital-edry.html` | 97 | 95 | 92 | 100 | 1.0 s | **2.6 s** | 62 ms | 0.000 | 1.4 s | 309 KiB |
| `/team/itamar-nadjar.html` | 98 | 95 | 92 | 100 | 1.0 s | 2.4 s | 40 ms | 0.000 | 1.0 s | 256 KiB |

Mobile LCP is poor (> 4.0 s) on 2 pages and needs improvement (2.5–4.0 s) on 3 more; 6 of 11
pages are in the good band. All mobile CLS values are good. TBT is good on 10 of 11 pages
(Learning in Action is the exception at 395 ms).

### 2.2 Desktop (emulated, unthrottled)

| Page | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | SI | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 93 | 100 | 92 | 100 | 0.7 s | 1.6 s | 0 ms | 0.010 | 1.4 s | 1,837 KiB |
| `/year-round-care` | 98 | 100 | 92 | 100 | 0.6 s | 1.0 s | 0 ms | 0.012 | 0.8 s | 1,664 KiB |
| `/seasonal-camps` | **85** | 100 | 92 | 100 | 0.7 s | 1.3 s | 0 ms | **0.221** | 1.0 s | 1,507 KiB |
| `/enrichment` | 99 | 100 | 92 | 100 | 0.6 s | 1.0 s | 0 ms | 0.012 | 0.7 s | 1,439 KiB |
| `/gallery` | 97 | 100 | 92 | 100 | 0.8 s | 1.1 s | 0 ms | 0.014 | 0.8 s | 1,990 KiB |
| `/learning-in-action/` | 100 | 100 | 92 | 100 | 0.4 s | 0.4 s | 0 ms | 0.000 | 0.6 s | 1,249 KiB |
| `/winnetka` | 100 | 100 | 92 | 100 | 0.3 s | 0.3 s | 0 ms | 0.000 | 0.5 s | 352 KiB |
| `/blog/choosing-preschool-winnetka.html` | 100 | 95 | 88 | 100 | 0.3 s | 0.3 s | 0 ms | 0.000 | 0.4 s | 82 KiB |
| `/blog/prek-kindergarten-readiness.html` | 100 | 95 | 88 | 100 | 0.3 s | 0.3 s | 0 ms | 0.000 | 0.4 s | 77 KiB |
| `/team/revital-edry.html` | 100 | 95 | 92 | 100 | 0.3 s | 0.6 s | 0 ms | 0.000 | 0.7 s | 304 KiB |
| `/team/itamar-nadjar.html` | 100 | 95 | 92 | 100 | 0.3 s | 0.6 s | 0 ms | 0.000 | 0.4 s | 256 KiB |

Desktop performance is strong: every page except Seasonal Camps (CLS) scores ≥ 93. Seasonal
Camps is the only page with a poor CLS (0.221, "needs improvement" band) due to layout shift
when the camp cards are injected.

### 2.3 Performance findings

#### Home mobile LCP 4.7 s (score 78)

- **LCP element:** `<image href="assets/img/logo.png" width="967" height="1264" mask="url(#lmask)">`
  inside `#logo-draw > svg`. The static `<img src="assets/img/logo.png">` in the HTML is replaced
  at startup by `site.js` with an SVG (paths, mask, blur filter, brush) for the 8.5-second
  paint-in animation. Lighthouse reports `fetchpriority=high` is not applied; the request is
  discoverable initially and not lazy-loaded, but the element that becomes LCP is generated by
  JavaScript.
- **Image weight on mobile: 1,672 KiB across 10 images** (22 requests total). Top items:
  `assets/art/meadow.webp` 696 KB (2016×568, decorative grass strip at the bottom of the
  contact section), `seasons-tree.webp` 172 KB, `birds-three.webp` 151 KB, `palette.webp`
  134 KB, `bouquet-right.webp` 133 KB, `bird-blue.webp` 131 KB, `camera.webp` 127 KB. The same
  art is served full-size on mobile and desktop with no `srcset`/`sizes`.
  Lighthouse estimates **1,494 KiB of image-delivery savings** on mobile (1,526 KiB desktop).
- **Render-blocking resources:** `assets/css/style.css` and the Google Fonts stylesheet
  (3 font files, 111 KB total: Caveat Brush, Fredoka, Nunito Sans); estimated **900 ms** of
  render-blocking time on mobile (290 ms desktop).
- **Main thread:** 4.1 s on mobile, including 1.8 s "other" and 1.3 s style & layout (the
  animated hero, blurred washes/blooms and logo SVG are expensive on a throttled CPU); TBT
  143 ms, Speed Index 4.3 s, FCP 1.8 s.
- The same `meadow.webp` (696 KB) loads on every new-design page: enrichment 1,275 KB images,
  seasonal camps 1,347 KB, year-round care 1,231 KB, gallery 1,467 KB.

#### Enrichment mobile LCP 5.5 s (score 79)

- **LCP element:** `article.camp > div.photo > img`, a photo inserted by `site.js`
  `initPhotos()` (IntersectionObserver) from `.photo[data-photo]` placeholders. The image is
  not discoverable in the initial HTML, has a 560 ms resource load delay and no
  `fetchpriority=high`; LCP is 5.5 s. `image-delivery-insight` estimates 754 KiB savings.
- Enrichment's other photos (D1) and the shared decorative art add another 1,275 KB.

#### Other mobile LCP misses

- `/year-round-care` 3.3 s: LCP is the hero `img.page-art` (`assets/art/bird-blue.webp`,
  132 KB, displayed at 200×196 CSS px). Image savings ~231 KiB; render-blocking ~690 ms.
- `/gallery` 2.6 s: hero art picture; gallery thumbnails are 500×500 WebP served into
  168×168 (mobile) / 289×289 (desktop) tiles (e.g. a 100 KB `5-thumb.webp`), ~337 KiB savings.
- `/team/revital-edry.html` 2.6 s and `/team/itamar-nadjar.html` 2.4 s: the portrait
  `images/team-revital.webp` (286 KB) / `images/team-itamar.webp` (238 KB) is the LCP, with
  184 KiB / 134 KiB wasted; no `fetchpriority=high`.
- `/learning-in-action/` LCP is fine (1.6 s) but **TBT 395 ms** on mobile: main thread 2.5 s
  (style & layout 1,134 ms, "other" 993 ms, script evaluation 146 ms) for the 88-button
  gallery. Four initial JPEGs total 783 KB:
  `process-art/02.jpg` 291 KB, `loose-parts/04.jpg` 215 KB, `life-skills/02.jpg` 151 KB,
  `exploring-nature/01.jpg` 126 KB. On desktop Lighthouse estimates **990 KiB** of image
  savings (e.g. `process-art/02.jpg` 297 KB total with ~257 KB wasted; `loose-parts/04.jpg`
  219 KB total with ~201 KB wasted).
- `/seasonal-camps`: LCP 1.9 s mobile / 1.3 s desktop, but the desktop LCP is the JS-injected
  camp photo (`div#camp-list > article.camp > div.photo > img`, not discoverable initially;
  819 ms resource load delay, `fetchpriority` not set).

#### Seasonal Camps desktop CLS 0.221 (score 85)

- Layout shift sources: `section#contact` (0.197) and the following tinted section (0.024).
  `#camp-list` is empty in the HTML and filled by `site.js` after load; the three camp cards
  and their images (which have no `width`/`height`) push everything below them down after first
  paint. Mobile CLS measured 0 in this run, but the same injection happens (desktop LCP is a
  JS-injected camp photo at 1.3 s, see below).
- The camp data is already available in `site-settings.js`; the cards can be rendered
  statically (or the list height reserved) so LCP content is in the initial HTML and nothing
  shifts.

### 2.4 Failing / imperfect Lighthouse audits

Common to **all 22 runs**:

- `errors-in-console` and `inspector-issues` (Best Practices, score 0 on every page). One
  console error per page: Cloudflare's edge injects an inline bot-management script
  (`window.__CF$cv$params = {r:'…', t:'…'}; … /cdn-cgi/challenge-platform/scripts/jsd/main.js …`)
  into the HTML; the Worker's CSP `script-src 'self' https://static.cloudflareinsights.com`
  blocks it. This is not site code (no site script errors occur), but it costs Best Practices
  8 points on every page and pollutes DevTools. The Cloudflare Web Analytics beacon
  (`static.cloudflareinsights.com/beacon.min.js`, ~10 KB) is allowlisted and loads normally.
  The injected script contains per-request values, so a static CSP hash will not work; fix in
  Cloudflare (disable that injection) or add a per-response nonce that Cloudflare honours.
- Render-blocking CSS / Google Fonts (see above).
- Image delivery (large decorative art, gallery thumbs, team portraits, LIA JPEGs).

Accessibility (Lighthouse): **95** on the 4 legacy content pages (2 blog posts + 2 team pages)
for `link-in-text-block`: footer "Privacy Policy" link is `#f9d971` on `#cccccc` (contrast
1.16:1, minimum 3:1 for links within text) and has no underline. All other pages score 100.

Best Practices: **88** on both blog posts for `image-aspect-ratio`: the author bio
`<img class="author-avatar" src="/images/team-revital-400w.webp" width="80" height="80">` displays a
400×533 portrait in an 80×80 square (it is visibly squashed). All other pages (except the CSP
console error) have no Best Practices failures.

SEO: no failing weighted audits on any page.

---

## 3. Playwright audit results

### 3.1 Page loads, metadata, and DOM health

All 24 loads succeeded (the `/definitely-not-a-page-xyz` request returned the expected **404**
page). Zero `pageerror` events, zero failed requests, and zero 4xx/5xx subresource responses.
Every page has `lang="en"`, exactly one `<h1>`, no duplicate `id`s, no empty links or buttons
without accessible names, and no unlabelled form controls (there are **0 forms** on all 12
pages). No rendered `href="#"` links remain after `site.js` runs; `tel:+18189435983`,
`mailto:revitaldaycare@gmail.com` and the Instagram URL are populated, and the displayed
phone number is `(818) 943-5983`.

| Page | Status | Title chars | Meta desc chars | Canonical (path) | H1 count | Images | Broken | No alt attr | No W/H | Empty alt, not aria-hidden | Horizontal overflow (390 px / 1440 px) |
| --- | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `/` | 200 | 52 | 120 | `/` | 1 | 13 | 0 | 0 | 4 | 9 | No |
| `/year-round-care` | 200 | 46 | 125 | `/year-round-care` | 1 | 12 | 0 | 0 | 6 | 6 | No |
| `/seasonal-camps` | 200 | 45 | 136 | `/seasonal-camps` | 1 | 9 | 0 | 0 | 3 | 6 | No |
| `/enrichment` | 200 | 49 | 139 | `/enrichment` | 1 | 7 | 0 | 0 | 1 | 6 | No |
| `/gallery` | 200 | 38 | 113 | `/gallery` | 1 | 89 | 0 | 0 | 83 | 7 | No |
| `/learning-in-action/` | 200 | 54 | **176** | `/learning-in-action/` | 1 | 97 | 0 | 0 | 1 | 1 | No |
| `/winnetka` | 200 | 64 | 143 | `/winnetka.html` | 1 | 2 | 0 | 0 | 0 | 0 | No |
| `/blog/choosing-preschool-winnetka.html` | 200 | 59 | 144 | same `.html` | 1 | 1 | 0 | 0 | 0 | 0 | No |
| `/blog/prek-kindergarten-readiness.html` | 200 | 48 | 151 | same `.html` | 1 | 1 | 0 | 0 | 0 | 0 | No |
| `/team/revital-edry.html` | 200 | 55 | 133 | same `.html` | 1 | 1 | 0 | 0 | 0 | 0 | **Yes — 435 px layout** |
| `/team/itamar-nadjar.html` | 200 | 51 | 138 | same `.html` | 1 | 1 | 0 | 0 | 0 | 0 | **Yes — 435 px layout** |
| `/definitely-not-a-page-xyz` | 404 | 38 | 125 | `/404.html` | 1 | 0 | 0 | 0 | 0 | 0 | No |

Notes:

- **Missing width/height** are the 82 gallery thumbnails (`<img loading="lazy" ... data-src>`
  without dimensions; 500×500 files in square CSS grid cells) plus the hidden lightbox
  placeholder on `/gallery`; the hidden lightbox placeholder on LIA (1); and the page photos
  inserted by `site.js` into `.photo[data-photo]` slots: home A1–A4 (4), year-round care
  B1–B6 (6), seasonal camps C1–C3 (3), enrichment D1 (1). Because those images are inserted
  after layout, they are also the CLS/LCP risk noted in section 2.
- **Empty alt without `aria-hidden`** counts (9/6/6/6/7) are decorative logos, art (bouquets,
  camera, meadow) and backgrounds marked `alt=""` but not hidden from the accessibility tree.
  This is valid HTML and not an axe/Lighthouse violation, but `aria-hidden="true"` (or CSS
  backgrounds / `role="presentation"`) would be cleaner.
- **LIA meta description is 176 characters** (about 15–20 over the usual ~155–160 display
  limit). All other descriptions are 113–151.
- **Team page mobile overflow:** at a 390 px viewport, `img.about-portrait` is a fixed 400 px
  wide image (`width=400`, no `max-width: 100%`), which expands the layout viewport to 435 px
  (`scrollWidth` 435). On phones the page runs 45 px wider than the screen. The right edge of
  the image is at 435 px; all other content then fits the widened viewport, so the symptom is
  an oversized/zoomed-out layout rather than a visible scrollbar in the emulator.
- **Mobile menu button** on new-design pages is hidden on desktop (expected) and visible/working
  on mobile.
- **Lazy images:** 0 lazy images failed to load on any page after full-page scrolling.

### 3.2 axe-core accessibility

axe-core 4.14.1 was run on the rendered DOM at both viewports (24 scans).

| Page | axe violations (desktop & mobile) | Lighthouse a11y |
| --- | --- | ---: |
| `/`, `/year-round-care`, `/seasonal-camps`, `/enrichment`, `/gallery`, `/learning-in-action/`, `/winnetka` | **0** | 100 |
| `/blog/choosing-preschool-winnetka.html`, `/blog/prek-kindergarten-readiness.html` | 1 × **`link-in-text-block`** (serious) — footer `<a href="/privacy.html">Privacy Policy</a>`, contrast 1.16:1 with surrounding text, no underline | 95 |
| `/team/revital-edry.html`, `/team/itamar-nadjar.html` | 1 × **`link-in-text-block`** (serious) — same privacy link | 95 |
| `/definitely-not-a-page-xyz` (404) | 1 × **`heading-order`** (moderate) — footer `<h3>Revital Daycare</h3>` follows the `<h1>` without an `<h2>` | not run in LH |

Each page also has one **incomplete** rule in axe (`color-contrast` could not be automatically
determined for text over gradient/decorative backgrounds — e.g. 9 nodes on home, 15 on Learning
in Action, 7 on Winnetka; Lighthouse's own contrast checks pass). Those should be spot-checked
manually if colors or backgrounds change.

The privacy link is both an accessibility problem and a dead end: `/privacy.html` 301s to `/`.
New-design pages and Learning in Action render **no privacy link at all** in their JavaScript
footer; legacy pages link to the redirect (plan P0-2).

### 3.3 Interactions (all passed)

Tested on both 1440×900 and 390×844:

| Page | Test | Result |
| --- | --- | --- |
| `/` | Contact links populated | `tel:+18189435983`, `mailto:revitaldaycare@gmail.com`, `https://www.instagram.com/revital_daycare/`, phone text `(818) 943-5983` |
| `/` | Mobile menu toggle | Opens `#nav.open` with `aria-expanded="true"`, first nav link visible; second click closes |
| `/` | Logo tap/click | Clicking `#logo-draw` rebuilds the SVG and restarts the paint-in animation |
| `/gallery` | Category filter | 6 filter buttons (All + 5 categories); Science shows 26 of 82 items and becomes the active filter; All restores |
| `/gallery` | Lightbox | Clicking an item opens `#lightbox` with `/photos/gallery/exploring-nature/1.webp`; Escape closes |
| `/seasonal-camps` | Camp cards | 3 cards rendered from `site-settings.js`; "Happening now" banner shows *Winter Break Camp, Monday, December 21, 2026 – Friday, January 1, 2027, 8:30 AM–3:30 PM, Ages 3 to 5, Winnetka, CA* (correct as of Dec 30, 2026) |
| `/learning-in-action/` | Mobile nav toggle | Opens `#primary-nav.is-open` with `aria-expanded="true"` |
| `/learning-in-action/` | Gallery filter | Science shows 30 of 88, count text "Showing 30 in Science", `aria-pressed="true"`; All restores |
| `/learning-in-action/` | Lightbox | Opens `1 / 88` showing `exploring-nature/01.jpg`; Next moves to `2 / 88`; Escape closes |

### 3.4 Console and network

- **Console errors:** one per page load on every page, always the CSP violation for Cloudflare's
  injected inline script (`script-src 'self' https://static.cloudflareinsights.com`). The 404
  test also logs the expected "Failed to load resource: 404" for the document itself. No errors
  originate from `site.js`, `site-settings.js`, `assets/js/legacy.js`, or Learning in Action's
  `main.js`.
- **Page errors:** 0. **Failed requests:** 0. **Bad subresource responses:** 0.
- **Console warnings:** only "Service Worker registration blocked by Playwright" in the
  service-worker-blocked audit contexts.

### 3.5 Service worker and offline

- Registered at scope `https://revitaldaycare.com/`, active, state `activating` at first check;
  after reload the page is controlled (`navigator.serviceWorker.controller` true).
- Cache `revital-daycare-v6` exists with **34 entries**.
- **Offline navigation to a precached page** (`/gallery`) loads from cache: title
  "Gallery | Revital Daycare, Winnetka CA".
- **Offline navigation to an unvisited URL** (`/never-visited-offline`) returns the cached
  homepage fallback (title "Revital Daycare | Licensed Childcare in Winnetka, CA"; the address
  bar keeps the requested URL). This matches `sw.js`'s navigation fallback to `/`.
- No service-worker errors were observed.

### 3.6 `/api/contact` endpoint

Tested with Playwright's request client against the live Worker. All responses were JSON with
`Cache-Control: no-store` and `Content-Type: application/json; charset=utf-8`.

| Request | Status | Body |
| --- | ---: | --- |
| `GET` | 405 | `{"success":false,"error":"Method not allowed"}` |
| `OPTIONS` | 405 | same (no CORS preflight support; endpoint is same-origin only) |
| `POST` `text/plain` | 415 | `{"success":false,"error":"Unsupported content type"}` |
| `POST` malformed JSON | 400 | `{"success":false,"error":"Invalid request body"}` |
| `POST` `{}` / invalid fields | 400 | `{"success":false,"error":"Missing or invalid fields: name, email, message, consent"}` |
| `POST` valid fields without `consent` | 400 | `{"success":false,"error":"Missing or invalid fields: consent"}` |
| `POST` > 20 KB body | 413 | `{"success":false,"error":"Request body too large"}` |

The endpoint's validation and size limits work. No page renders a form, so there is no user
path to it, and a "valid" submission was not sent (to avoid creating a real inquiry / because
no webhook delivery could be verified from the client). Plan P0-3 still applies: either add a
form and verify `CONTACT_WEBHOOK` delivery, or remove the unused endpoint and legacy handler.

---

## 4. URLs, redirects, and internal links

The rendered pages expose 18 unique internal link targets. All 18 resolve (no 4xx/5xx/network
failures); **9 are legacy paths that return 301**:

| Target | Status | Location |
| --- | ---: | --- |
| `/` `/enrichment` `/gallery` `/seasonal-camps` `/year-round-care` `/learning-in-action/` `/index.html` `/team/revital-edry.html` `/team/itamar-nadjar.html` | 200 | — |
| `/about.html` | 301 | `/` |
| `/blog.html` | 301 | `/` |
| `/contact.html` | 301 | `/#contact` |
| `/curriculum.html` | 301 | `/year-round-care` |
| `/environment.html` | 301 | `/gallery` |
| `/faq.html` | 301 | `/` |
| `/parent-reviews.html` | 301 | `/` |
| `/privacy.html` | 301 | `/` (no privacy policy exists) |
| `/program.html` | 301 | `/year-round-care` |

Additional live checks:

- `/privacy` also 301s to `/`; `/privacy/` is 404.
- `sitemap.xml` lists 11 URLs; all return 200 and each page's canonical matches the URL listed
  in the sitemap (new pages use clean URLs; legacy `winnetka.html`, blog and team pages use
  `.html`).
- Alternate URLs also return 200 with a canonical pointing at the sitemap form:
  `/winnetka` (canonical `/winnetka.html`), `/index.html`, `/year-round-care.html`,
  `/seasonal-camps.html`, `/enrichment.html`, `/gallery.html`, `/learning-in-action` (no
  trailing slash) → canonical `/learning-in-action/`, `/team/revital-edry` → canonical `.html`.
  This works for search engines but leaves duplicate URLs reachable; plan P0-4 recommends
  picking one form and 301-ing the alternates.
- Trailing-slash variants `/about/`, `/winnetka/`, `/year-round-care/` return the styled 404
  page (status 404, `noindex, follow`, canonical `/404.html`).
- The 404 page itself is correct: status 404, `noindex, follow`, title "Page Not Found (404)".

## 5. Facts and content consistency (rendered page text)

| Fact | New-design pages + LIA | Legacy pages (`winnetka`, blogs, team, 404) | Source of truth check |
| --- | --- | --- | --- |
| CDSS license | `195700750` (home hero chip, footer) | `197312451` (winnetka body + footer, 404 footer, blog footers) | `site-settings.js` says `195700750` with a "CHECK against the paper license" comment |
| Business hours | Year-round care renders `8:00 AM to 4:00 PM` / Friday `3:00 PM` from `site-settings.js`; other new pages do not show business hours | `winnetka` and `404` footers: "Monday - Friday 6:30 AM - 6:00 PM" | `winnetka` and `index` JSON-LD both say Mon–Thu 08:00–16:00, Fri 08:00–15:00 — conflicts with the legacy footer text |
| Privacy policy | No link anywhere in new-design or LIA footers | Footer link to `/privacy.html` → 301 `/`; contrast failure | No privacy page exists |
| Ages | 3 to 5 | "ages 3–5" (blogs/team), no conflicting age range found | Consistent with site-settings |
| Phone / email / social | `(818) 943-5983`, `tel:+18189435983`, `revitaldaycare@gmail.com`, Instagram `revital_daycare` | Phone/email consistent on legacy pages | Consistent |
| Camp dates | Winter Break Camp Dec 21, 2026–Jan 1, 2027, 8:30 AM–3:30 PM, ages 3–5 | — | `site-settings.js`; "Happening now" correct for Dec 30, 2026 |

No unreplaced `{{…}}` template placeholders were found in rendered text on any page.

Content rendered only by JavaScript on the new design: header/nav, footer, phone/email links,
camps cards and page photos (plus gallery filters/grid state). Lighthouse executes JS and
scores well, but no-JS crawlers or blocked scripts would see the placeholders (`href="#"` in
raw HTML) rather than navigation/contact/camp content. This is tracked in plan P1-7.

## 6. Mapping to the December 2026 improvement plan

| Finding in this audit | Plan item | Priority as planned |
| --- | --- | --- |
| License mismatch (`195700750` vs `197312451`) | P0-1 | P0 — confirm with owner and unify |
| Hours mismatch (legacy footer 6:30–6:00 vs JSON-LD/settings 8:00–4:00, Fri 3:00) | P0-1 ("same fix, hours") | P0 |
| `/privacy` → 301 `/`; privacy link contrast failure; no link on new pages | P0-2 + P1-5 | P0 |
| `/api/contact` works but no page has a form | P0-3 | P0 |
| Alternate URLs 200 / trailing-slash 404s / `.html` vs clean canonicals | P0-4 | P0 |
| Legacy pages: privacy link, stretched avatar, team portrait overflow, legacy mobile LCP, heading-order on 404 | P1-5 | P1 |
| 82 gallery thumbnails lack W/H (plus 14 JS-inserted page photos and 2 lightbox placeholders) | P1-6 | P1 |
| Camps/gallery/enrichment thin static HTML; JS-injected camps cause CLS 0.221, enrichment LCP 5.5 s, seasonal-camps LCP not discoverable, JS-only header/footer | P1-7 (performance impact adds urgency) | P1 |
| Decorative art weight: `meadow.webp` 696 KB on every new-design page; art set 1.2–1.7 MB/page; LIA 990 KiB image savings; team portraits 238–286 KB; gallery thumbs oversized | P2-10 | P2 — recommend promoting to P1 for the home/enrichment/LIA LCP & TBT items |
| Lighthouse/Playwright regressions could return | P2-11 | P2 — automate these checks in CI |
| Service worker v6: 34 precache entries, offline `/gallery` and fallback both work | P2-12 | Passes; only the hand-bumped cache name remains |
| Cloudflare inline bot-management script blocked by CSP on every page (console error, BP 92/88) | New — related to P2-14 (CSP) | Fix at Cloudflare or add CSP nonce; not site JS |
| LIA meta description 176 chars; LIA has no privacy/license/hours in footer | P1-5 / P1-7 (LIA sync from `C:\website`) | P1/P2 |
| Render-blocking Google Fonts + `style.css` (0.7–1.0 s mobile) | New performance item (P1/P2) | Self-host/preload fonts; keep CSP/AGENTS no-inline-CSS rule |
| Home LCP is a JS-generated SVG `<image>` and home main-thread work is 4.1 s mobile | New performance item | Keep static hero `<img>` as LCP, add `fetchpriority="high"`, trim decorative animation/paint cost on mobile |

## 7. Recommended next steps (in order)

1. **Accuracy/legal (P0-1, P0-2, P0-3, P0-4):** confirm license and hours with the owner and
   unify all pages/JSON-LD; publish a real privacy page and link it from the shared footer
   (and fix the footer link contrast/underline on legacy pages); decide the contact path
   (build and test the form + webhook, or remove `/api/contact` and its legacy handler); pick
   canonical URL forms and 301 alternates in one hop.
2. **Make primary content static (P1-5, P1-7):** render camp cards (and the next-camp banner)
   in `seasonal-camps.html` and keep `site.js` for progressive filtering, add width/height to
   camp images → eliminates the 0.221 CLS and the hidden LCP on Seasonal Camps and Enrichment.
   Add static header/nav/footer/contact markup (or `<noscript>` equivalents) for crawlers and
   no-JS visitors.
3. **Cut image payload (P2-10 → P1 for the worst offenders):**
   - Re-encode/resize `assets/art/meadow.webp` (696 KB → target well under 100 KB; consider
     omitting or serving a smaller crop on mobile). It is the single largest request on every
     new-design page.
   - Right-size/compress the decorative art set (`seasons-tree`, `birds-three`, `palette`,
     `bouquet-*`, `camera`, `bird-blue`: 127–172 KB each) and add `srcset`/`sizes` or lazy
     loading below the fold.
   - Convert/compress the Learning in Action JPEGs to WebP/AVIF (or add responsive sizes) and
     have `initPhotos` emit `width`/`height` and `fetchpriority="high"` for the first
     above-the-fold photo; preload the LCP image where appropriate.
   - Compress/serve responsive team portraits (`team-revital.webp` 286 KB, `team-itamar.webp`
     238 KB) and fix the blog avatar aspect ratio (`400×533` image in 80×80), `max-width: 100%`
     for `.about-portrait` on team pages.
   - Add `width="500" height="500"` (or the real dimensions) to the 82 gallery thumbnails.
4. **Home LCP and main-thread cost:** keep the static `<img src="assets/img/logo.png" ...>`
   as the LCP element instead of replacing it with a JS-built SVG `<image>` (or render the
   static image under the SVG overlay), add `fetchpriority="high"` to the hero logo, and test a
   reduced-effects variant of the animated hero/washes on mobile (main-thread 4.1 s, style &
   layout 1.3 s). Self-host or preload the three Google fonts to remove the 0.7–1.0 s
   render-blocking requests.
5. **Learning in Action mobile TBT:** lazy-render or batch the 88 gallery items (e.g. render
   first screenful, then hydrate rest) or apply `content-visibility: auto` to off-screen
   gallery cells so style/layout work drops below 200 ms; keep the current working
   filter/lightbox behaviour intact and sync changes from `C:\website`.
6. **Cloudflare CSP console error:** turn off the inline bot-management script injection in
   Cloudflare (or enable a nonce-based CSP integration) so `errors-in-console` and
   `inspector-issues` stop failing and Best Practices can reach 100. Do not add
   `'unsafe-inline'` to `script-src`.
7. **Accessibility polish:** underline or recolor legacy footer links; fix 404 heading order;
   add `aria-hidden="true"` to `alt=""` decorative images for cleanliness; trim LIA's meta
   description to ≤ ~155 characters.
8. **Automate (P2-11):** add the Playwright/axe and Lighthouse scripts (or equivalent
   dependency-free checks) to CI so these findings stay fixed: internal-link/redirect check,
   image `alt`/dimension count, axe scan of key pages, Lighthouse budgets for the home page
   (performance ≥ 90 mobile, CLS < 0.1, a11y = 100).

---

## 8. What is working well

- 24/24 Playwright page loads (including a real 404) and 22/22 Lighthouse runs completed with
  no site JavaScript errors, no failed requests, and no 4xx/5xx subresources.
- 0 broken images; 0 images missing `alt`; single H1 per page; titles 38–64 chars; valid
  canonicals on every page; Lighthouse SEO 100 on all 11 pages.
- Mobile menu, gallery filters, lightbox (open/next/Escape), camps rendering, phone/email/
  Instagram links, and Learning in Action nav/filter/lightbox all pass on desktop and mobile.
- Service worker v6 precaches 34 entries and serves both a cached page and the homepage
  fallback offline.
- `/api/contact` rejects wrong methods, wrong content types, invalid JSON, missing/invalid
  fields, missing consent, and oversized bodies with correct JSON errors and `no-store`.
- Learning in Action achieves Lighthouse accessibility 100 (axe 0 violations) on both
  viewports, and the 404 page correctly returns 404 with `noindex, follow`.
- Desktop Lighthouse performance averages 97.5 with all LCP values ≤ 1.6 s.
