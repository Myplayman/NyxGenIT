import { useRef, type CSSProperties } from "react";
import { Link, useParams } from "wouter";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { LOCATION_PAGES } from "@/lib/locations";
import { findService, INDUSTRIES } from "@/lib/catalog";
import { CONTACT, REVIEW_PLATFORMS } from "@/lib/brand";
import { CASE_STUDY_LIST, caseStudiesFor } from "@/lib/caseStudies";
import { openBooking, openSeoAudit } from "@/lib/popups";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { SplitReveal, SectionIndex } from "@/components/nyx/Type";
import { Chapter, StatBand, Steps } from "@/components/nyx/Sections";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { CaseStudyStrip } from "@/components/caseStudies/CaseStudyStrip";
import { AuditGate } from "@/components/shared/SeoAuditPopup";
import { AuditForm, AuditProgress, Report, useSeoAudit } from "@/components/shared/SeoAuditTool";
import NotFound from "@/pages/not-found";

const d = (ms: number) => ({ ["--d" as string]: ms }) as CSSProperties;
const WHATSAPP = `https://wa.me/${CONTACT.phoneIndia.href.replace(/\D/g, "")}`;
const line = "hsl(var(--foreground) / 0.16)";

/**
 * /<slug>: one footer "Locations we serve" phrase. Section order follows the location page brief:
 * hero with audit form, stats, services, process, local focus, proof, FAQ, closing call to action.
 */
export default function LocationPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const resultRef = useRef<HTMLDivElement>(null);
  const audit = useSeoAudit(() => setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120));
  const p = LOCATION_PAGES.find((x) => x.slug === slug);
  if (!p) return <NotFound />;

  const { loc, service } = p;
  const path = `/${p.slug}`;
  const label = service.label;
  const isAds = service.href === "/services/google-ads";
  const intro = `Looking for a ${label.toLowerCase()} in ${loc}? NyxGen IT works with businesses in ${loc} to win more customers online.`;
  const services = service.slugs.map(findService).filter((x) => x !== undefined);
  const process = services[0]?.category.process ?? [];
  const others = LOCATION_PAGES.filter((x) => x.group === p.group && x.slug !== p.slug);
  const google = REVIEW_PLATFORMS.find((r) => r.name === "Google");
  const clutch = REVIEW_PLATFORMS.find((r) => r.name === "Clutch");
  const stats = [
    ...(google ? [{ value: `${google.rating}/5`, label: "Google rating" }] : []),
    ...(clutch ? [{ value: `${clutch.rating}/5`, label: "Clutch rating" }] : []),
    { value: String(INDUSTRIES.length), label: "Industries served" },
    { value: String(CASE_STUDY_LIST.length), label: "Published case studies" },
  ];
  const faqs: FAQItem[] = [
    {
      q: `How long does it take to see results in ${loc}?`,
      a: isAds
        ? "Paid campaigns usually show a clear signal within 2 to 4 weeks. You get an honest forecast after the audit."
        : "Technical fixes and Google Business Profile changes can move things within weeks. Competitive rankings usually build over 4 to 6 months. You get an honest forecast after the audit.",
    },
    {
      q: `How much does a ${label.toLowerCase()} in ${loc} cost?`,
      a: `It depends on your website, your competition and your goals. After a free audit we send a fixed monthly quote.${isAds ? " Ad spend is paid directly to Google and never marked up." : ""}`,
    },
    {
      q: "Do you do local SEO and Google Business Profile?",
      a: "Yes. Google Business Profile optimisation, local citations, location pages and review management are part of our local SEO work.",
    },
    {
      q: "Will I see reports?",
      a: isAds
        ? "Yes. Spend, cost per lead and revenue, reported plainly every month."
        : "Yes. Rankings, traffic and leads in one dashboard, with a monthly review call.",
    },
    {
      q: `Do you work with businesses outside ${loc}?`,
      a: "Yes. We are based in Mohali and work with clients across India and worldwide.",
    },
  ];
  // shortcut: "Tricity" alone is ambiguous on the map, so point it at Chandigarh. Add more aliases if other names misplace.
  const mapQuery = encodeURIComponent(`${loc === "Tricity" ? "Chandigarh" : loc}, ${p.country === "India" ? "India" : "USA"}`);

  return (
    <div className="min-h-screen bg-black text-foreground" style={{ ["--chapter" as string]: "#ff671e" }}>
      <SeoHead
        title={p.name}
        description={intro}
        path={path}
        breadcrumbName={p.name}
        jsonLd={[
          serviceJsonLd({ name: p.name, description: intro, path, serviceType: label }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <Navbar />
      <main id="main">
        {/* Hero: headline and calls to action on the left, the free audit form on the right, stats underneath. */}
        <section className="relative bg-black pt-28 md:pt-36 pb-12 md:pb-16">
          <div className="nyx-wrap">
            <div className="nyx-label nyx-muted flex items-center gap-2.5 border-b border-white/10 pb-4 nyx-load" style={d(80)}>
              <span className="h-1.5 w-1.5 bg-[var(--orange)]" aria-hidden="true" />
              {label} · {loc}
            </div>

            <div className="mt-12 md:mt-16 grid grid-cols-12 gap-x-6 gap-y-12 items-start">
              <div className="col-span-12 lg:col-span-7">
                <SplitReveal
                  as="h1"
                  trigger="load"
                  delay={0.12}
                  className="nyx-display-lg max-w-[16ch]"
                  lines={[`${label} in`, { text: `${loc}.`, className: "text-foreground/60" }]}
                />
                <p className="mt-8 nyx-lede nyx-muted max-w-[34rem] nyx-load nyx-load-solid" style={d(420)}>
                  {intro}
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 nyx-load" style={d(520)}>
                  <Button variant="primary" size="xl" onClick={openSeoAudit}>
                    Get a free audit
                    <ArrowUpRight />
                  </Button>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 font-medium">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span className="nyx-ulink">WhatsApp us</span>
                  </a>
                </div>
                <p className="mt-6 nyx-label nyx-muted nyx-load" style={d(600)}>
                  We reply within one business day
                </p>
              </div>

              <div className="col-span-12 lg:col-span-5 nyx-load" style={d(560)}>
                <div className="nyx-panel p-6 sm:p-8">
                  <h2 className="nyx-label nyx-muted flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 bg-[var(--orange)]" aria-hidden="true" />
                    Free website audit
                  </h2>
                  <div className="mt-6">
                    <AuditGate>
                      <AuditForm audit={audit} />
                    </AuditGate>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 md:mt-20 nyx-load" style={d(640)}>
              <StatBand items={stats} />
            </div>
          </div>
        </section>

        {(audit.busy || audit.result) && (
          <section ref={resultRef} className="bg-black scroll-mt-24" aria-live="polite">
            <div className="nyx-wrap pb-20">
              {audit.busy ? <AuditProgress step={audit.step} /> : audit.result && <Report r={audit.result} onReset={audit.reset} />}
            </div>
          </section>
        )}

        <Chapter
          id="services"
          n="01"
          label="What we do"
          title={["Services for", { text: `${loc} businesses.`, className: "text-foreground/62" }]}
          intro="Each service has its own page with what's included."
          size="md"
        >
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
            {services.map((s) => (
              <li key={s.slug} className="border-t" style={{ borderColor: line }}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col gap-3 py-7">
                  <span className="flex items-center justify-between gap-4">
                    <span className="nyx-h3 nyx-link">{s.name}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                  <span className="nyx-body nyx-muted">{s.intro}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Chapter>

        {process.length > 0 && (
          <Chapter
            id="process"
            n="02"
            label="How we work"
            title={["A clear process,", { text: "reports you can read.", className: "text-foreground/62" }]}
            size="md"
            surface="paper"
          >
            <Steps items={process.map(([title, desc]) => ({ title, desc }))} />
          </Chapter>
        )}

        {/* Local focus: copy on the left, service-area map on the right. */}
        <section id="local" aria-labelledby="local-title" className="relative nyx-section scroll-mt-20 bg-black border-t border-white/10">
          <div className="nyx-wrap grid grid-cols-12 gap-x-6 gap-y-12 items-center">
            <div className="col-span-12 lg:col-span-6">
              <SectionIndex n="03">Local focus</SectionIndex>
              <SplitReveal id="local-title" className="mt-6 md:mt-8 nyx-display-md max-w-[16ch]" lines={["Built for how", { text: `${loc} searches.`, className: "text-foreground/62" }]} />
              <div data-reveal="up" className="mt-6 space-y-4 nyx-lede nyx-muted max-w-[34rem]">
                <p>
                  Customers in {loc} search for "{label.toLowerCase()} near me" and "{label.toLowerCase()} in {loc}" when they are ready to buy. We make sure your business is the one they find, on Google Search, Google Maps and AI answers.
                </p>
                <p>We work from Mohali, so we know the local market, and we report in plain numbers: calls, enquiries and leads.</p>
              </div>
              <div className="mt-8">
                <Link href={service.href} className="group inline-flex min-h-11 items-center gap-2 font-medium">
                  <span className="nyx-ulink">See what's included</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <iframe
                title={`Map of ${loc}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full border border-white/15 grayscale"
              />
            </div>
          </div>
        </section>

        <CaseStudyStrip path={caseStudiesFor(service.href).length ? service.href : undefined} title="Results from real clients." />

        <Chapter id="faq" n="04" label="FAQ" title={["Questions", { text: `${loc} businesses ask.`, className: "text-foreground/62" }]} layout="sticky" size="md" surface="paper">
          <FAQAccordion items={faqs} />
        </Chapter>

        {/* Closing call to action, then the other pages for this city. */}
        <section aria-labelledby="cta-title" className="bg-black border-t border-white/10 nyx-section">
          <div className="nyx-wrap text-center">
            <SplitReveal id="cta-title" className="nyx-display-md mx-auto max-w-[18ch]" lines={["Ready to grow", { text: `in ${loc}?`, className: "nyx-grad-words" }]} />
            <p data-reveal="up" className="mt-6 nyx-lede nyx-muted mx-auto max-w-xl">
              Get a free audit and a clear plan. No obligation.
            </p>
            <div data-reveal="up" className="mt-10 flex flex-wrap justify-center gap-4">
              <Button variant="primary" size="xl" onClick={openBooking}>
                Book a free strategy call
                <ArrowUpRight />
              </Button>
            </div>
          </div>
          {others.length > 0 && (
            <div className="nyx-wrap mt-20">
              <h2 className="nyx-label nyx-muted">Also in {p.group}</h2>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                {others.map((x) => (
                  <li key={x.slug} className="border-t" style={{ borderColor: line }}>
                    <Link href={`/${x.slug}`} className="group flex items-center justify-between gap-4 py-4 font-medium">
                      <span className="nyx-link">{x.name}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
