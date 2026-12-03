import { useRoute, Redirect } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { DocumentRenderer } from "@keystone-6/document-renderer";
import { SeoHead } from "@/components/shared/SeoHead";
import { BlogArticleLayout } from "@/components/shared/BlogArticleLayout";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";
import { keystoneQuery, BLOG_POST_QUERY, type BlogPostFull } from "@/lib/keystone";

function ArticleSkeleton() {
  return (
    <div className="min-h-screen w-full bg-black">
      <Navbar />
      <div className="h-64 bg-muted animate-pulse" />
      <div className="container mx-auto px-4 py-20 max-w-3xl space-y-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      <Footer />
    </div>
  );
}

export default function BlogArticlePage() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug ?? "";

  const { data, isLoading, error } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: () =>
      keystoneQuery<{ blogPost: BlogPostFull | null }>(BLOG_POST_QUERY, { slug }),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) return <ArticleSkeleton />;

  if (error || !data?.blogPost) return <Redirect to="/not-found" />;

  const post = data.blogPost;

  const publishedLabel = post.publishedOn
    ? new Date(post.publishedOn).toLocaleDateString("en-AU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Nyxgen IT";

  return (
    <>
      <SeoHead
        title={`${post.title}${post.titleAccent ? ` ${post.titleAccent}` : ""}`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
      />
      <BlogArticleLayout
        front={{
          slug: post.slug,
          category: post.category,
          issue: post.issue ?? "",
          title: post.title,
          titleAccent: post.titleAccent ?? undefined,
          dek: post.excerpt,
          author: post.author,
          publishedOn: publishedLabel,
          readTime: post.readTime ?? "",
        }}
      >
        <DocumentRenderer document={post.content.document as any} />
      </BlogArticleLayout>
    </>
  );
}
