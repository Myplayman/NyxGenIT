/**
 * Local stand-in for Vercel serving .vercel/output: applies config.json's header routes, serves
 * static files like the CDN, and hands everything else to the function with its .vc-config.json
 * environment. Run after scripts/vercel-build.mjs: PORT=5066 node scripts/vercel-serve.mjs
 */
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".vercel", "output");
const { routes } = JSON.parse(readFileSync(path.join(out, "config.json"), "utf8"));
const func = path.join(out, "functions", "server.func");
const vc = JSON.parse(readFileSync(path.join(func, ".vc-config.json"), "utf8"));
Object.assign(process.env, vc.environment);
const handler = (await import(pathToFileURL(path.join(func, vc.handler)).href)).default;
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".woff2": "font/woff2", ".json": "application/json" };

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    for (const r of routes) {
      if (r.handle === "filesystem") {
        const file = path.join(out, "static", decodeURIComponent(url.pathname));
        if (file.startsWith(path.join(out, "static")) && existsSync(file) && statSync(file).isFile()) {
          res.setHeader("content-type", TYPES[path.extname(file)] ?? "application/octet-stream");
          return createReadStream(file).pipe(res);
        }
        continue;
      }
      if (!new RegExp(r.src).test(url.pathname)) continue;
      for (const [k, v] of Object.entries(r.headers ?? {})) res.setHeader(k, v);
      if (r.dest) return handler(req, res);
    }
    res.statusCode = 404;
    res.end();
  })
  .listen(Number(process.env.PORT ?? 5066), () => console.log(`Vercel output on http://127.0.0.1:${process.env.PORT ?? 5066}`));
