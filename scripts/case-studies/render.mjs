// Writes one HTML file per case study into the folder given as argv[2], plus index.json. Called by build-case-study-pdfs.py.
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const out = path.resolve(process.argv[2]);
mkdirSync(out, { recursive: true });
// esbuild is the api-server's build dependency; borrow it from there.
const { build } = createRequire(path.join(root, "artifacts", "api-server", "package.json"))("esbuild");
const bundle = path.join(out, "template.cjs");
await build({ entryPoints: [path.join(here, "template.ts")], bundle: true, platform: "node", format: "cjs", outfile: bundle, logLevel: "silent" });
const { all, renderReport, kind } = createRequire(import.meta.url)(bundle);

const pub = path.join(root, "artifacts", "nyxgenit-website", "public");
const fonts = pathToFileURL(path.join(pub, "fonts")).href;
const logos = { ink: pathToFileURL(path.join(pub, "logo-full.png")).href, paper: pathToFileURL(path.join(pub, "logo-dark.png")).href };
const index = [];
for (const { card, report } of all()) {
  const { html, pages } = renderReport(card, report, fonts, logos, pathToFileURL(pub).href);
  const file = path.join(out, `${card.slug}.html`);
  writeFileSync(file, html);
  index.push({ slug: card.slug, html: file, pages, title: `${report.name}: ${kind(card)} case study`, subject: card.headline, period: card.period });
}
writeFileSync(path.join(out, "index.json"), JSON.stringify(index, null, 2));
console.log(`Rendered ${index.length} reports`);
