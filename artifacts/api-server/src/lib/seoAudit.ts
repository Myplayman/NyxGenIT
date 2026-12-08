/**
 * Free SEO audit engine.
 *
 * Fetches a single public URL, inspects the HTML + response headers and
 * returns a graded report. Dependency-free on purpose (Node built-ins only)
 * so it installs nowhere and runs in the API server and in the Vite dev server.
 *
 * Safety: private / internal addresses are refused (including after redirects),
 * responses are size-capped, and every network call has a timeout.
 */
import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import { pipeline, type Readable } from "node:stream";
import zlib from "node:zlib";

export type Status = "pass" | "warn" | "fail";
export type Impact = "high" | "medium" | "low";

export interface Check {
  id: string;
  name: string;
  status: Status;
  detail: string;
  tip: string;
  impact: Impact;
}
export interface Category {
  name: string;
  score: number;
  grade: string;
  checks: Check[];
}
export interface AuditResult {
  url: string;
  score: number;
  grade: string;
  summary: { pass: number; warn: number; fail: number };
  categories: Category[];
  priorities: (Check & { category: string })[];
  durationMs: number;
  auditedAt: string;
}

const UA = { "User-Agent": "Mozilla/5.0 (compatible; NyxGenSEOAudit/2.0; +https://nyxgenit.com/seo-audit)" };
const MAX_HTML = 3_000_000;
const STOP = new Set(
  "the a an and or of to in for on with is are was be this that it as at by from your you we our us have has not but if so do does can will just more all any about which their they them than then into out up how what when where who why been being its also over such only some other these those very".split(
    " ",
  ),
);

// ───────────────────────── network safety ─────────────────────────
export function isPrivateIp(ip: string): boolean {
  if (net.isIPv6(ip)) {
    const l = ip.toLowerCase();
    // Loopback, unspecified and IPv4-mapped/compatible (Node writes ::ffff:127.0.0.1 as ::ffff:7f00:1).
    if (l.startsWith("::")) return true;
    return l.startsWith("fc") || l.startsWith("fd") || l.startsWith("fe8") || l.startsWith("fe9") || l.startsWith("fea") || l.startsWith("feb");
  }
  const [a, b] = ip.split(".").map(Number);
  return (
    a === 10 || a === 127 || a === 0 || a >= 224 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 169 && b === 254) ||
    (a === 100 && b >= 64 && b <= 127) // carrier-grade NAT
  );
}

function assertPublic(u: string): void {
  const parsed = new URL(u);
  if (!/^https?:$/.test(parsed.protocol)) throw new Error("Only http(s) addresses can be audited");
  const host = parsed.hostname.replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) throw new Error("Private address not allowed");
  if (net.isIP(host) && isPrivateIp(host)) throw new Error("Private address not allowed");
}

/**
 * DNS lookup for outgoing sockets that refuses private addresses. Checking the
 * address the socket really connects to (not a separate earlier lookup) is what
 * stops DNS rebinding: a domain answering "public" first and "127.0.0.1" next.
 */
export function safeLookup(
  host: string,
  opts: dns.LookupOptions,
  cb: (err: Error | null, address: string | dns.LookupAddress[], family?: number) => void,
): void {
  dns.lookup(host, { ...opts, all: true }, (err, addrs) => {
    if (err) return cb(err, "");
    if (!addrs.length || addrs.some((a) => isPrivateIp(a.address))) return cb(new Error("Private address not allowed"), "");
    if (opts.all) cb(null, addrs);
    else cb(null, addrs[0].address, addrs[0].family);
  });
}

type Page = { status: number; headers: Headers; body: Readable };

function get(url: string, timeout: number): Promise<Page> {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("https:") ? https : http;
    const req = lib.get(
      url,
      { headers: { ...UA, "Accept-Encoding": "gzip, deflate, br" }, lookup: safeLookup, signal: AbortSignal.timeout(timeout) },
      (msg) => {
        const headers = new Headers();
        for (let i = 0; i < msg.rawHeaders.length; i += 2) headers.append(msg.rawHeaders[i], msg.rawHeaders[i + 1]);
        const enc = (headers.get("content-encoding") ?? "").toLowerCase();
        const unzip = enc === "gzip" ? zlib.createGunzip() : enc === "br" ? zlib.createBrotliDecompress() : enc === "deflate" ? zlib.createInflate() : null;
        resolve({ status: msg.statusCode ?? 0, headers, body: unzip ? pipeline(msg, unzip, () => undefined) : msg });
      },
    );
    req.on("error", reject);
  });
}

async function safeFetch(u: string, timeout = 20_000): Promise<{ res: Page; url: string }> {
  let url = u;
  const end = Date.now() + timeout; // one budget for all redirects, not a fresh one per hop
  for (let i = 0; i < 5; i++) {
    assertPublic(url);
    const res = await get(url, Math.max(1, end - Date.now()));
    const loc = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && loc) {
      res.body.destroy();
      url = new URL(loc, url).href;
      continue;
    }
    return { res, url };
  }
  throw new Error("Too many redirects");
}

async function readCapped(res: Page, cap = MAX_HTML): Promise<string> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of res.body) {
    chunks.push(chunk);
    size += chunk.length;
    if (size >= cap) break; // leaving the loop destroys the stream
  }
  return Buffer.concat(chunks).toString("utf8").slice(0, cap);
}

async function probe(root: string, p: string, kind: "robots" | "sitemap"): Promise<boolean> {
  try {
    const { res } = await safeFetch(root + p, 8_000);
    if (res.status !== 200) {
      res.body.destroy();
      return false;
    }
    const t = (await readCapped(res, 60_000)).trim().toLowerCase();
    if (t.length < 10 || t.startsWith("<!doctype") || t.startsWith("<html")) return false; // soft-404
    return kind === "robots" ? /user-agent|sitemap|disallow|allow/.test(t) : /<urlset|<sitemapindex/.test(t);
  } catch {
    return false;
  }
}

// ───────────────────────── tiny HTML helpers ─────────────────────────
const fromCode = (m: string, n: number) => (n <= 0x10ffff ? String.fromCodePoint(n) : m); // out-of-range codes stay as written instead of throwing
export const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (m, n) => fromCode(m, Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (m, n) => fromCode(m, parseInt(n, 16)))
    .replace(/&amp;/g, "&"); // last, so "&amp;lt;" stays the text "&lt;"

const stripTags = (s: string) => decode(s.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();

function attrsOf(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  const re = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
  return out;
}
function tagsOf(html: string, tag: string): Record<string, string>[] {
  const re = new RegExp(`<${tag}\\b([^>]*)>`, "gi");
  const out: Record<string, string>[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out.push(attrsOf(m[1]));
  return out;
}
function textsOf(html: string, tag: string): string[] {
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, "gi");
  const out: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out.push(stripTags(m[1]));
  return out;
}
const metaBy = (metas: Record<string, string>[], key: "name" | "property", val: string) =>
  metas.find((m) => (m[key] || "").toLowerCase() === val)?.content?.trim();

// ───────────────────────── scoring ─────────────────────────
const grade = (s: number) => (s >= 95 ? "A+" : s >= 90 ? "A" : s >= 80 ? "B" : s >= 70 ? "C" : s >= 55 ? "D" : "F");
const W: Record<Impact, number> = { high: 3, medium: 2, low: 1 };
const V: Record<Status, number> = { pass: 1, warn: 0.5, fail: 0 };

function mk(id: string, name: string, impact: Impact, status: Status, detail: string, tip = ""): Check {
  return { id, name, status, detail, tip, impact };
}
/** Short, lowercase, no "_" or "?". Escapes like %C3%A9 (an accented letter) are allowed in capitals. */
export const prettyUrl = (u: string) => {
  const plain = u.replace(/%[0-9A-F]{2}/gi, "");
  return u.length < 75 && !/[_?]/.test(plain) && plain === plain.toLowerCase();
};
const clip = (s: string, n = 140) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

export async function runAudit(inputUrl: string): Promise<AuditResult> {
  const t0 = Date.now();
  const { res, url: final } = await safeFetch(inputUrl);
  const httpStatus = res.status;
  const html = await readCapped(res);
  const load = (Date.now() - t0) / 1000;
  const base = new URL(final);
  const root = base.origin;
  const lower = html.toLowerCase();

  const ldBlocks = (html.match(/<script[^>]+application\/ld\+json/gi) || []).length;
  const bodyHtml = (/<body\b[\s\S]*<\/body>/i.exec(html)?.[0] ?? html)
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ");
  const text = stripTags(bodyHtml);
  const words = text.toLowerCase().match(/[a-zऀ-ॿ]{3,}/g) || [];

  const metas = tagsOf(html, "meta");
  const linksTags = tagsOf(html, "link");
  const imgs = tagsOf(bodyHtml, "img");
  const anchors = tagsOf(bodyHtml, "a").map((a) => a.href).filter(Boolean) as string[];
  const title = decode(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "").replace(/\s+/g, " ").trim(); // "&amp;" counts as one character
  const desc = metaBy(metas, "name", "description") ?? "";
  const h1 = textsOf(bodyHtml, "h1").filter(Boolean);
  const h2n = textsOf(bodyHtml, "h2").length;
  const h3n = textsOf(bodyHtml, "h3").length;
  const htmlLang = /<html\b[^>]*\blang=["']?([\w-]+)/i.exec(html)?.[1];

  const cats: Record<string, Check[]> = {};
  let c: Check[] = [];

  // ── On-Page SEO ──
  c.push(mk("title", "Title tag", "high",
    title.length >= 30 && title.length <= 65 ? "pass" : title ? "warn" : "fail",
    title ? `“${clip(title, 90)}”, ${title.length} characters` : "No title tag found",
    "Write a unique title of 30–65 characters that leads with your main keyword."));
  c.push(mk("desc", "Meta description", "high",
    desc.length >= 70 && desc.length <= 160 ? "pass" : desc ? "warn" : "fail",
    desc ? `${desc.length} characters` : "No meta description found",
    "Add a compelling 70–160 character description: it is your ad copy in search results."));
  c.push(mk("h1", "H1 heading", "high",
    h1.length === 1 ? "pass" : h1.length ? "warn" : "fail",
    h1.length ? `${h1.length} found: ${clip(h1.slice(0, 2).join(" | "), 100)}` : "No H1 found",
    "Use exactly one H1 that states what the page is about."));
  c.push(mk("headings", "Heading structure", "medium",
    h2n ? "pass" : "warn", `${h2n} H2 · ${h3n} H3`,
    "Break content into sections with H2/H3 headings so readers and crawlers can scan it."));
  c.push(mk("content", "Content length", "medium",
    words.length >= 500 ? "pass" : words.length >= 250 ? "warn" : "fail", `${words.length} words`,
    "Aim for 500+ words of useful content on pages you want to rank."));
  const freq: Record<string, number> = {};
  for (const w of words) if (!STOP.has(w)) freq[w] = (freq[w] || 0) + 1;
  const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8).map((x) => x[0]);
  const inTitle = top.slice(0, 5).filter((w) => title.toLowerCase().includes(w));
  c.push(mk("keywords", "Keyword consistency", "medium",
    inTitle.length >= 2 ? "pass" : inTitle.length ? "warn" : "fail",
    top.length ? `Top terms: ${top.slice(0, 6).join(", ")} · in title: ${inTitle.join(", ") || "none"}` : "Not enough text to analyse",
    "Your most-used terms should also appear in the title, description and headings."));
  // alt="" is correct for decorative images (WCAG), so only a missing attribute counts.
  const noAlt = imgs.filter((i) => !("alt" in i)).length;
  c.push(mk("alt", "Image alt text", "medium",
    noAlt === 0 ? "pass" : noAlt < 4 ? "warn" : "fail", `${noAlt} of ${imgs.length} images missing alt text`,
    "Describe every meaningful image in its alt attribute: it helps image search and accessibility. Use alt=\"\" for purely decorative images."));
  const canon = linksTags.find((l) => (l.rel || "").toLowerCase() === "canonical")?.href;
  c.push(mk("canonical", "Canonical tag", "medium", canon ? "pass" : "warn", canon ? clip(canon, 100) : "Missing",
    "Add <link rel=\"canonical\"> so duplicate URLs don't split your ranking."));
  const robotsMeta = metaBy(metas, "name", "robots") ?? "";
  const noindex = /noindex/i.test(robotsMeta);
  c.push(mk("noindex", "Indexable", "high", noindex ? "fail" : "pass",
    noindex ? "This page is set to noindex, so search engines will skip it" : "Search engines are allowed to index this page",
    "Remove the noindex directive if you want this page to rank."));
  c.push(mk("lang", "Language declared", "low", htmlLang ? "pass" : "warn", htmlLang ?? "No lang attribute on <html>",
    "Set <html lang=\"en\"> (or your language)."));
  const internal = anchors.filter((h) => { try { return new URL(h, final).host === base.host; } catch { return false; } });
  c.push(mk("links", "Internal links", "medium", internal.length >= 3 ? "pass" : internal.length ? "warn" : "fail",
    `${internal.length} internal · ${anchors.length - internal.length} external`,
    "Link to your other key pages: internal links spread authority and help discovery."));
  c.push(mk("url", "URL structure", "low", prettyUrl(final) ? "pass" : "warn", clip(final, 100),
    "Short, lowercase, hyphenated URLs perform best."));
  const order = [...bodyHtml.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  const skipped = order.some((lvl, i) => i > 0 && lvl - order[i - 1] > 1);
  c.push(mk("hierarchy", "Heading order", "low", !order.length ? "warn" : skipped ? "warn" : "pass",
    !order.length ? "No headings" : skipped ? "A heading level is skipped (e.g. H2 → H4)" : "Headings follow a logical order",
    "Don't skip levels: go H1 → H2 → H3."));
  cats["On-Page SEO"] = c;

  // ── Usability ──
  c = [];
  const vp = metaBy(metas, "name", "viewport");
  c.push(mk("viewport", "Mobile viewport", "high", vp ? "pass" : "fail", vp ? "Viewport tag present" : "Missing",
    "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">: Google indexes mobile-first."));
  const fav = linksTags.some((l) => /icon/i.test(l.rel || ""));
  c.push(mk("favicon", "Favicon", "low", fav ? "pass" : "warn", fav ? "Found" : "Missing", "Add a favicon so your brand shows in tabs and results."));
  const iframes = tagsOf(bodyHtml, "iframe").length;
  c.push(mk("iframes", "Iframes", "low", iframes > 2 ? "warn" : "pass", `${iframes} iframe${iframes === 1 ? "" : "s"}`,
    "Content inside iframes is often not credited to your page."));
  const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [];
  c.push(mk("email", "Email privacy", "low", emails.length ? "warn" : "pass",
    emails.length ? `${emails.length} plain-text email address${emails.length === 1 ? "" : "es"}` : "No exposed email addresses",
    "Use a contact form to avoid scrapers and spam."));
  const lazy = imgs.filter((i) => (i.loading || "").toLowerCase() === "lazy").length;
  c.push(mk("lazy", "Lazy-loaded images", "low", imgs.length <= 3 || lazy ? "pass" : "warn",
    imgs.length ? `${lazy} of ${imgs.length} images lazy-load` : "No images",
    "Add loading=\"lazy\" to below-the-fold images."));
  cats["Usability"] = c;

  // ── Performance ──
  c = [];
  const kb = Buffer.byteLength(html) / 1024;
  c.push(mk("load", "Response time", "high", load < 1.5 ? "pass" : load < 3 ? "warn" : "fail", `${load.toFixed(2)} s to fetch the HTML`,
    "Aim under 1.5 s: use caching, a CDN and faster hosting."));
  c.push(mk("size", "HTML size", "medium", kb < 100 ? "pass" : kb < 300 ? "warn" : "fail", `${kb.toFixed(0)} KB`,
    "Trim inline scripts and unused markup."));
  const enc = res.headers.get("content-encoding");
  c.push(mk("gzip", "Compression", "medium", enc ? "pass" : "warn", enc ? enc : "Not compressed", "Enable gzip or brotli on your server."));
  const cache = res.headers.get("cache-control") || "";
  c.push(mk("cache", "Browser caching", "low", /max-age|s-maxage|immutable/.test(cache) ? "pass" : "warn", cache || "No Cache-Control header",
    "Send Cache-Control headers for static files."));
  const jsN = tagsOf(html, "script").filter((s) => s.src).length;
  const cssN = linksTags.filter((l) => (l.rel || "").toLowerCase() === "stylesheet").length;
  c.push(mk("files", "JS / CSS files", "low", jsN + cssN < 15 ? "pass" : jsN + cssN < 30 ? "warn" : "fail", `${jsN} JS · ${cssN} CSS`,
    "Bundle and minify assets to cut requests."));
  const modern = imgs.filter((i) => /\.(webp|avif)(\?|$)/i.test(i.src || "")).length;
  const legacy = imgs.filter((i) => /\.(jpe?g|png|gif)(\?|$)/i.test(i.src || "")).length;
  c.push(mk("webp", "Modern image formats", "low", legacy === 0 || modern > 0 ? "pass" : "warn",
    legacy || modern ? `${modern} WebP/AVIF · ${legacy} JPG/PNG/GIF` : "No raster images",
    "Serve WebP or AVIF: typically 25–50% smaller."));
  const psKey = process.env.PAGESPEED_KEY;
  // Whole audit must end inside Vercel's 60s: page fetch (max 20s) + PageSpeed (until 48s) + robots/sitemap (8s).
  const psTime = Math.min(45_000, 48_000 - (Date.now() - t0));
  if (psKey && psTime >= 5_000) {
    try {
      const q = new URLSearchParams({ url: final, strategy: "mobile", key: psKey });
      const ps = (await (await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${q}`, { signal: AbortSignal.timeout(psTime) })).json()) as {
        lighthouseResult?: { categories?: { performance?: { score?: number } } };
      };
      const sc = Math.round((ps.lighthouseResult?.categories?.performance?.score ?? NaN) * 100);
      if (!Number.isNaN(sc))
        c.push(mk("pagespeed", "Google PageSpeed (mobile)", "high", sc >= 90 ? "pass" : sc >= 50 ? "warn" : "fail", `${sc} / 100`,
          "Open PageSpeed Insights for the exact opportunities."));
    } catch { /* optional check — ignore failures */ }
  }
  cats["Performance"] = c;

  // ── Social ──
  c = [];
  const ogs = metas.map((m) => (m.property || "").toLowerCase()).filter((p) => p.startsWith("og:"));
  c.push(mk("og", "Open Graph tags", "medium", ogs.includes("og:title") && ogs.includes("og:image") ? "pass" : ogs.length ? "warn" : "fail",
    ogs.length ? [...new Set(ogs)].join(", ") : "None found", "Add og:title, og:description and og:image for rich link previews."));
  const tw = metaBy(metas, "name", "twitter:card");
  c.push(mk("twitter", "Twitter / X card", "low", tw ? "pass" : "warn", tw ?? "Missing", "Add twitter:card so links look great on X."));
  const soc = ["facebook.com", "instagram.com", "twitter.com", "x.com", "linkedin.com", "youtube.com"].filter((d) =>
    anchors.some((a) => a.toLowerCase().includes(d)),
  );
  c.push(mk("social", "Social profile links", "low", soc.length ? "pass" : "warn", soc.length ? soc.join(", ") : "None found",
    "Link your social profiles to build trust signals."));
  cats["Social"] = c;

  // ── Technology & Security ──
  c = [];
  c.push(mk("https", "HTTPS / SSL", "high", base.protocol === "https:" ? "pass" : "fail", base.protocol.replace(":", "").toUpperCase(),
    "Install an SSL certificate and redirect all HTTP traffic to HTTPS."));
  const [hasRobots, hasSitemap] = await Promise.all([probe(root, "/robots.txt", "robots"), probe(root, "/sitemap.xml", "sitemap")]);
  c.push(mk("robots", "robots.txt", "medium", hasRobots ? "pass" : "warn", hasRobots ? "Found" : "Missing", "Add a robots.txt that points to your sitemap."));
  c.push(mk("sitemap", "XML sitemap", "medium", hasSitemap ? "pass" : "warn", hasSitemap ? "Found at /sitemap.xml" : "Not found at /sitemap.xml",
    "Publish a sitemap.xml and submit it in Google Search Console."));
  const analytics = /gtag\(|googletagmanager|google-analytics|clarity\.ms|plausible|matomo|fbq\(/.test(lower);
  c.push(mk("analytics", "Analytics", "low", analytics ? "pass" : "warn", analytics ? "Detected" : "Not detected", "Install analytics so you can measure what works."));
  const secHeaders = ["strict-transport-security", "x-frame-options", "x-content-type-options", "content-security-policy"].filter((h) => res.headers.get(h));
  c.push(mk("security", "Security headers", "medium", secHeaders.length >= 3 ? "pass" : secHeaders.length ? "warn" : "fail",
    `${secHeaders.length}/4 present${secHeaders.length ? ": " + secHeaders.join(", ") : ""}`,
    "Add HSTS, X-Frame-Options, X-Content-Type-Options and a Content-Security-Policy."));
  c.push(mk("schema", "Structured data", "medium", ldBlocks ? "pass" : "warn", ldBlocks ? `${ldBlocks} JSON-LD block${ldBlocks === 1 ? "" : "s"}` : "None found",
    "Add Organization / LocalBusiness / FAQ schema to qualify for rich results."));
  const jsRendered = words.length < 60 && jsN > 0;
  c.push(mk("render", "Server-rendered content", "high", jsRendered ? "warn" : "pass",
    jsRendered ? "Very little text in the raw HTML: content may be built by JavaScript only" : "Content is visible in the raw HTML",
    "Use server-side rendering or pre-rendering so crawlers see your content immediately."));
  c.push(mk("status", "HTTP status", "high", httpStatus === 200 ? "pass" : httpStatus < 400 ? "warn" : "fail", `${httpStatus}`,
    "The page should answer with a clean 200."));
  cats["Technology & Security"] = c;

  // ── Local SEO ──
  c = [];
  const phone = /(\+?\d[\d\s\-()]{8,16}\d)/.test(text) || lower.includes("tel:");
  c.push(mk("phone", "Phone number", "medium", phone ? "pass" : "warn", phone ? "Found" : "Not found", "Show a clickable phone number (tel: link)."));
  const contact = /<form\b/i.test(bodyHtml) || anchors.some((h) => h.toLowerCase().includes("contact"));
  c.push(mk("contact", "Contact page / form", "medium", contact ? "pass" : "warn", contact ? "Found" : "Not found", "Make it effortless to get in touch."));
  const addr = lower.includes("localbusiness") || /<address\b/i.test(bodyHtml);
  c.push(mk("address", "Address / LocalBusiness schema", "medium", addr ? "pass" : "warn", addr ? "Found" : "Not found",
    "Add your address and LocalBusiness schema for local search."));
  cats["Local SEO"] = c;

  // ── Scores ──
  const weighted = (checks: Check[]) => {
    const total = checks.reduce((s, k) => s + W[k.impact], 0);
    return Math.round((checks.reduce((s, k) => s + W[k.impact] * V[k.status], 0) / total) * 100);
  };
  const categories: Category[] = Object.entries(cats).map(([name, checks]) => {
    const score = weighted(checks);
    return { name, score, grade: grade(score), checks };
  });
  const all = Object.entries(cats).flatMap(([cat, checks]) => checks.map((k) => ({ ...k, category: cat })));
  const score = weighted(all);
  const summary = {
    pass: all.filter((k) => k.status === "pass").length,
    warn: all.filter((k) => k.status === "warn").length,
    fail: all.filter((k) => k.status === "fail").length,
  };
  const priorities = all
    .filter((k) => k.status !== "pass")
    .sort((a, b) => W[b.impact] * (b.status === "fail" ? 2 : 1) - W[a.impact] * (a.status === "fail" ? 2 : 1))
    .slice(0, 6);

  return { url: final, score, grade: grade(score), summary, categories, priorities, durationMs: Date.now() - t0, auditedAt: new Date().toISOString() };
}

// ───────────────────────── shared request handling ─────────────────────────
/** Returns a check that is true while `key` has made fewer than `max` calls in the last `windowMs`. */
// shortcut: counts live in this process only. On Vercel (several instances) the Firewall rate-limit rules in IDEAS.md are the real limit; this stays as a backup.
export function rateLimiter(max: number, windowMs: number): (key: string) => boolean {
  const hits = new Map<string, number[]>();
  return (key) => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) return false;
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    return true;
  };
}

const auditAllowed = rateLimiter(5, 60_000);
let running = 0;

export function normalizeUrl(raw: unknown): string {
  let u = String(raw ?? "").trim();
  if (!u) throw new Error("Enter a website address");
  if (u.length > 300) throw new Error("That address is too long");
  if (!/^https?:\/\//i.test(u)) u = "https://" + u;
  const parsed = new URL(u);
  if (!parsed.hostname.includes(".") && !net.isIP(parsed.hostname)) throw new Error("Enter a full domain, like example.com");
  return parsed.href;
}

export async function handleAudit(ip: string, body: unknown): Promise<{ status: number; json: unknown }> {
  try {
    const url = normalizeUrl((body as { url?: unknown } | null)?.url);
    if (running >= 8) return { status: 429, json: { error: "We're busy right now, please try again in a moment." } };
    if (!auditAllowed(ip)) return { status: 429, json: { error: "Too many audits, please wait a minute and try again." } };
    running++;
    try {
      return { status: 200, json: await runAudit(url) };
    } finally {
      running--;
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Audit failed";
    const friendly = /aborted|timeout/i.test(msg) ? "That site took too long to respond." : /fetch failed|ECONN|ENOTFOUND|certificate/i.test(msg) ? "We couldn't reach that website. Check the address and try again." : msg;
    return { status: 400, json: { error: friendly } };
  }
}
