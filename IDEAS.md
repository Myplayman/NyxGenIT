# Ideas and planned work

Agreed next steps for nyxgenit.com, in rough order. Tick them off as they land.

## 1. Move hosting from Railway to Vercel
- [x] Code: `vercel.json` + `scripts/vercel-build.mjs` build the site as static files and the server (contact form, SEO audit, per-page titles for Google) as one Vercel function. Test locally: `node scripts/vercel-build.mjs`, then `node scripts/vercel-serve.mjs` (http://127.0.0.1:5066).
- [ ] Owner: create the Vercel project from the GitHub repo Vercel should deploy (currently pushing to Myplayman/NyxGenIT).
- [ ] Owner: copy the settings into Vercel: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_TO`, `CMS_URL` = `https://keystone-production-20b3.up.railway.app`, `PAGESPEED_KEY` (if set). Without Railway access, make fresh email credentials and skip `ENQUIRY_KEY` (the CMS on Railway can't be updated, so enquiries are emailed but not saved there).
- [ ] Owner: in Vercel, Firewall, add two Rate Limit rules (the server's own limits only count per Vercel instance):
  - Request path equals `/api/contact`, method POST: 5 requests per 10 minutes per IP, then deny (429).
  - Request path equals `/api/seo-audit`, method POST: 10 requests per minute per IP, then deny (429).
- [ ] Owner: point the nyxgenit.com DNS records at Vercel.
- [ ] Owner: delete the old Railway services afterwards. Changing DNS does not stop Railway billing.
- The blog is read through the site's own server (`/api/blog`), so it works on any domain, including the `.vercel.app` test address, without changing the CMS.

## 2. Move the database to Neon
- [ ] Create a Neon database from Vercel (Storage, Create Database, Neon). Use the direct (unpooled) connection string.
- [ ] Copy the existing data from Railway's Postgres: `pg_dump "RAILWAY_DATABASE_URL" --no-owner --no-acl | psql "NEON_DIRECT_URL"`. Without Railway access, start fresh: only the starter blog posts come back, and a new admin login is needed.
- [ ] Point the CMS's `DATABASE_URL` at Neon and check the blog posts show in the admin.

## 3. Keep or drop the CMS (Keystone)
- [ ] Decide: does anyone write blog posts in the admin panel?
  - Yes: keep it, on an always-on host (Railway app-only, Render or Fly.io), with the Neon database.
  - No: put the posts in the website code, remove the CMS, and store enquiries somewhere else.
- The CMS also holds the Enquiries list (every contact form submission, saved even when email fails). It needs `ENQUIRY_KEY` set to the same value on the website and the CMS.

## 4. Real newsletter
- [ ] Connect the blog's subscribe box to a mailing tool (Brevo free tier is the default pick) so subscribers land in a real list.
- [ ] Decide how often to send. Simplest: email each new blog post to subscribers.
- Today the box only emails the address to the team inbox (labelled "Blog newsletter") and saves it in the CMS; nothing is sent to subscribers.
- Known issue to fix at the same time: on iPhones the subscribe box's "open your mail app" fallback can silently do nothing (the contact form already had this fixed).

## Other
- [ ] Remove unused Claude Code plugins (hyperframes and ponytail locally; remotion and design in claude.ai settings) once chosen.

- [ ] Set `CASE_STUDY_SECRET` (32+ random chars) on Vercel before deploying case studies, or unlocks return 503. See docs/case-studies.md.
