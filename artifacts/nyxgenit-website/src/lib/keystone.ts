/** Blog posts come from the site's own server (/api/blog), which asks the CMS. */
export async function blogApi<T>(path = ''): Promise<T> {
  const res = await fetch(`/api/blog${path}`)
  if (!res.ok) throw new Error(`Blog request failed: ${res.status}`)
  return res.json() as Promise<T>
}

// ─── Shared types ────────────────────────────────────────────────────────────

export interface BlogPostSummary {
  slug: string
  category: string
  issue: string | null
  title: string
  titleAccent: string | null
  excerpt: string
  author: string
  readTime: string | null
  publishedOn: string | null
  status: 'draft' | 'published'
}

export interface BlogPostFull extends BlogPostSummary {
  content: { document: unknown }
}
