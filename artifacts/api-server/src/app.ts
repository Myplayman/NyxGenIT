import express, { type Express } from "express";
import pinoHttp from "pino-http";
import compression from "compression";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import router from "./routes";
import { logger } from "./lib/logger";
import { injectRouteMeta, routeStatus, type PageOverride } from "./lib/seoMeta";
import { publishedPost, publishedPosts } from "./lib/blogPosts";
import { postList, postPage, postSitemap } from "./lib/blogHtml";

const app: Express = express();
app.disable("x-powered-by");
// Behind exactly one proxy (Railway or Vercel): req.ip is the address that proxy saw, not a client-written header.
app.set("trust proxy", 1);
app.use((_req, res, next) => {
  res.setHeader("Strict-Transport-Security", "max-age=31536000");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  // Only blocks other sites from framing ours; script/style rules would need GTM and every CDN listed.
  res.setHeader("Content-Security-Policy", "frame-ancestors 'self'");
  next();
});

// gzip for HTML, JS and CSS: the main script drops from about 255 KB to 85 KB on the wire.
app.use(compression());

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(express.json());

app.use("/api", router);

// In production the Express server also serves the compiled frontend.
// The frontend build outputs to artifacts/nyxgenit-website/dist/public which is
// two levels up from this bundle's directory (artifacts/api-server/dist/).
if (process.env.NODE_ENV === "production") {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  // STATIC_DIR: on Vercel the function carries its own copy of index.html (the CDN serves everything else).
  const staticDir = path.resolve(__dirname, process.env["STATIC_DIR"] ?? "../../nyxgenit-website/dist/public");
  const indexHtmlPath = path.join(staticDir, "index.html");
  let indexHtmlTemplate: string | null = null;

  const getIndexTemplate = (): string | null => {
    if (indexHtmlTemplate !== null) return indexHtmlTemplate;
    try {
      indexHtmlTemplate = fs.readFileSync(indexHtmlPath, "utf-8");
      return indexHtmlTemplate;
    } catch (err) {
      logger.error({ err }, "Failed to read compiled index.html template");
      return null;
    }
  };

  // redirect: false so /work (a page) is not bounced to /work/ just because public/work/ holds images.
  app.use(
    express.static(staticDir, {
      index: false,
      redirect: false,
      // Hashed build files never change: cache for a year. Images, video and fonts: a day.
      setHeaders: (res, file) => {
        if (file.includes(`${path.sep}assets${path.sep}`)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        else if (!file.endsWith(".html") && !file.endsWith(".xml") && !file.endsWith(".txt")) res.setHeader("Cache-Control", "public, max-age=86400");
      },
    }),
  );

  // 301 redirects for old /services/* URLs → clean top-level slugs
  const serviceRedirects: Record<string, string> = {
    "/services/digital-marketing": "/digital-marketing",
    "/services/web-software":      "/web-software",
    "/services/hubspot-crm":       "/hubspot-crm",
    "/services/ai-integration":    "/ai-integration",
    "/services/lead-closing":      "/lead-closing",
    "/services/customer-support":  "/customer-support",
    // Google Ads studies moved behind the case study gate (Dec 2026).
    "/work/meal-delivery-google-ads":        "/case-studies/food-delivery",
    "/work/hvac-contractor-google-ads":      "/case-studies/hvac-services",
    "/work/childcare-centre-google-ads":     "/case-studies/early-learning",
    "/work/chiropractic-clinic-google-ads":  "/case-studies/chiropractic-wellness",
    "/work/heating-cooling-google-ads":      "/case-studies/energy-services",
    "/work/pool-construction-google-ads":    "/case-studies/pool-solar-services",
    "/work/pest-control-google-ads":         "/case-studies/pest-management",
    "/work":                                 "/case-studies",
  };
  for (const [from, to] of Object.entries(serviceRedirects)) {
    app.get(from, (_req, res) => res.redirect(301, to));
  }
  // Every /work project now lives in the case studies section.
  app.get("/work/:slug", (req, res) => res.redirect(301, `/case-studies/${encodeURIComponent(req.params.slug)}`));

  // Articles come from the CMS, so their sitemap is written on request (robots.txt lists it beside sitemap.xml).
  app.get("/blog-sitemap.xml", async (_req, res) => {
    const posts = await publishedPosts();
    if (!posts) {
      res.status(503).end();
      return;
    }
    res.type("application/xml").set("Cache-Control", "public, max-age=3600").send(postSitemap([...posts.values()]));
  });

  // SPA fallback — injects per-route SEO meta tags and the page's text into
  // index.html. Unknown paths get a real 404 status (the app still renders its
  // not-found page) so search engines don't index them as soft 404s.
  app.get("/{*path}", async (req, res) => {
    let status = routeStatus(req.path);
    const blogSlug = /^\/blog\/([^/]+)\/?$/.exec(req.path)?.[1];
    let page: PageOverride | undefined;
    if (blogSlug) {
      let slug = blogSlug;
      try { slug = decodeURIComponent(blogSlug); } catch { /* keep as sent */ }
      const post = await publishedPost(slug);
      if (post === null) status = 404;
      else if (post) page = postPage(post);
    } else if (/^\/blog\/?$/.test(req.path)) {
      page = { html: postList([...((await publishedPosts())?.values() ?? [])]) };
    }

    const template = getIndexTemplate();
    if (!template) {
      res.status(status).sendFile(indexHtmlPath);
      return;
    }
    const html = injectRouteMeta(template, req.path, page);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    // Same as no-cache (always revalidate, so a new deploy shows at once), spelled the way cache checkers expect.
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    res.status(status).send(html);
  });
}

export default app;
