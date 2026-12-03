// localhost only while developing: in a production bundle it would point at each visitor's own computer.
const CMS_URL = (import.meta.env.VITE_CMS_URL as string | undefined) ?? (import.meta.env.DEV ? 'http://localhost:3001' : '')

export async function keystoneQuery<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const res = await fetch(`${CMS_URL}/api/graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  if (!res.ok) throw new Error(`CMS request failed: ${res.status}`)
  const json = await res.json()
  if (json.errors?.length) throw new Error(json.errors[0].message)
  return json.data as T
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

// ─── Queries ─────────────────────────────────────────────────────────────────

export const BLOG_POSTS_QUERY = /* GraphQL */ `
  query PublishedPosts {
    blogPosts(
      where: { status: { equals: "published" } }
      orderBy: { publishedOn: desc }
    ) {
      slug
      category
      issue
      title
      titleAccent
      excerpt
      author
      readTime
      publishedOn
      status
    }
  }
`

export const BLOG_POST_QUERY = /* GraphQL */ `
  query BlogPost($slug: String!) {
    blogPost(where: { slug: $slug }) {
      slug
      category
      issue
      title
      titleAccent
      excerpt
      author
      readTime
      publishedOn
      status
      content {
        document
      }
    }
  }
`
