import { Link } from "wouter";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { PageContact } from "@/components/nyx/Sections";

export interface BlogArticleFrontMatter {
  slug: string;
  category: string;
  issue: string;
  title: string;
  titleAccent?: string;
  dek: string;
  author: string;
  publishedOn: string;
  readTime: string;
  heroGradient?: string;
}

interface BlogArticleLayoutProps {
  front: BlogArticleFrontMatter;
  children: React.ReactNode;
}

export function BlogArticleLayout({ front, children }: BlogArticleLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-black font-sans text-foreground">
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow={`${front.category} · ${front.issue}`}
          title={front.title}
          titleAccent={front.titleAccent}
          subtitle={front.dek}
          ctaLabel="Talk to the team"
          scrollLabel="Read the article"
        />

        <section className="surface-paper py-20 md:py-28">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10 grid grid-cols-12 gap-x-6 gap-y-10">
            <aside className="col-span-12 lg:col-span-3">
              <div className="lg:sticky lg:top-32 space-y-5">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 nyx-label hover:text-[#ff671e] transition-colors"
                  data-cursor="link"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to the blog
                </Link>
                <dl className="border-t border-black/20 text-sm">
                  <div className="py-3 border-b border-black/20 flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 opacity-78" /> {front.publishedOn}
                  </div>
                  {front.readTime && (
                    <div className="py-3 border-b border-black/20 flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 opacity-78" /> {front.readTime}
                    </div>
                  )}
                  <div className="py-3 border-b border-black/20">
                    By <span className="font-bold">{front.author}</span>
                  </div>
                </dl>
              </div>
            </aside>

            <article className="col-span-12 lg:col-span-8 lg:col-start-5 prose prose-stone max-w-[44rem] prose-headings:tracking-[-0.03em] prose-headings:font-bold prose-h2:text-3xl md:prose-h2:text-4xl prose-h2:leading-[1.02] prose-h2:mt-16 prose-h2:mb-5 prose-h3:text-xl md:prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-3 prose-p:text-[19px] md:prose-p:text-[21px] prose-p:leading-[1.65] prose-a:font-bold prose-a:no-underline hover:prose-a:underline prose-blockquote:not-italic prose-blockquote:font-bold prose-blockquote:text-2xl prose-ul:my-6 prose-li:my-1">
              {children}
            </article>
          </div>
        </section>

        <PageContact n="+" title="Want to talk about this?" subtitle="If something here sounds like your problem, tell us. A senior person will reply within one business day." word="Talk" />
      </main>
      <Footer />
    </div>
  );
}
