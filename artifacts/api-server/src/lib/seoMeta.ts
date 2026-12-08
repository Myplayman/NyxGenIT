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

/**
 * Plain-HTML outline of a page (heading, summary, sections, links) for
 * crawlers that don't execute JavaScript. React replaces it on load.
 */
function crawlableOutline(rawPathname: string): string {
  const content = ROUTE_CONTENT[normalize(rawPathname)];
  const nav =
    `<nav aria-label="Site"><ul>` +
    NAV_LINKS.map(([href, label]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("") +
    `</ul></nav>`;
  if (!content && /^\/blog\/[^/]+$/.test(normalize(rawPathname))) {
    return `${nav}<main><p><a href="/blog">More articles on the Nyxgen IT blog</a></p></main>`;
  }
  if (!content) {
    return `${nav}<main><h1>Page not found</h1><p>The page you're looking for doesn't exist or has moved.</p></main>`;
  }
  const sections = content.sections
    .map(
      (s) =>
        `<section><h2>${escapeHtml(s.h)}</h2>` +
        (s.items.length ? `<ul>${s.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>` : "") +
        `</section>`,
    )
    .join("");
  const links = content.links.length
    ? `<ul>${content.links.map(([href, label]) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("")}</ul>`
    : "";
  return `${nav}<main><h1>${escapeHtml(content.h1)}</h1><p>${escapeHtml(content.lede || content.description)}</p>${sections}${links}</main>`;
}

/** `page` replaces the title and description, e.g. a blog post's own, so shared links preview it. */
export function injectRouteMeta(htmlTemplate: string, rawPathname: string, page?: { title: string; description: string }): string {
  const meta = { ...resolveRouteMeta(rawPathname), ...page };
  const fullTitle = escapeHtml(formatPageTitle(meta.title));
  const description = escapeHtml(meta.description);
  const url = escapeHtml(canonicalUrl(meta.path));
  const ogType = meta.type ?? "website";
  const robots = meta.noIndex ? "noindex, nofollow" : "index, follow";

  // Function replacements: "$$", "$&" or "$'" in a CMS title must stay plain text, not replace() codes.
  return htmlTemplate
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
    .replace('<div id="root">', () => `<div id="root">${crawlableOutline(rawPathname)}`);
}
