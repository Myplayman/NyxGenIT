import { NAV_LINKS, ROUTE_CONTENT } from "./seoContent";
import { escapeHtml } from "./escapeHtml";

const SITE_URL = "https://nyxgenit.com";
const SITE_NAME = "Nyxgen IT";

type RouteMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
  /** True when the path is not a known route — the server should answer 404. */
  notFound?: boolean;
};

/** What the blog adds to a page. `html` is already escaped; `jsonLd` goes in <head>, where React leaves it alone. */
export type PageOverride = { title?: string; description?: string; html?: string; jsonLd?: object };

function canonicalUrl(routePath: string): string {
  const clean = routePath.startsWith("/") ? routePath : `/${routePath}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}

function formatPageTitle(title: string): string {
  return /nyxgen\s*it/i.test(title) ? title : `${title} | ${SITE_NAME}`;
}

function normalize(rawPathname: string): string {
  return rawPathname.length > 1 && rawPathname.endsWith("/")
    ? rawPathname.slice(0, -1)
    : rawPathname || "/";
}

export function resolveRouteMeta(rawPathname: string): RouteMeta {
  const normalized = normalize(rawPathname);
  const exact = ROUTE_CONTENT[normalized];
  if (exact) {
    return { title: exact.title, description: exact.description, path: normalized };
  }

  const blogMatch = /^\/blog\/([^/]+)$/.exec(normalized);
  if (blogMatch) {
    let safeSlug = blogMatch[1];
    try {
      safeSlug = encodeURIComponent(decodeURIComponent(blogMatch[1]));
    } catch {
      safeSlug = encodeURIComponent(blogMatch[1]);
    }
    return {
      title: ROUTE_CONTENT["/blog"].title,
      description: ROUTE_CONTENT["/blog"].description,
      path: `/blog/${safeSlug}`,
      type: "article",
    };
  }

  return {
    title: "Page not found",
    description: "The page you're looking for doesn't exist or has moved.",
    path: "/404",
    noIndex: true,
    notFound: true,
  };
}

/** HTTP status to send for a path: 404 for unknown routes, otherwise 200. */
export function routeStatus(rawPathname: string): number {
  return resolveRouteMeta(rawPathname).notFound ? 404 : 200;
}

const ld = (json: string) => `<script type="application/ld+json">${json.replace(/</g, "\\u003c")}</script>`;

/**
 * The whole page as plain HTML (text, links, schema) for crawlers that don't
 * execute JavaScript, which is most AI crawlers. React replaces it on load.
 */
function crawlablePage(rawPathname: string, page?: PageOverride): string {
  const path = normalize(rawPathname);
  const content = ROUTE_CONTENT[path];
  const nav =
    `<nav aria-label="Site"><ul>` +
    NAV_LINKS.map(([href, label]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("") +
    `</ul></nav>`;
  if (!content && /^\/blog\/[^/]+$/.test(path)) {
    return `${nav}<main>${page?.html ?? ""}<p><a href="/blog">More articles on the Nyxgen IT blog</a></p></main>`;
  }
  if (!content) {
    return `${nav}<main><h1>Page not found</h1><p>The page you're looking for doesn't exist or has moved.</p></main>`;
  }
  return `${nav}<main>${content.html.replace("<!--posts-->", () => page?.html ?? "")}</main>${content.jsonLd.map(ld).join("")}`;
}

/** `page` replaces the title and description, e.g. a blog post's own, so shared links preview it, and adds its text. */
export function injectRouteMeta(htmlTemplate: string, rawPathname: string, page?: PageOverride): string {
  const meta = { ...resolveRouteMeta(rawPathname), ...page };
  const fullTitle = escapeHtml(formatPageTitle(meta.title));
  const description = escapeHtml(meta.description);
  const url = escapeHtml(canonicalUrl(meta.path));
  const ogType = meta.type ?? "website";
  const robots = meta.noIndex ? "noindex, nofollow" : "index, follow";

  // Function replacements: "$$", "$&" or "$'" in a CMS title must stay plain text, not replace() codes.
  return htmlTemplate
    .replace("</head>", () => `${page?.jsonLd ? ld(JSON.stringify(page.jsonLd)) : ""}</head>`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${fullTitle}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, () => `<meta name="description" content="${description}" data-seo-static />`)
    .replace(/<link\s+rel="canonical"[^>]*>/, () => `<link rel="canonical" href="${url}" data-seo-static />`)
    .replace(/<meta\s+name="robots"[^>]*>/, () => `<meta name="robots" content="${robots}" data-seo-static />`)
    .replace(/<meta\s+property="og:title"[^>]*>/, () => `<meta property="og:title" content="${fullTitle}" data-seo-static />`)
    .replace(/<meta\s+property="og:description"[^>]*>/, () => `<meta property="og:description" content="${description}" data-seo-static />`)
    .replace(/<meta\s+property="og:type"[^>]*>/, () => `<meta property="og:type" content="${ogType}" data-seo-static />`)
    .replace(/<meta\s+property="og:url"[^>]*>/, () => `<meta property="og:url" content="${url}" data-seo-static />`)
    .replace(/<meta\s+name="twitter:title"[^>]*>/, () => `<meta name="twitter:title" content="${fullTitle}" data-seo-static />`)
    .replace(/<meta\s+name="twitter:description"[^>]*>/, () => `<meta name="twitter:description" content="${description}" data-seo-static />`)
    // Goes before the build-time contact footer that index.html already has inside #root.
    .replace('<div id="root">', () => `<div id="root">${crawlablePage(rawPathname, page)}`);
}
