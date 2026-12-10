import { Link, useParams } from "wouter";
import { CaseStudyStrip } from "@/components/caseStudies/CaseStudyStrip";
import { ArrowUpRight } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, Steps, PageContact } from "@/components/nyx/Sections";
import { IncludedGrid, LinkGrid } from "@/components/catalog/CatalogBlocks";
import { findIndustry, findService, INDUSTRIES, INDUSTRY_PROCESS } from "@/lib/catalog";
import NotFound from "@/pages/not-found";

const CORE = ["seo-services", "local-seo", "google-ads", "website-design", "social-media-marketing", "online-review-management"];

export default function IndustryPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const ind = findIndustry(slug);
  if (!ind) return <NotFound />;
  const path = `/industries/${ind.slug}`;
  const others = INDUSTRIES.filter((x) => x.slug !== ind.slug).slice(0, 9);
  const services = CORE.map(findService).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="min-h-screen bg-black text-foreground" style={{ ["--chapter" as string]: "#ff671e" }}>
      <SeoHead
        title={ind.name}
        description={ind.intro}
        path={path}
        breadcrumbName={ind.name}
        jsonLd={serviceJsonLd({ name: ind.name, description: ind.intro, path, serviceType: "Digital marketing" })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero eyebrow="Industries" title={ind.name} subtitle={ind.intro} scrollLabel="What's included" />

        <Chapter id="included" n="01" label="What's included" title={["Built for", { text: "your market.", className: "text-foreground/62" }]} intro="Marketing shaped around how your customers search, compare and buy.">
          <IncludedGrid points={ind.points} />
        </Chapter>

        <Chapter id="process" n="02" label="How we work" title={["Four steps,", { text: "no surprises.", className: "text-foreground/62" }]} layout="stack">
          <Steps items={INDUSTRY_PROCESS.map(([title, desc]) => ({ title, desc }))} />
        </Chapter>

        <Chapter id="services" n="03" label="Services we use" title={["Services for", { text: "this industry.", className: "text-foreground/62" }]} layout="stack" size="md">
          <LinkGrid items={services} base="/services" />
        </Chapter>

        <Chapter id="related" n="04" label="Other industries" title={["Other", { text: "industries.", className: "text-foreground/62" }]} layout="stack" size="md">
          <LinkGrid items={others} base="/industries" />
          <Link href="/industries" className="mt-10 inline-flex min-h-11 items-center gap-1 font-bold hover:text-[var(--chapter)] transition-colors">
            All industries <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Chapter>

        <PageContact n="05" title={`Grow your ${ind.name.replace(/ (Marketing|SEO|& SEO|Marketing & SEO)$/i, "").toLowerCase()} business`} subtitle="Tell us about your business and goals. We'll reply with a plan and a price." />
        <CaseStudyStrip path={`/industries/${slug}`} title="Results from real accounts." />
      </main>
      <Footer />
    </div>
  );
}
