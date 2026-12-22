import test from "node:test";
import assert from "node:assert/strict";
import { decode, isPrivateIp, prettyUrl, rateLimiter, safeLookup } from "../src/lib/seoAudit.ts";
import { escapeHtml } from "../src/lib/escapeHtml.ts";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

/** Bundles a source file (its imports have no extensions, which Node can't load directly) and loads it. */
async function load(entry: string) {
  const { build } = await import("esbuild");
  const outfile = join(tmpdir(), `nyx-test-${basename(entry)}.cjs`);
  await build({ entryPoints: [fileURLToPath(new URL(entry, import.meta.url))], bundle: true, platform: "node", format: "cjs", outfile, logLevel: "silent" });
  return createRequire(import.meta.url)(outfile);
}

const host = (url: string) => new URL(url).hostname.replace(/^\[|\]$/g, "");

test("private addresses are refused, in every spelling", () => {
  for (const url of [
    "http://127.0.0.1/",
    "http://10.0.0.1/",
    "http://169.254.169.254/",
    "http://[::1]/",
    "http://[::ffff:127.0.0.1]/", // Node rewrites this to ::ffff:7f00:1
    "http://[::ffff:169.254.169.254]/",
    "http://[fd00::1]/",
  ]) assert.equal(isPrivateIp(host(url)), true, url);
  for (const url of ["http://8.8.8.8/", "http://[2606:4700::1111]/"]) assert.equal(isPrivateIp(host(url)), false, url);
});

test("the socket lookup refuses names that resolve to private addresses", async () => {
  const err = await new Promise<Error | null>((done) => safeLookup("localhost", {}, (e) => done(e)));
  assert.match(String(err?.message), /Private address/);
});

test("rate limiter allows max calls per key, then refuses", () => {
  const allowed = rateLimiter(2, 60_000);
  assert.deepEqual([allowed("a"), allowed("a"), allowed("a"), allowed("b")], [true, true, false, true]);
});

test("contact email values are escaped", () => {
  assert.equal(escapeHtml(`<a href="x">&</a>`), "&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;");
});

test("page meta: unknown paths are 404 and the requested path can't inject HTML", async () => {
  const { injectRouteMeta, routeStatus } = await load("../src/lib/seoMeta.ts");

  assert.equal(routeStatus("/"), 200);
  assert.equal(routeStatus("/no-such-page"), 404);
  assert.equal(routeStatus("/markets/canada"), 200);
  const template = `<title>x</title><meta name="description" content="x"><link rel="canonical" href="x"><div id="root"></div>`;
  for (const path of [`/blog/"><img src=x onerror=alert(1)>`, `/"><img src=x onerror=alert(1)>`]) {
    const html = injectRouteMeta(template, path);
    assert.doesNotMatch(html, /<img src=x/, path);
  }
  // A blog post's own title and excerpt, escaped, so shared links preview the article.
  const post = injectRouteMeta(template, "/blog/x", { title: `Ads & "ROI"`, description: "<b>Why</b>" });
  assert.match(post, /<title>Ads &amp; &quot;ROI&quot; \| Nyxgen IT<\/title>/);
  assert.match(post, /content="&lt;b&gt;Why&lt;\/b&gt;"/);
  // "$$", "$&" and "$'" are replace() codes: they must reach the page as written.
  const dollars = injectRouteMeta(template, "/blog/x", { title: "Save $$ on ads | $& more", description: "Range: $' end" });
  assert.match(dollars, /<title>Save \$\$ on ads \| \$&amp; more \| Nyxgen IT<\/title>/);
  assert.match(dollars, /content="Range: \$' end"/);
});

test("crawlers get FAQ answers, page schema and whole articles without JavaScript", async () => {
  const { injectRouteMeta } = await load("../src/lib/seoMeta.ts");
  const { postPage, postList } = await load("../src/lib/blogHtml.ts");
  const template = `<head><title>x</title></head><div id="root"></div>`;
  const types = (html: string) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1])["@type"]);

  const service = injectRouteMeta(template, "/digital-marketing");
  assert.match(service, /<p>Paid channels usually show clear signal/);
  assert.deepEqual(types(service).sort(), ["BreadcrumbList", "FAQPage", "Service"]);

  const text = (t: string) => ({ children: [{ text: t }] });
  const post = {
    slug: "a", title: "A & B", titleAccent: null, excerpt: "Short", publishedOn: "2026-06-05T00:00:00Z",
    content: { document: [
      { type: "heading", level: 1, ...text("Part") },
      { type: "paragraph", children: [{ text: "<script>x</script> " }, { type: "link", href: "javascript:alert(1)", ...text("bad") }, { type: "link", href: "/contact", ...text("good") }] },
      { type: "unordered-list", children: [{ type: "list-item", children: [{ type: "list-item-content", ...text("One") }] }] },
    ] },
  };
  const article = injectRouteMeta(template, "/blog/a", postPage(post));
  assert.ok(article.includes(`<h1>A &amp; B</h1><p>Short</p><h2>Part</h2><p>&lt;script&gt;x&lt;/script&gt; bad<a href="/contact">good</a></p><ul><li>One</li></ul>`), article);
  assert.deepEqual(types(article), ["BlogPosting"]);
  assert.ok(injectRouteMeta(template, "/blog", { html: postList([post]) }).includes(`<a href="/blog/a">A &amp; B</a>`));
});

test("blog check: requests together share one CMS call, and an outage is remembered", async () => {
  process.env.CMS_URL = "http://cms.test";
  let calls = 0;
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    calls++;
    throw new Error("CMS down");
  }) as typeof fetch;
  try {
    const { publishedPost } = await import("../src/lib/blogPosts.ts");
    assert.deepEqual(await Promise.all([publishedPost("a"), publishedPost("b")]), [undefined, undefined]);
    assert.equal(await publishedPost("c"), undefined);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("every page, in the sitemap and in the site's own lists, is a known route and is in the sitemap", async () => {
  // Fails when a page is added without re-running scripts/generate-seo-content.py (the server
  // would answer 404 and Google drops the page) or without adding it to the sitemap.
  const { readFile } = await import("node:fs/promises");
  const { routeStatus } = await load("../src/lib/seoMeta.ts");
  const read = (p: string) => readFile(new URL(`../../nyxgenit-website/${p}`, import.meta.url), "utf8");
  const xml = await read("public/sitemap.xml");
  const sitemap = [...xml.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  assert.ok(sitemap.length > 100, "sitemap looks empty");

  // The same lists scripts/generate-seo-content.py reads.
  const catalog = await read("src/lib/catalog.ts");
  const split = catalog.indexOf("export const INDUSTRIES");
  const slugs = (src: string, re: RegExp) => [...src.matchAll(re)].map((m) => m[1]);
  const markets = await read("src/components/home/Markets.tsx");
  const fromCode = [
    ...slugs(catalog.slice(0, split), /s\("([a-z0-9-]+)"/g).map((x) => `/services/${x}`),
    ...slugs(catalog.slice(split), /s\("([a-z0-9-]+)"/g).map((x) => `/industries/${x}`),
    ...slugs(await read("src/lib/work.ts"), /slug: "([a-z0-9-]+)"/g).map((x) => `/case-studies/${x}`),
    ...[...slugs(markets, /slug: "([a-z0-9-]+)"/g), ...slugs(markets, /^\s*\["([a-z0-9-]+)", "[A-Z]/gm)].map((x) => `/markets/${x}`),
  ];
  assert.ok(fromCode.length > 50, "could not read the page lists");

  assert.deepEqual([...sitemap, ...fromCode].filter((p) => routeStatus(p) !== 200), []);
  assert.deepEqual(fromCode.filter((p) => !sitemap.includes(p)), [], "pages missing from the sitemap");
});

test("page titles in the site match what the server sends to search engines", async () => {
  // Fails when a SeoHead title is edited without re-running scripts/generate-seo-content.py.
  const { readFile, readdir } = await import("node:fs/promises");
  const { ROUTE_CONTENT } = await load("../src/lib/seoContent.ts");
  const dir = new URL("../../nyxgenit-website/src/pages/", import.meta.url);
  const files = (await readdir(dir, { recursive: true })).filter((f) => f.endsWith(".tsx"));
  const full = (t: string) => (/nyxgen\s*it/i.test(t) ? t : `${t} | Nyxgen IT`); // formatPageTitle in the site's lib/seo.ts
  let checked = 0;
  for (const f of files) {
    const src = await readFile(new URL(f.replaceAll("\\", "/"), dir), "utf8");
    for (const [block] of src.matchAll(/<SeoHead[\s\S]*?\/>/g)) {
      const title = /\btitle="([^"]+)"/.exec(block)?.[1];
      const path = /\bpath="([^"]+)"/.exec(block)?.[1];
      if (!title || !path || path === "/404") continue;
      checked++;
      assert.equal(ROUTE_CONTENT[path]?.title, full(title), `${f}: server title for ${path} is stale`);
    }
  }
  assert.ok(checked > 10, "could not read the page titles");
});

test("contact form: bad input is 400; a failed email is still saved in the CMS; 503 only when both fail", async () => {
  process.env.NODE_ENV = "production"; // plain logger, no pretty-print worker
  process.env.LOG_LEVEL = "silent";
  for (const k of ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "SMTP_FROM", "SMTP_TO", "CMS_URL", "VITE_CMS_URL", "ENQUIRY_KEY"]) delete process.env[k];
  // Stand-in CMS that records what it is sent.
  const stored: { key?: string; body: Record<string, unknown> }[] = [];
  const cms = express().use(express.json()).post("/api/enquiries", (req, res) => {
    stored.push({ key: req.get("x-enquiry-key"), body: req.body });
    res.status(201).json({ ok: true });
  }).listen(0);
  const contact = (await load("../src/routes/contact.ts")).default;
  const app = express().use(express.json()).use(contact);
  const server = app.listen(0);
  const url = `http://127.0.0.1:${(server.address() as { port: number }).port}/contact`;
  const post = (body: unknown) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const good = { name: "Test Person", email: "test@example.com", service: "SEO", message: "Hello, this is a test message." };
  try {
    assert.equal((await post({ name: "A" })).status, 400);
    const res = await post(good); // no email settings, no CMS: nowhere to put it
    assert.equal(res.status, 503);
    assert.equal(((await res.json()) as { error: string }).error, "submission_failed");

    process.env.CMS_URL = `http://127.0.0.1:${(cms.address() as { port: number }).port}`;
    process.env.ENQUIRY_KEY = "test-key";
    assert.equal((await post(good)).status, 200); // email still fails, but the CMS has it
    assert.equal(stored.length, 1);
    assert.equal(stored[0].key, "test-key");
    assert.equal(stored[0].body.email, "test@example.com");
    assert.equal(stored[0].body.emailed, false);
  } finally {
    server.close();
    cms.close();
  }
});

test("audit: HTML codes in titles count as one character, and accented URLs are not flagged", () => {
  assert.equal(decode("Bob&#x27;s &amp; Co&#39;s"), "Bob's & Co's");
  assert.equal(decode("&amp;lt;"), "&lt;");
  assert.equal(prettyUrl("https://example.com/caf%C3%A9"), true);
  assert.equal(prettyUrl("https://example.com/About_Us"), false);
  assert.equal(prettyUrl("https://example.com/page?id=1"), false);
});

test("blog: posts are read through the server, drafts stay hidden, a CMS outage is 502", async () => {
  const posts: Record<string, { slug: string; status: string }> = { live: { slug: "live", status: "published" }, wip: { slug: "wip", status: "draft" } };
  const cms = express().use(express.json()).post("/api/graphql", (req, res) => {
    const slug = req.body.variables?.slug as string | undefined;
    res.json({ data: slug ? { blogPost: posts[slug] ?? null } : { blogPosts: [posts.live] } });
  }).listen(0);
  const app = express().use((await load("../src/routes/blog.ts")).default).listen(0);
  const base = `http://127.0.0.1:${(app.address() as { port: number }).port}/blog`;
  try {
    process.env.CMS_URL = `http://127.0.0.1:${(cms.address() as { port: number }).port}`;
    const list = await fetch(base);
    assert.equal(list.status, 200);
    assert.match(list.headers.get("cache-control") ?? "", /s-maxage/);
    assert.deepEqual(await list.json(), { blogPosts: [posts.live] });
    assert.deepEqual(await (await fetch(`${base}/live`)).json(), { blogPost: posts.live });
    assert.deepEqual(await (await fetch(`${base}/wip`)).json(), { blogPost: null });
    cms.close();
    assert.equal((await fetch(base)).status, 502);
  } finally {
    app.close();
    cms.close();
    delete process.env.CMS_URL;
  }
});

test("case study gate: forged, missing and expired passes are refused; a real unlock opens only its report", async () => {
  process.env["CASE_STUDY_SECRET"] = "x".repeat(40);
  delete process.env["SMTP_HOST"];
  // Production rules (set by the contact test): the lead must reach the CMS before anything unlocks.
  const leads: Record<string, unknown>[] = [];
  const cms = express().use(express.json()).post("/api/enquiries", (req, res) => void (leads.push(req.body), res.status(201).json({ ok: true }))).listen(0);
  process.env["CMS_URL"] = `http://127.0.0.1:${(cms.address() as { port: number }).port}`;
  process.env["ENQUIRY_KEY"] = "k";
  const { default: router } = await load("../src/routes/caseStudies.ts");
  const { signPass } = await load("../src/lib/caseStudyAccess.ts");
  const app = express().use(express.json()).use("/api", router);
  const server = app.listen(0);
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}/api/case-studies`;
  try {
    const get = (p: string, cookie?: string) => fetch(base + p, { headers: cookie ? { cookie } : {} });
    assert.equal((await get("/pest-management/report")).status, 401);
    assert.equal((await get("/pest-management/pdf")).status, 401);
    assert.equal((await get("/pest-management/report", "nyx_cs=abc.def")).status, 401);
    const forged = signPass({ s: ["pest-management"], e: Date.now() + 1e6, l: "x" }, "wrong-secret-".repeat(4));
    assert.equal((await get("/pest-management/report", `nyx_cs=${forged}`)).status, 401);
    const old = signPass({ s: ["pest-management"], e: Date.now() - 1, l: "x" }, process.env["CASE_STUDY_SECRET"]!);
    assert.equal((await (await get("/pest-management/report", `nyx_cs=${old}`)).json()).error, "expired");
    assert.equal((await get("/nope/report")).status, 404);

    const body = { slug: "pest-management", name: "Test Person", email: "t@example.com", elapsed: 5000, website: "", utm: {} };
    const post = (b: object) => fetch(base + "/unlock", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) });
    assert.equal((await post({ ...body, website: "spam.com" })).status, 400, "honeypot");
    assert.equal((await post({ ...body, elapsed: 100 })).status, 400, "too fast");
    assert.equal((await post({ ...body, email: "nope" })).status, 400, "bad email");
    const ok = await post(body);
    assert.equal(ok.status, 200);
    const cookie = ok.headers.get("set-cookie")!;
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /Path=\/api\/case-studies/);
    const pass = cookie.split(";")[0]!;
    const rep = await get("/pest-management/report", pass);
    assert.equal(rep.status, 200);
    assert.match(rep.headers.get("cache-control")!, /no-store/);
    assert.equal((await rep.json()).report.slug, "pest-management");
    assert.equal((await get("/hvac-services/report", pass)).status, 401, "other reports stay locked");
    assert.equal(leads.length, 1);
    assert.equal(leads[0]!["email"], "t@example.com");
  } finally {
    server.close();
    cms.close();
  }
});
