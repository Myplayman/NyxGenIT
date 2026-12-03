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
