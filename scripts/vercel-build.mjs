/**
 * Vercel build (vercel.json runs this). Writes .vercel/output in Vercel's Build Output API format:
 *   static/              the website build, served from Vercel's CDN (minus index.html)
 *   functions/server.func  the Express app as one function: /api/* plus every page, so each page
 *                        gets its Google title and description and unknown pages get a real 404
 *   config.json          routing: CDN files first, everything else to the function
 * Test locally: node scripts/vercel-build.mjs && node scripts/vercel-serve.mjs
 */
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, ".vercel", "output");
const site = path.join(root, "artifacts", "nyxgenit-website", "dist", "public");
const func = path.join(out, "functions", "server.func");

execSync('pnpm --filter "@workspace/nyxgenit-website" run build', { cwd: root, stdio: "inherit" });

rmSync(out, { recursive: true, force: true });
cpSync(site, path.join(out, "static"), { recursive: true });
// The page shell only comes from the function, so every page gets its own title and status.
rmSync(path.join(out, "static", "index.html"));

const { bundleServer } = await import("../artifacts/api-server/build.mjs");
await bundleServer({ entry: "src/app.ts", outdir: func, bundle: ["nodemailer"] });
mkdirSync(path.join(func, "public"));
cpSync(path.join(site, "index.html"), path.join(func, "public", "index.html"));
// Gated case study PDFs ride inside the function only; the CDN never has them.
cpSync(path.join(root, "artifacts", "api-server", "private"), path.join(func, "private"), { recursive: true });

writeFileSync(
  path.join(func, ".vc-config.json"),
  JSON.stringify(
    {
      runtime: "nodejs22.x",
      handler: "app.mjs",
      launcherType: "Nodejs",
      shouldAddHelpers: false,
      maxDuration: 60, // the SEO audit fetches another site; contact email has its own 10 to 20 s limits
      environment: { NODE_ENV: "production", STATIC_DIR: "public", CASE_STUDY_PDF_DIR: "private/case-studies" },
    },
    null,
    2,
  ),
);

const security = {
  "strict-transport-security": "max-age=31536000",
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "content-security-policy": "frame-ancestors 'self'",
};
writeFileSync(
  path.join(out, "config.json"),
  JSON.stringify(
    {
      version: 3,
      routes: [
        { src: "^/(.*)$", headers: security, continue: true },
        // Hashed build files never change: a year. Other files (images, video, fonts): a day.
        { src: "^/assets/(.*)$", headers: { "cache-control": "public, max-age=31536000, immutable" }, continue: true },
        { src: "^/(?!assets/).+\.(?:webp|png|jpe?g|svg|ico|mp4|webm|woff2?|gif)$", headers: { "cache-control": "public, max-age=86400" }, continue: true },
        { handle: "filesystem" },
        { src: "^/(.*)$", dest: "/server" },
      ],
    },
    null,
    2,
  ),
);
console.log("Vercel output ready in .vercel/output");
