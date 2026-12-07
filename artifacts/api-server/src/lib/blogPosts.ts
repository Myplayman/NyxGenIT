const cmsUrl = () => process.env["CMS_URL"] ?? process.env["VITE_CMS_URL"];
const TTL_MS = 60_000;
let cache: { at: number; slugs: Set<string> | null } | null = null;
let refreshing: Promise<void> | null = null;

async function refresh(): Promise<void> {
  try {
    const res = await fetch(`${cmsUrl()}/api/graphql`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: '{ blogPosts(where: { status: { equals: "published" } }) { slug } }' }),
      signal: AbortSignal.timeout(3_000),
    });
    const json = (await res.json()) as { data?: { blogPosts?: { slug: string }[] } };
    if (!json.data?.blogPosts) throw new Error("CMS returned no posts");
    cache = { at: Date.now(), slugs: new Set(json.data.blogPosts.map((p) => p.slug)) };
  } catch {
    // Keep the last good list (or remember "unknown") until the next TTL, so an outage doesn't add a 3s wait to every request.
    cache = { at: Date.now(), slugs: cache?.slugs ?? null };
  }
}

/**
 * Whether a published blog post has this slug. Returns null when the CMS is not
 * configured or has never answered, so the caller keeps the page (status 200)
 * rather than turning a CMS outage into 404s.
 */
export async function blogPostExists(slug: string): Promise<boolean | null> {
  if (!cmsUrl()) return null;
  if (!cache || Date.now() - cache.at > TTL_MS) {
    // Requests arriving together share one CMS call.
    refreshing ??= refresh().finally(() => (refreshing = null));
    await refreshing;
  }
  return cache?.slugs ? cache.slugs.has(slug) : null;
}

const FIELDS = "slug category issue title titleAccent excerpt author readTime publishedOn status";
const LIST = `{ blogPosts(where: { status: { equals: "published" } }, orderBy: { publishedOn: desc }) { ${FIELDS} } }`;
const ONE = `query ($slug: String!) { blogPost(where: { slug: $slug }) { ${FIELDS} content { document } } }`;

/**
 * GET /api/blog (all published posts) and /api/blog/:slug (one post, or null).
 * The server asks the CMS, so the blog works on any domain the site runs on
 * (the CMS only answers browsers on nyxgenit.com) and the CDN can cache it.
 */
export async function handleBlog(slug?: string): Promise<{ status: number; json: unknown }> {
  if (!cmsUrl()) return { status: 503, json: { error: "cms_not_configured" } };
  try {
    const res = await fetch(`${cmsUrl()}/api/graphql`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(slug ? { query: ONE, variables: { slug } } : { query: LIST }),
      signal: AbortSignal.timeout(8_000),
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
