import { useRef, type CSSProperties } from "react";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SplitReveal } from "@/components/nyx/Type";
import { Chapter, KeyList } from "@/components/nyx/Sections";
import { AuditGate } from "@/components/shared/SeoAuditPopup";
import { AuditForm, AuditProgress, Report, useSeoAudit } from "@/components/shared/SeoAuditTool";

export default function SeoAuditPage() {
  const resultRef = useRef<HTMLDivElement>(null);
  const audit = useSeoAudit(() => setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120));
  const { busy, step, result } = audit;

  function reset() {
    audit.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-black text-foreground">
      <SeoHead
        title="Free SEO Audit Tool, Check Your Website Instantly"
        description="Free instant SEO audit: 38 checks across on-page SEO, usability, performance, social, security and local SEO, graded A+ to F with a prioritised fix list."
        path="/seo-audit"
      jsonLd={webPageJsonLd({ path: "/seo-audit", name: "Free SEO Audit Tool, Check Your Website Instantly", description: "Free instant SEO audit: 38 checks across on-page SEO, usability, performance, social, security and local SEO, graded A+ to F with a prioritised fix list.", type: "WebPage" })}
      />
      <Navbar />
      <main id="main">
        <section className="relative bg-black text-foreground pt-28 md:pt-36 pb-14 md:pb-20">
          <div className="nyx-wrap">
            <div className="nyx-label nyx-muted flex items-center gap-2.5 border-b border-white/10 pb-4 nyx-load">
              <span className="h-1.5 w-1.5 bg-[var(--orange)]" aria-hidden="true" />
              Free tool · About 20 seconds
            </div>
            <SplitReveal
              as="h1"
              trigger="load"
              delay={0.12}
              className="mt-12 md:mt-16 nyx-display-lg max-w-[16ch]"
              lines={["Is your website", { text: "costing you leads?", className: "text-foreground/60" }]}
            />
            <p className="mt-8 nyx-lede nyx-muted max-w-[38rem] nyx-load" style={{ ["--d" as string]: 400 } as CSSProperties}>
              Enter your address for a graded SEO report: 38 checks across six categories, with the fixes ranked by impact.
            </p>
            <div className="mt-10 max-w-3xl nyx-load" style={{ ["--d" as string]: 500 } as CSSProperties}>
              <AuditGate><AuditForm audit={audit} /></AuditGate>
            </div>
          </div>
        </section>

        <section ref={resultRef} className="bg-black scroll-mt-24" aria-live="polite">
          <div className="nyx-wrap">
            {busy && (
              <div className="max-w-3xl pb-20 nyx-page">
                <AuditProgress step={step} />
              </div>
            )}
            {!busy && result && (
              <div className="pb-20">
                <Report r={result} onReset={reset} />
              </div>
            )}
          </div>
        </section>

        <Chapter
          n="01"
          label="What we check"
          surface="paper"
          layout="sticky"
          title={["Six categories.", { text: "38 checks.", className: "text-foreground/60" }]}
          intro="Each audit reads your live page as a search engine would, then grades it and ranks the fixes."
        >
          <KeyList
            items={[
              { k: "On-page SEO", v: "Title, meta description, headings, content depth, keywords, image alt text, canonical, indexability, internal links." },
              { k: "Usability", v: "Mobile viewport, favicon, iframes, exposed emails, lazy-loaded images." },
              { k: "Performance", v: "Response time, page weight, compression, caching, file count, modern image formats, optional Google PageSpeed." },
              { k: "Social", v: "Open Graph, Twitter / X cards and linked social profiles." },
              { k: "Technology & security", v: "HTTPS, robots.txt, sitemap, analytics, security headers, structured data, server-rendered content." },
              { k: "Local SEO", v: "Phone number, contact route, address and LocalBusiness schema." },
            ]}
          />
        </Chapter>
      </main>
      <Footer />
    </div>
  );
}
