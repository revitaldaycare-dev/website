# Website docs

Internal documentation for the Revital Daycare website repo. Nothing in `docs/` is served by Cloudflare (`docs/` and `*.md` are excluded by `.assetsignore`).

## Current

- [website-improvement-plan-2026-12.md](plans/website-improvement-plan-2026-12.md) — prioritized improvement plan as of December 30, 2026 (start here).
- [PLAYWRIGHT-LIGHTHOUSE-AUDIT-2026-12-30.md](audits/PLAYWRIGHT-LIGHTHOUSE-AUDIT-2026-12-30.md) — live Playwright + Lighthouse audit (mobile/desktop scores, Core Web Vitals, axe, interactions, links, service worker, contact API).
- [AGENTS.md](../AGENTS.md) — contributor/agent rules, architecture, deploy and verification.
- [README.md](../README.md) — repo overview and folder map.

## Plans (historical, August 2026)

- [ACTION-PLAN.md](plans/ACTION-PLAN.md)
- [IMPLEMENTATION-PLAN.md](plans/IMPLEMENTATION-PLAN.md)
- [IMPROVEMENT-PLAN.md](plans/IMPROVEMENT-PLAN.md)
- [SXO-IMPROVEMENT-PLAN.md](plans/SXO-IMPROVEMENT-PLAN.md)
- [SEO-STRATEGY.md](plans/SEO-STRATEGY.md)

## Audits (historical, August 2026)

- [CITATION-AUDIT.md](audits/CITATION-AUDIT.md)
- [GEO-ANALYSIS.md](audits/GEO-ANALYSIS.md)
- [LOCAL-SEO-ANALYSIS.md](audits/LOCAL-SEO-ANALYSIS.md)
- [PERFORMANCE-AUDIT.md](audits/PERFORMANCE-AUDIT.md)
- [PERFORMANCE-AUDIT-SUMMARY.md](audits/PERFORMANCE-AUDIT-SUMMARY.md)
- [SEO-AUDIT.md](audits/SEO-AUDIT.md)
- [SEO-AUDIT-2026-08-30.md](audits/SEO-AUDIT-2026-08-30.md)
- [SEO-AUDIT-BASELINE.md](audits/SEO-AUDIT-BASELINE.md)
- [SEO-AUDIT-COMPARISON.md](audits/SEO-AUDIT-COMPARISON.md)
- [SEO-AUDIT-REVITALDAYCARE-DEV.md](audits/SEO-AUDIT-REVITALDAYCARE-DEV.md)
- [SEO-FIX-SUMMARY.md](audits/SEO-FIX-SUMMARY.md)

## Content & marketing

- [CONTENT-CALENDAR.md](content/CONTENT-CALENDAR.md)
- [GBP-READY-CONTENT.md](content/GBP-READY-CONTENT.md)
- [GBP-SETUP-CHECKLIST.md](content/GBP-SETUP-CHECKLIST.md)

## Setup

- [PUSHING-THE-WEBSITE.md](setup/PUSHING-THE-WEBSITE.md) — how to publish updates (GitHub Desktop/CLI), verify the Actions deploy, and roll back. Replaces the December 17 flash-drive walkthrough.
- [SETUP-CLOUDFLARE-EMAIL.md](setup/SETUP-CLOUDFLARE-EMAIL.md) — historical Pages Functions notes; the live contact endpoint is the Worker `/api/contact` in `src/index.js`.

> Older docs describe the pre-December 2026 site (legacy redirect pages, `schemas.js`, `styles.css`/`script.js` at the repo root, Lighthouse scores from that version). Treat current code, [AGENTS.md](../AGENTS.md) and the December 2026 plan as authoritative.
