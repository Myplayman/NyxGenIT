import type { PostMeta } from "./blogPosts";
import { escapeHtml } from "./escapeHtml";

const SITE_URL = "https://nyxgenit.com";
type Node = { type?: string; level?: number; href?: string; text?: string; children?: Node[] };
const TAGS: Record<string, string> = {
  paragraph: "p", blockquote: "blockquote", code: "pre",
  "unordered-list": "ul", "ordered-list": "ol", "list-item": "li",
};

/** A Keystone document as plain HTML. Unknown blocks keep their text. */
function render(node: Node): string {
  if (typeof node.text === "string") return escapeHtml(node.text);
  const inner = (node.children ?? []).map(render).join("");
  if (node.type === "link") return /^(https?:|mailto:|tel:|\/)/i.test(node.href ?? "") ? `<a href="${escapeHtml(node.href!)}">${inner}</a>` : inner;
  if (!inner) return "";
  // The post's title is the page's h1.
  const tag = node.type === "heading" ? `h${Math.min(6, Math.max(2, Number(node.level) || 2))}` : TAGS[node.type ?? ""];
  return tag ? `<${tag}>${inner}</${tag}>` : inner;
}

export const postTitle = (p: PostMeta) => [p.title, p.titleAccent].filter(Boolean).join(" ");
const postUrl = (p: PostMeta) => `${SITE_URL}/blog/${encodeURIComponent(p.slug)}`;

/** Title, description, text and schema of one article, for injectRouteMeta. */
export function postPage(p: PostMeta) {
  const title = postTitle(p);
  const doc = p.content?.document;
  return {
    title,
    description: p.excerpt,
    html: `<article><h1>${escapeHtml(title)}</h1><p>${escapeHtml(p.excerpt)}</p>${Array.isArray(doc) ? doc.map(render).join("") : ""}</article>`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description: p.excerpt,
      ...(p.publishedOn ? { datePublished: p.publishedOn } : {}),
      url: postUrl(p),
      mainEntityOfPage: postUrl(p),
      image: `${SITE_URL}/opengraph.jpg?v=3`,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  };
}

/** The list of articles on /blog. */
export const postList = (posts: PostMeta[]) =>
  posts.length
    ? `<ul>${posts.map((p) => `<li><h3><a href="/blog/${encodeURIComponent(p.slug)}">${escapeHtml(postTitle(p))}</a></h3><p>${escapeHtml(p.excerpt)}</p></li>`).join("")}</ul>`
    : "";

export const postSitemap = (posts: PostMeta[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  posts.map((p) => `  <url><loc>${escapeHtml(postUrl(p))}</loc>${p.publishedOn ? `<lastmod>${escapeHtml(p.publishedOn.slice(0, 10))}</lastmod>` : ""}</url>\n`).join("") +
  `</urlset>\n`;
