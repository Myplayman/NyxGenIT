import { Link, useParams } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { SERVICES } from "@/lib/brand";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, PageContact } from "@/components/nyx/Sections";
import { MARKETS } from "@/components/home/Markets";
import NotFound from "@/pages/not-found";

const row = "group flex items-center justify-between gap-4 py-4 font-medium";
const arrow = "h-4 w-4 shrink-0 opacity-50 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

/** /markets/<slug>: what NyxGen offers businesses in one region, opened from the home page's market cards. */
export default function MarketPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const m = MARKETS.find((x) => x.slug === slug);
  if (!m) return <NotFound />;
  const path = `/markets/${m.slug}`;
  const title = `Digital growth for businesses in ${m.region}`;

  return (
    <div className="min-h-screen bg-black text-foreground" style={{ ["--chapter" as string]: "#ff671e" }}>
      <SeoHead
        title={title}
        description={m.intro}
        path={path}
        breadcrumbName={m.name}
        jsonLd={serviceJsonLd({ name: title, description: m.intro, path, serviceType: "Digital marketing" })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero eyebrow={`Markets / ${m.name}`} title={m.name} subtitle={m.intro} scrollLabel="What we offer" />

        <Chapter id="included" n="01" label="What we offer" title={["Six services,", { text: "quality team.", className: "text-foreground/62" }]} layout="stack" size="md">
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.key} className="border-t border-[hsl(var(--foreground)/0.14)]">
                <Link href={s.href} className={row}>
                  <span>
                    <span className="nyx-link block">{s.label}</span>
                    <span className="mt-1 block text-[0.875rem] font-normal text-foreground/60">{s.desc}</span>
                  </span>
                  <ArrowUpRight className={arrow} />
                </Link>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="related" n="02" label="Other markets" title={["Other", { text: "markets.", className: "text-foreground/62" }]} layout="stack" size="md">
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETS.filter((x) => x.slug !== m.slug).map((x) => (
              <li key={x.slug} className="border-t border-[hsl(var(--foreground)/0.14)]">
                <Link href={`/markets/${x.slug}`} className={row}>
                  <span className="nyx-link">{x.name}</span>
                  <ArrowUpRight className={arrow} />
                </Link>
              </li>
            ))}
          </ul>
        </Chapter>

        <PageContact n="03" title={`Grow your business in ${m.name}`} subtitle="Tell us about your business and goals. We'll reply with a plan and a price." />
      </main>
      <Footer />
    </div>
  );
}
