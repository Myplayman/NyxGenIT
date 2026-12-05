import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Dialog } from "@/components/shared/Dialog";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, PageContact } from "@/components/nyx/Sections";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Clock, ArrowUpRight } from "lucide-react";
import { keystoneQuery, BLOG_POSTS_QUERY, type BlogPostSummary } from "@/lib/keystone";

function PostRowSkeleton() {
  return (
    <div className="py-10 border-b border-white/15 grid grid-cols-12 gap-6">
      <Skeleton className="col-span-12 md:col-span-3 h-3 w-32" />
      <Skeleton className="col-span-12 md:col-span-6 h-8 w-full" />
      <Skeleton className="col-span-12 md:col-span-3 h-4 w-24" />
    </div>
  );
}

function PostRow({ post }: { post: BlogPostSummary }) {
  const publishedLabel = post.publishedOn
    ? new Date(post.publishedOn).toLocaleDateString("en-AU", { month: "short", year: "numeric" })
    : post.issue ?? "Blog";

  return (
    <li className="group relative border-b border-white/15 overflow-hidden">
      <span
        className="absolute inset-0 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
        style={{ background: "var(--chapter)" }}
        aria-hidden="true"
      />
      <Link
        href={`/blog/${post.slug}`}
        data-cursor="link"
        className="relative grid grid-cols-12 gap-x-6 gap-y-4 py-9 md:py-12 group-hover:text-black transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff671e]"
      >
        <div className="col-span-12 md:col-span-3 nyx-label flex md:flex-col gap-x-4 gap-y-2 opacity-70">
          <span>{post.category}</span>
          <span className="tabular-nums">{publishedLabel}</span>
        </div>
        <div className="col-span-12 md:col-span-6">
          <h3 className="text-[clamp(1.6rem,2.8vw,2.7rem)] leading-[0.98] tracking-[-0.03em] font-bold">
            {post.title}
            {post.titleAccent && <> <span className="opacity-62">{post.titleAccent}</span></>}
          </h3>
          <p className="mt-4 text-[18px] leading-relaxed opacity-70 max-w-xl">{post.excerpt}</p>
        </div>
        <div className="col-span-12 md:col-span-3 flex md:flex-col md:items-end justify-between gap-3 text-sm">
          <div className="md:text-right">
            <div className="font-bold">{post.author}</div>
            {post.readTime && (
              <div className="inline-flex items-center gap-1.5 mt-1 opacity-70">
                <Clock className="h-3 w-3" /> {post.readTime}
              </div>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 font-bold">
            Read article
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </li>
  );
}

export default function BlogPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: () =>
      keystoneQuery<{ blogPosts: BlogPostSummary[] }>(BLOG_POSTS_QUERY),
    staleTime: 5 * 60 * 1000,
  });

  const posts = data?.blogPosts ?? [];
  const [subscribing, setSubscribing] = useState(false);

  return (
    <div className="min-h-screen w-full bg-black font-sans text-foreground">
      <SeoHead
        title="Blog, Digital Marketing, CRM & AI Insights"
        description="Practical articles on digital marketing, SEO, CRM, AI and software from the Nyxgen IT team. One long-form piece a month."
        path="/blog"
      jsonLd={webPageJsonLd({ path: "/blog", name: "Blog, Digital Marketing, CRM & AI Insights", description: "Practical articles on digital marketing, SEO, CRM, AI and software from the Nyxgen IT team. One long-form piece a month.", type: "CollectionPage" })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Blog"
          title="The Nyxgen IT Blog."
          titleAccent="Practice in plain English."
          subtitle="Long-form notes on what we're building and the patterns we see across CRM, AI and growth. One issue a month."
          ctaLabel="Subscribe to the blog"
          onCta={() => setSubscribing(true)}
          scrollLabel="Read the issues"
        />

        <Chapter
          id="issues"
          n="01"
          label="Issues"
          title={["Considered pieces, ", { text: "one a month.", className: "text-foreground/62" }]}
          intro="Fewer, better articles."
        >
          {error && (
            <p className="text-foreground/70 py-12">
              Couldn't load articles right now, please try again shortly.
            </p>
          )}

          {isLoading && (
            <div className="border-t border-white/15">
              {Array.from({ length: 3 }).map((_, i) => (
                <PostRowSkeleton key={i} />
              ))}
            </div>
          )}

          {!isLoading && !error && posts.length === 0 && (
            <p className="text-foreground/70 py-12 border-t border-white/15">
              First issue coming soon, subscribe below to be notified.
            </p>
          )}

          {!isLoading && posts.length > 0 && (
            <ul className="border-t border-white/15">
              {posts.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </ul>
          )}
        </Chapter>

        <Chapter
          id="subscribe"
          n="02"
          label="Subscribe"
          title={["Get the blog", { text: "in your inbox.", className: "opacity-60" }]}
          intro="One issue a month, written by the people doing the work. No sales sequences."
          surface="accent"
          layout="sticky"
        >
          <div className="max-w-xl">
            <NewsletterSignup />
            <div className="mt-6 text-xs opacity-70">
              We treat your email the way we'd want ours treated.{" "}
              <a href="/privacy-policy" className="underline">Privacy policy</a>.
            </div>
          </div>
        </Chapter>

        <PageContact n="03" title="Have a topic you want us to cover?" subtitle="Tell us what you're wrestling with, it might become the next issue." word="Ideas" />
      </main>
      <Footer />
      {/* × button, a click outside and Esc all close it (shared Dialog). */}
      <Dialog open={subscribing} onClose={() => setSubscribing(false)} labelledBy="subscribe-popup-title" className="max-w-lg">
        <div className="p-6 pt-8 sm:p-8">
          <h2 id="subscribe-popup-title" className="pr-12 font-display text-[1.75rem] font-extrabold uppercase leading-none">
            Get the blog <span className="text-white/60">in your inbox.</span>
          </h2>
          <p className="mt-3 text-[0.9375rem] text-white/70">One issue a month, written by the people doing the work. No sales sequences.</p>
          <NewsletterSignup variant="inline" className="mt-6" />
          <p className="mt-5 text-xs text-white/60">
            We treat your email the way we'd want ours treated. <a href="/privacy-policy" className="underline">Privacy policy</a>.
          </p>
        </div>
      </Dialog>
    </div>
  );
}
