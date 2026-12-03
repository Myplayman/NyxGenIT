import test from "node:test";
import assert from "node:assert/strict";
import { isPrivateIp, rateLimiter, safeLookup } from "../src/lib/seoAudit.ts";
import { escapeHtml } from "../src/lib/escapeHtml.ts";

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
  // seoMeta.ts uses extensionless imports, which Node can't load directly, so bundle it first.
  const { build } = await import("esbuild");
  const { fileURLToPath } = await import("node:url");
  const out = await build({ entryPoints: [fileURLToPath(new URL("../src/lib/seoMeta.ts", import.meta.url))], bundle: true, format: "esm", write: false });
  const { injectRouteMeta, routeStatus } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString("base64")}`);

  assert.equal(routeStatus("/"), 200);
  assert.equal(routeStatus("/no-such-page"), 404);
  const template = `<title>x</title><meta name="description" content="x"><link rel="canonical" href="x"><div id="root"></div>`;
  for (const path of [`/blog/"><img src=x onerror=alert(1)>`, `/"><img src=x onerror=alert(1)>`]) {
    const html = injectRouteMeta(template, path);
    assert.doesNotMatch(html, /<img src=x/, path);
  }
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
    const { blogPostExists } = await import("../src/lib/blogPosts.ts");
    assert.deepEqual(await Promise.all([blogPostExists("a"), blogPostExists("b")]), [null, null]);
    assert.equal(await blogPostExists("c"), null);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = realFetch;
  }
});
