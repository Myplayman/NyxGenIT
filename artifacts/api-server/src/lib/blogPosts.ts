const cmsUrl = () => process.env["CMS_URL"] ?? process.env["VITE_CMS_URL"];
const TTL_MS = 60_000;

export type PostMeta = {
  slug: string;
  title: string;
  titleAccent: string | null;
  excerpt: string;
  publishedOn?: string | null;
  content?: { document: unknown };
};
let cache: { at: number; posts: Map<string, PostMeta> | null } | null = null;
let refreshing: Promise<void> | null = null;

async function refresh(): Promise<void> {
  // 3s, not 8s: page requests wait on this.
  const { status, json } = await handleBlog(undefined, 3_000, true);
  const list = status === 200 ? (json as { blogPosts?: PostMeta[] }).blogPosts : undefined;
  // On failure keep the last good list (or remember "unknown") until the next TTL, so an outage doesn't add a 3s wait to every request.
  cache = { at: Date.now(), posts: list ? new Map(list.map((p) => [p.slug, p])) : (cache?.posts ?? null) };
}

/**
 * The published blog post with this slug (for the page title), or null when there is none.
 * Returns undefined when the CMS is not configured or has never answered, so the caller keeps
 * the page (status 200) rather than turning a CMS outage into 404s.
 */
export async function publishedPost(slug: string): Promise<PostMeta | null | undefined> {
  const posts = await publishedPosts();
  return posts ? (posts.get(slug) ?? null) : undefined;
}

/** Every published post with its text, newest first, or undefined when the CMS has never answered. */
export async function publishedPosts(): Promise<Map<string, PostMeta> | undefined> {
  if (!cmsUrl()) return undefined;
  if (!cache || Date.now() - cache.at > TTL_MS) {
    // Requests arriving together share one CMS call.
    refreshing ??= refresh().finally(() => (refreshing = null));
    await refreshing;
  }
  return cache?.posts ?? undefined;
}

const FIELDS = "slug category issue title titleAccent excerpt author readTime publishedOn status";
const list = (fields: string) => `{ blogPosts(where: { status: { equals: "published" } }, orderBy: { publishedOn: desc }) { ${fields} } }`;
const ONE = `query ($slug: String!) { blogPost(where: { slug: $slug }) { ${FIELDS} content { document } } }`;

/**
 * GET /api/blog (all published posts) and /api/blog/:slug (one post, or null).
 * The server asks the CMS, so the blog works on any domain the site runs on
 * (the CMS only answers browsers on nyxgenit.com) and the CDN can cache it.
 */
export async function handleBlog(slug?: string, timeoutMs = 8_000, withText = false): Promise<{ status: number; json: unknown }> {
  if (!cmsUrl()) return { status: 503, json: { error: "cms_not_configured" } };
  try {
    const res = await fetch(`${cmsUrl()}/api/graphql`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(slug ? { query: ONE, variables: { slug } } : { query: list(withText ? `${FIELDS} content { document }` : FIELDS) }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const body = (await res.json()) as { data?: { blogPost?: { status: string } | null }; errors?: unknown[] };
    if (!res.ok || body.errors?.length || !body.data) throw new Error(`CMS answered ${res.status}`);
    // Drafts stay private even when someone guesses the slug.
    if (slug && body.data.blogPost?.status !== "published") return { status: 200, json: { blogPost: null } };
    return { status: 200, json: body.data };
  } catch {
    return { status: 502, json: { error: "cms_unavailable" } };
  }
}
