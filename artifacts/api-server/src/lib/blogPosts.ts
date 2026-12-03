const CMS_URL = process.env["CMS_URL"] ?? process.env["VITE_CMS_URL"];
const TTL_MS = 60_000;
let cache: { at: number; slugs: Set<string> } | null = null;

/**
 * Whether a published blog post has this slug. Returns null when the CMS is not
 * configured or has never answered, so the caller keeps the page (status 200)
 * rather than turning a CMS outage into 404s.
 */
export async function blogPostExists(slug: string): Promise<boolean | null> {
  if (!CMS_URL) return null;
  if (!cache || Date.now() - cache.at > TTL_MS) {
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
      if (cache) cache.at = Date.now(); // keep serving the last good list; retry after the next TTL
    }
  }
  return cache ? cache.slugs.has(slug) : null;
}
