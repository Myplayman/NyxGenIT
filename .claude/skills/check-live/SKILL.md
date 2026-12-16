---
name: check-live
description: After committing and pushing NyxGenIT to the live site (main on the nyxgenit remote, deployed by Vercel to nyxgenit.com), confirm the change is actually live. Use right after every push to main, and whenever the user asks to check the live site, the deploy, or whether a change went live.
---

# Check the live site after a push

The live site is https://nyxgenit.com, deployed by Vercel from `main` on the `nyxgenit` remote.
There is no Vercel CLI here, and `gh` is signed in to a different account, so deploy status can't be read.
The live site itself is the check.

## 1. Before pushing: new pages need server routes

The server only serves paths listed in `artifacts/api-server/src/lib/seoContent.ts`. Any other path returns
**404 "Page not found"** on the live site, even though it works in the dev preview.
If the commit adds a page (a new slug in `src/lib/work.ts`, `caseStudies.ts`, `catalog.ts`, `locations.ts` or `Markets.tsx`),
regenerate that file and add the URL to `artifacts/nyxgenit-website/public/sitemap.xml` before pushing:

```bash
pnpm --filter @workspace/nyxgenit-website run build
```
Start the preview from **PowerShell** (Git Bash turns `BASE_PATH=/` into a Windows path), in the background:
```powershell
$env:PORT='4173'; $env:BASE_PATH='/'; Set-Location artifacts/nyxgenit-website; npx vite preview --port 4173 --strictPort
```
Then run `python scripts/generate-seo-content.py`, which takes several minutes. When it finishes, stop the preview by its task id.
If the check below finds a new page returning 404, this step was skipped: do it now, commit, and push again.

A new or changed case study also needs its PDF, or "Download PDF" fails for visitors:
run `python scripts/build-case-study-pdfs.py`, and commit `artifacts/api-server/private/case-studies/` and `caseStudyFiles.json`.
Live, the study page then shows "PDF · N pages · size" next to the download button.

## 2. Wait for the deploy, then check each changed page

List the pages the commit changes (for example `/case-studies/<slug>` and the pages that list it), plus `/`.
For each page, pick a short piece of text that only the new version contains. Then poll for up to 10 minutes:

```bash
check() { # check PATH TEXT
  for i in $(seq 1 40); do
    body=$(curl -s "https://nyxgenit.com$1?nocache=$RANDOM"); code=$(curl -s -o /dev/null -w '%{http_code}' "https://nyxgenit.com$1")
    if [ "$code" = 200 ] && ! grep -q "Page not found" <<<"$body" && grep -qF "$2" <<<"$body"; then echo "LIVE $1"; return 0; fi
    sleep 15
  done; echo "NOT LIVE $1 (status $code)"; return 1
}
check /case-studies/some-slug "Some new heading"
```

The server puts each page's title, description and headings into the HTML. Text that only appears after
JavaScript runs (charts, images, list order) can't be seen by `curl`, so look for it in step 3.

## 3. Look at it in the built-in browser

Open each changed page on https://nyxgenit.com in the built-in browser (`mcp__Claude_Browser__navigate`):
- `find` the new content, and check list order where it matters.
- `read_console_messages` with `onlyErrors: true`: there should be none.
- Take one screenshot of the main change as proof.

## 4. Use it like a visitor, and fix what doesn't work

Seeing the page is not enough: go where a visitor would go to find the change, and use it.
- Start from the page a visitor lands on (`/`, or the list or industry page that should show the change), not the change's own URL.
- Click through to the change: cards, links, filters, buttons. Each click should land on a working page, not a 404 or blank screen.
- Check what the user asked for is really there: the right order (first means first), the images showing, the text right.
- Check one phone-width view with `resize_window` preset `mobile`, then set it back to `desktop`.

If anything is wrong or missing, **don't report it as done**. Find the cause, fix it, commit, push, and run steps 2 to 4 again.
Repeat until everything works. Stop after three rounds that still fail, or if the fix needs something only the user can do
(the Vercel dashboard, a login, a decision). Then say exactly what still fails and why.

## 5. Report

For each page, say whether it's live (status, text found, no console errors). Include the screenshot.
If a page is still not live after 10 minutes, say so plainly, with its status code.
Don't call the deploy done while any page is failing. Likely causes: a failed Vercel build (the user can see it in the Vercel dashboard) or the missing routes from step 1.
