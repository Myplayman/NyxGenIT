import { Link, useParams } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { LOCATION_PAGES } from "@/lib/locations";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, PageContact } from "@/components/nyx/Sections";
import NotFound from "@/pages/not-found";

const row = "group flex items-center justify-between gap-4 py-4 font-medium";
const arrow = "h-4 w-4 shrink-0 opacity-50 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

/** /locations/<slug>: one footer "Locations we serve" phrase, titled with its full name. */
export default function LocationPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const p = LOCATION_PAGES.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const path = `/locations/${p.slug}`;
  const intro = `Looking for a ${p.service.label.toLowerCase()} in ${p.loc}? NyxGen IT works with businesses in ${p.loc} to win more customers online.`;
  const others = LOCATION_PAGES.filter((x) => x.loc === p.loc && x.slug !== p.slug);

  return (
    <div className="min-h-screen bg-black text-foreground" style={{ ["--chapter" as string]: "#ff671e" }}>
      <SeoHead
        title={p.name}
        description={intro}
        path={path}
        breadcrumbName={p.name}
        jsonLd={serviceJsonLd({ name: p.name, description: intro, path, serviceType: p.service.label })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero eyebrow={`Locations / ${p.loc}`} title={p.name} subtitle={intro} scrollLabel="More in this city" />

        <Chapter id="related" n="01" label={p.loc} title={["More in", { text: `${p.loc}.`, className: "text-foreground/62" }]} layout="stack" size="md">
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {[{ slug: "", name: "See what's included", href: p.service.href }, ...others.map((x) => ({ ...x, href: `/locations/${x.slug}` }))].map((x) => (
              <li key={x.href} className="border-t border-[hsl(var(--foreground)/0.14)]">
                <Link href={x.href} className={row}>
                  <span className="nyx-link">{x.name}</span>
                  <ArrowUpRight className={arrow} />
                </Link>
              </li>
            ))}
          </ul>
        </Chapter>

        <PageContact n="02" title={`Grow your business in ${p.loc}`} subtitle="Tell us about your business and goals. We'll reply with a plan and a price." />
      </main>
      <Footer />
    </div>
  );
}
