import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { webPageJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, PageContact } from "@/components/nyx/Sections";
import { INDUSTRIES } from "@/lib/catalog";

const TITLE = "Industries We Serve";
const DESC = "Marketing, SEO and websites for dental, legal, real estate, SaaS, e-commerce, home services, hospitality and more.";

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-black text-foreground" style={{ ["--chapter" as string]: "#ff671e" }}>
      <SeoHead title={TITLE} description={DESC} path="/industries" jsonLd={webPageJsonLd({ path: "/industries", name: TITLE, description: DESC, type: "CollectionPage" })} />
      <Navbar />
      <main id="main">
        <ServiceHero eyebrow="Industries" title="Industries" titleAccent="we serve." subtitle={DESC} scrollLabel="See every industry" />
        <Chapter id="all" n="01" label={`${INDUSTRIES.length} industries`} title={["Marketing built", { text: "for your market.", className: "text-foreground/62" }]} layout="stack" size="md">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {INDUSTRIES.map((it) => (
              <li key={it.slug} className="border-t border-[hsl(var(--foreground)/0.14)]">
                <Link href={`/industries/${it.slug}`} className="group block py-6">
                  <span className="flex items-center justify-between gap-4 text-[19px] font-bold tracking-[-0.01em]">
                    <span className="nyx-link">{it.name}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition group-hover:opacity-100" />
                  </span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-foreground/60">{it.intro}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Chapter>
        <PageContact n="02" title="Don't see your industry?" subtitle="We work across many more markets. Tell us about yours." />
      </main>
      <Footer />
    </div>
  );
}
