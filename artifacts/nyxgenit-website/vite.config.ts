import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import type { Plugin } from "vite";
import { handleAudit } from "../api-server/src/lib/seoAudit";
import { CONTACT } from "./src/lib/brand";
import { ORGANIZATION_JSONLD, WEBSITE_JSONLD } from "./src/lib/seo";

/**
 * Writes the business schema and contact details into the raw HTML, so crawlers
 * that don't run JavaScript see them. React replaces #root's content on load.
 */
function staticSeo(): Plugin {
  const ld = (o: object) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
  const footer =
    `<footer><address>${CONTACT.address}, India</address>` +
    `<p><a href="${CONTACT.phoneIndia.href}">${CONTACT.phoneIndia.display}</a> · <a href="${CONTACT.phoneUS.href}">${CONTACT.phoneUS.display}</a> · <a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>` +
    `<ul>${CONTACT.social.map((s) => `<li><a href="${s.href}">${s.label}</a></li>`).join("")}</ul></footer>`;
  return {
    name: "static-seo",
    transformIndexHtml: (html) =>
      html
        .replace("</head>", () => `${ld(ORGANIZATION_JSONLD)}${ld(WEBSITE_JSONLD)}</head>`)
        .replace('<div id="root"></div>', () => `<div id="root">${footer}</div>`),
  };
}

/**
 * Serves POST /api/seo-audit while running `vite` / `vite preview` locally,
 * using the same engine as the production API server — so the free SEO audit
 * works without starting anything else.
 */
function seoAuditApi(): Plugin {
  const handler = async (req: any, res: any, next: () => void) => {
    if (req.method !== "POST") return next();
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 10_000) break;
    }
    let body: unknown = {};
    try { body = JSON.parse(raw || "{}"); } catch { /* ignore */ }
    const ip = String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim() || req.socket.remoteAddress || "local";
    const { status, json } = await handleAudit(ip, body);
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(json));
  };
  return {
    name: "seo-audit-api",
    configureServer(server) { server.middlewares.use("/api/seo-audit", handler); },
    configurePreviewServer(server) { server.middlewares.use("/api/seo-audit", handler); },
  };
}
export default defineConfig(async ({ command }) => {
  if (command === "build" && !loadEnv("production", process.cwd(), "VITE_").VITE_CMS_URL) {
    console.warn("\n  ! VITE_CMS_URL is not set: the blog will not be able to load posts in this build.\n");
  }
  // PORT and BASE_PATH are only required when running the dev/preview server.
  // During `vite build` these values are irrelevant so we fall back to safe defaults.
  const rawPort = process.env.PORT;
  const basePath = process.env.BASE_PATH ?? "/";

  let port: number | undefined;
  if (command === "serve") {
    if (!rawPort) {
      throw new Error(
        "PORT environment variable is required but was not provided.",
      );
    }
    port = Number(rawPort);
    if (Number.isNaN(port) || port <= 0) {
      throw new Error(`Invalid PORT value: "${rawPort}"`);
    }
  }

  return {
    base: basePath,
    plugins: [
      react(),
      tailwindcss(),
      seoAuditApi(),
      staticSeo(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "src"),
        "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
      },
      dedupe: ["react", "react-dom"],
    },
    root: path.resolve(import.meta.dirname),
    build: {
      outDir: path.resolve(import.meta.dirname, "dist/public"),
      emptyOutDir: true,
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes("node_modules")) return undefined;
            if (/node_modules\/(react|react-dom|scheduler|wouter)\//.test(id)) return "react";
            if (id.includes("gsap")) return "gsap";
            if (id.includes("@tanstack")) return "query";
            return undefined;
          },
        },
      },
    },
    server: {
      port,
      strictPort: true,
      host: "0.0.0.0",
      allowedHosts: true,
      fs: {
        strict: true,
      },
    },
    preview: {
      port,
      host: "0.0.0.0",
      allowedHosts: true,
    },
  };
});
