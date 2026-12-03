const CMS_URL = process.env["CMS_URL"] ?? process.env["VITE_CMS_URL"];
const TTL_MS = 60_000;
let cache: { at: number; slugs: Set<string> | null } | null = null;
let refreshing: Promise<void> | null = null;

async function refresh(): Promise<void> {
  try {
    const res = await fetch(`${CMS_URL}/api/graphql`, {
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
  if (!CMS_URL) return null;
  if (!cache || Date.now() - cache.at > TTL_MS) {
    // Requests arriving together share one CMS call.
    refreshing ??= refresh().finally(() => (refreshing = null));
    await refreshing;
  }
  return cache?.slugs ? cache.slugs.has(slug) : null;
}
