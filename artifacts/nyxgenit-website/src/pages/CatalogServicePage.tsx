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
import { Process } from "@/components/home/Process";
import { findService, INDUSTRIES } from "@/lib/catalog";
import NotFound from "@/pages/not-found";

export default function CatalogServicePage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const svc = findService(slug);
  if (!svc) return <NotFound />;
  const cat = svc.category;
  const path = `/services/${svc.slug}`;
  const related = cat.items.filter((x) => x.slug !== svc.slug).slice(0, 9);

  return (
    <div className="min-h-screen bg-black text-foreground" style={{ ["--chapter" as string]: cat.color }}>
      <SeoHead
        title={svc.name}
        description={svc.intro}
        path={path}
        breadcrumbName={svc.name}
        jsonLd={serviceJsonLd({ name: svc.name, description: svc.intro, path, serviceType: cat.label })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero eyebrow={cat.label} title={svc.name} subtitle={svc.intro} scrollLabel="What's included" />

        <Chapter
          id="included"
          n="01"
          label="What's included"
          title={[svc.name, { text: "what you get.", className: "text-foreground/62" }]}
          intro={cat.blurb}
        >
          <IncludedGrid points={svc.points} />
          <p className="mt-10 text-[17px] text-foreground/70 max-w-2xl">
            Part of our{" "}
            <Link href={cat.hub.href} className="nyx-link text-foreground font-bold">{cat.hub.label}</Link>{" "}
            service. Scope and pricing are agreed in writing before work starts.
          </p>
        </Chapter>

        {svc.slug === "lead-generation" ? (
          <Process />
        ) : (
          <Chapter id="process" n="02" label="How we work" title={["Four steps,", { text: "no surprises.", className: "text-foreground/62" }]} layout="stack">
            <Steps items={cat.process.map(([title, desc]) => ({ title, desc }))} />
          </Chapter>
        )}

        <Chapter id="related" n="03" label={`More ${cat.label}`} title={["Related", { text: "services.", className: "text-foreground/62" }]} layout="stack" size="md">
          <LinkGrid items={related} base="/services" />
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            <Link href={cat.hub.href} className="inline-flex items-center gap-1 font-bold hover:text-[var(--chapter)] transition-colors">
              {cat.hub.label} overview <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="inline-flex items-center gap-1 font-bold hover:text-[var(--chapter)] transition-colors">
              All services <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/industries" className="inline-flex items-center gap-1 font-bold hover:text-[var(--chapter)] transition-colors">
              Industries we serve ({INDUSTRIES.length}) <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Chapter>

        <PageContact n="04" title={`Talk to us about ${svc.name}`} subtitle="Tell us where you are and what you need. We'll reply with a plan and a price." />
        <CaseStudyStrip path={`/services/${slug}`} title="Results from real accounts." />
      </main>
      <Footer />
    </div>
  );
}
