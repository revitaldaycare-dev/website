# Publishing Changes to revitaldaycare.com

**Last updated:** 2026-12-30
**Audience:** whoever maintains the site (including non-developers using GitHub Desktop).
This guide replaces the December 17, 2026 flash-drive walkthrough. That older walkthrough
described replacing the whole repo with a folder from a flash drive and waiting for Cloudflare
Pages to rebuild. **Do not follow it now** — the site has moved on (see "What changed" below).

## What changed since the flash-drive guide

- The site is **already live** on `https://revitaldaycare.com`. The five new pages, photos,
  Learning in Action, legacy pages, redirects, security headers and `_redirects` are all deployed.
- Hosting is a **Cloudflare Worker with static assets** (not a Cloudflare Pages project).
  The Worker code is `src/index.js` and its config is `wrangler.jsonc`. `_redirects` still works
  and must stay in the repo root.
- Deploys happen automatically from **GitHub Actions** (`.github/workflows/deploy-and-check.yml`)
  every time a commit is pushed to `main`. The workflow runs `wrangler deploy`, waits 30 seconds,
  then runs live checks against the site.
- The repo now also contains a service worker (`sw.js`), redirect rules, scripts, docs and the
  Learning in Action site under `learning-in-action/`.
- **Never delete the repo contents and copy a folder over them.** The flash-drive `website`
  folder is an old snapshot and does not contain the Worker, workflows, docs, or later fixes.
  Doing the "delete everything except `.git`" step would break the live site.

The GitHub repo `revitaldaycare-dev/website` is the source of truth. The flash drive is only a
backup/archive at this point.

## Normal update: edit, commit, push

If you use **GitHub Desktop**:

1. Open GitHub Desktop and select the `website` repo (under `revitaldaycare-dev`).
2. Click **Fetch origin**, then **Pull origin** if it offers to, so you start from the latest
   `main`.
3. Make your changes in the local repo folder. Do not delete files you did not mean to change.
   - Site-wide facts (phone, email, address, license number, hours, camp dates/prices) live in
     `assets/js/site-settings.js` — change them there, not by hand on every page.
   - Do not edit files inside `learning-in-action/` directly. That folder is generated from the
     standalone `C:\website` repo and synced with `node scripts/sync-website.mjs <website-repo>`.
   - Do not edit `docs/` for site content; docs are internal and are not published.
4. Back in GitHub Desktop, review the list of changed files on the left. If you see hundreds of
   deleted or unexpected files, stop and undo — that usually means files were moved or copied
   into the wrong folder.
5. Type a short summary in the **Summary** box (e.g. "Update fall camp dates"), click
   **Commit to main**, then **Push origin**.
6. Continue to "Confirm the deploy" below.

If you use the **command line**:

```bash
git clone https://github.com/revitaldaycare-dev/website.git   # only the first time
cd website
git pull
# make your edits
git add -A
git commit -m "Update fall camp dates"
git push
```

If someone asks you to restore a backup from the flash drive, do **not** wipe the repo. Instead,
copy over only the specific files that changed and review the diff in GitHub Desktop first.

## Confirm the deploy

1. Open the repo on GitHub → **Actions** tab → **Deploy and Check**.
2. A run starts within a few seconds of the push. Wait for it to finish (usually 1–2 minutes).
3. It has two jobs and both must be green:
   - **Build & deploy** — runs `wrangler deploy`.
   - **check** — curls the live site to confirm main pages, redirects, old asset URLs, 404s and
     the service worker behave correctly.
4. If the check job fails, click it to see which URL failed. The deploy step may still have
   succeeded; the failure tells you what to fix.
5. Open `https://revitaldaycare.com` in a browser and do a hard refresh (Ctrl+F5, or
   Cmd+Shift+R on a Mac), then click through Home, Year-Round Care, Seasonal Camps, Enrichment,
   Gallery and Learning in Action. Check the "Schedule a Tour" button on a phone as well.

You can also see deployments in the Cloudflare dashboard under **Workers & Pages** →
**revitaldaycare** → **Deployments** (account `c4ab2ffbbb5184a6c3c801526b99ba58`).

## If something looks wrong

- **Actions build failed (red X) before deploy** — open the failed step's log. Usually a syntax
  error or a bad file edit. Fix the file, commit and push again.
- **Site looks broken or unstyled** — check that the latest Actions run succeeded and that
  `assets/css/style.css`, `assets/js/site.js` and `assets/js/site-settings.js` were not renamed or
  deleted. Hard-refresh; if you still see an old version, the service worker may need a refresh
  (reload twice) or the cache version (`CACHE_NAME` in `sw.js`) needs bumping when precached
  files changed.
- **Need to undo a bad change:**
  - **Fastest, no git:** Cloudflare dashboard → **Workers & Pages** → **revitaldaycare** →
    **Deployments** → find the last good deployment → **Rollback**. This reverts the live site
    immediately; GitHub still has the bad commit, so follow up with a revert push.
  - **Via GitHub Desktop:** open the **History** tab, right-click the bad commit, choose
    **Revert changes in commit**, then **Commit to main** and **Push origin**. A new commit is
    created that undoes it, and Actions redeploys.
  - **Via command line:** `git revert <commit-sha>` then `git push`.
- **Never** fix a problem by changing Cloudflare account, login, DNS or domain settings as part
  of a content update. Only site files (and occasionally `wrangler.jsonc` / `src/index.js` with a
  developer's help) change for normal updates.

## Before you publish (safety checks)

- Double-check you are in the `revitaldaycare-dev/website` repo on the `main` branch.
- Confirm no secrets, passwords or private documents were added (anything ending in `.env`,
  keys, PDFs of IDs, etc.).
- For anything beyond small copy/photo updates, ask for a review before pushing.
- Keep `_redirects` in the repo root, and do not change `www` → apex redirect behavior, security
  headers, or cache rules without a developer.

## Related docs

- `AGENTS.md` — architecture, deploy, caching, CSP and redirect constraints.
- `README.md` — repo folder map.
- `docs/plans/website-improvement-plan-2026-12.md` — known issues and next improvements
  (license-number check, privacy page, contact form decision, etc.).
