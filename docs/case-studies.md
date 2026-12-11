# Case studies

Gated, anonymized Google Ads case studies at `/case-studies`. The public preview is in the website bundle; the full report and PDF come only from the server after the visitor submits the lead form.

## Where things live

| What | File | Public? |
|---|---|---|
| Preview data (name, summary, 3 figures, contents, cover) | `artifacts/nyxgenit-website/src/lib/caseStudies.ts` | Yes |
| Full report data | `artifacts/api-server/src/lib/caseStudyReports.ts` | No, server only |
| Redesigned PDFs | `artifacts/api-server/private/case-studies/` | No, served through the gate |
| PDF size and page count | `artifacts/nyxgenit-website/src/lib/caseStudyFiles.json` | Yes (generated) |
| Original client reports | `case-studies-source/` | Gitignored, never commit |
| Client words to block | `case-studies-source/forbidden.txt` | Gitignored |

## How the gate works

1. `POST /api/case-studies/unlock` checks the form (honeypot, form open at least 2.5 s, 5 tries per IP per 10 minutes), emails the lead and saves it to the CMS as an enquiry ("Case study: …"). If both fail, nothing unlocks.
2. It sets `nyx_cs`: an HttpOnly cookie, HMAC-signed with `CASE_STUDY_SECRET`, valid 24 hours, scoped to `/api/case-studies`, listing the unlocked slugs.
3. `GET /api/case-studies/:slug/report` and `/pdf` check the cookie. Responses are `no-store` and `noindex`.

## Environment

- `CASE_STUDY_SECRET`: optional. Without it the gate derives its key from the contact form's `SMTP_PASS` / `ENQUIRY_KEY`; with neither, unlocks return 503.
- `CASE_STUDY_PDF_DIR`: optional; set by `scripts/vercel-build.mjs`.
- Lead delivery uses the contact form's settings (`SMTP_*`, `CMS_URL`, `ENQUIRY_KEY`).

## Adding a case study

1. Put the original in `case-studies-source/` and add its client names, brand keywords, places and domains to `forbidden.txt`.
For Google Ads reports, cover crops: crop the "kpis" (scorecard rows) and "trends" (three "over time" charts) strips from the original dashboard to `public/case-studies/<slug>-kpis.png` / `-trends.png`, excluding the header, tables and prose, and check the clip text against `forbidden.txt` first. Add them as `cover.shots`.
2. Add the preview to `CASE_STUDY_CARDS` (set `review` only after the checklist below) and the full report to `REPORTS`, using the same slug.
3. Run `python scripts/build-case-study-pdfs.py`. It fails if any forbidden word reaches a PDF.
4. Add the URL to `public/sitemap.xml`, rebuild, and run `scripts/generate-seo-content.py` (see its header).
5. Run the api-server tests: `node --experimental-strip-types --test test/security.test.ts`.

## Confidentiality checklist (per study)

- [ ] No client, brand, staff, domain, place or account ID in the preview, report or PDF text.
- [ ] No identifying campaign or keyword names (brand keywords become "brand-name searches").
- [ ] Market named only at country level.
- [ ] PDF metadata shows Nyxgen IT only (the build script sets it; check with any PDF viewer).
- [ ] Every figure matches the source dashboard; where the source contradicts itself, the dashboard is used and a note says so.
- [ ] No claims that a change caused a result.
- [ ] The delivery partner's written permission is on file.

## QA results (10 Dec 2026)

- Server tests: 12 pass, including forged, expired and missing passes, honeypot, fast submission, bad email, per-report access and the lead reaching the CMS.
- Typecheck: website and api-server clean. Website build passes.
- Public bundle and generated SEO content: no full-report text, no client words, no PDFs.
- All 7 PDFs: 8 pages, selectable text, embedded fonts, cleaned metadata, checked against 28 blocked words.
- Not yet checked: the full unlock-and-download journey in a browser against a running API, Safari/Firefox, and mobile layouts.
