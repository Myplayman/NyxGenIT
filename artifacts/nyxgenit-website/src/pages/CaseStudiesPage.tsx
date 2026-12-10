import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { Button } from "@/components/ui/button";
import { ReportCover } from "@/components/caseStudies/ReportCover";
import { CASE_STUDY_LIST, DISCIPLINES, type Discipline } from "@/lib/caseStudies";
import { webPageJsonLd } from "@/lib/seo";
import { desktopMotion, loadMotion } from "@/lib/motion";
import { openBooking } from "@/lib/popups";

const PATH = "/case-studies";
const DESC = "Anonymized Google Ads and SEO case studies from real client work: the figures, the breakdowns and what we changed next. Read the summary, then unlock the full report.";

/** Archive: a shelf of printed reports. Hovering a row slides its cover out (desktop, motion allowed). */
export default function CaseStudiesPage() {
  const [filter, setFilter] = useState<Discipline | "all">("all");
  const [active, setActive] = useState(CASE_STUDY_LIST[0]!.slug);
  const list = CASE_STUDY_LIST.filter((c) => filter === "all" || c.disciplines.includes(filter));
  const featured = CASE_STUDY_LIST[0]!;
  // Only filters that have studies behind them.
  const filters = DISCIPLINES.filter((d) => CASE_STUDY_LIST.some((c) => c.disciplines.includes(d.key)));
  const fan = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!desktopMotion() || !fan.current) return;
    let kill = () => {};
    loadMotion().then(({ gsap }) => {
      const sheets = fan.current?.querySelectorAll<HTMLElement>("[data-fan]");
      if (!sheets?.length) return;
      const tl = gsap.from(sheets, { y: 60, rotate: 0, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.07 });
      kill = () => tl.kill();
    });
    return () => kill();
  }, []);

  return (
    <main id="main" className="bg-[#0b0b0f] text-white">
      <SeoHead title="Case Studies | Google Ads and SEO results | Nyxgen IT" description={DESC} path={PATH} breadcrumbName="Case studies" jsonLd={webPageJsonLd({ path: PATH, name: "Case studies", description: DESC, type: "CollectionPage" })} />

      <section className="nyx-wrap grid gap-12 pb-20 pt-36 xl:grid-cols-12 md:pt-44">
        <div className="xl:col-span-7">
          <h1 className="nyx-display-lg max-w-[12ch] [overflow-wrap:normal] [word-break:keep-all]">The work behind the results.</h1>
          <p className="nyx-lede mt-8 max-w-[38rem] text-white/75">
            Google Ads accounts and SEO projects, written up from the real dashboards and reports. Client names are removed; the figures are not rounded up.
          </p>
          <Button asChild variant="primary" size="xl" className="mt-10">
            <Link href={`/case-studies/${featured.slug}`}>
              Read the featured report <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div ref={fan} className="relative hidden h-[460px] xl:col-span-5 xl:block" aria-hidden="true">
          {CASE_STUDY_LIST.slice(0, 5).map((c, i) => (
            <div key={c.slug} data-fan className="absolute left-1/2 top-4 w-[230px] -translate-x-1/2 shadow-[0_24px_60px_rgba(0,0,0,0.45)]" style={{ transform: `translateX(${-50 + (i - 2) * 28}%) rotate(${(i - 2) * 6}deg)`, zIndex: 5 - Math.abs(i - 2) }}>
              <ReportCover cs={c} stack={false} />
            </div>
          ))}
        </div>
      </section>

      <section className="nyx-wrap pb-28" aria-labelledby="cs-index">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
          <h2 id="cs-index" className="nyx-display-md">Every report</h2>
          {filters.length > 0 && (
            <div role="group" aria-label="Filter by discipline" className="flex gap-2">
              {[{ key: "all" as const, label: "All" }, ...filters].map((f) => (
                <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)} className={`nyx-pill border-transparent! px-5! py-2.5! h-auto! min-h-11 whitespace-nowrap rounded-full font-semibold ${filter === f.key ? "bg-white! text-[#0b0b0f]!" : "bg-[var(--orange)]! text-[#0b0b0f]! hover:brightness-110"}`}>
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="grid gap-10 md:grid-cols-12">
          <ol className="md:col-span-8">
            {list.map((c) => (
              <li key={c.slug} className="border-b border-white/12">
                <Link href={`/case-studies/${c.slug}`} onMouseEnter={() => setActive(c.slug)} onFocus={() => setActive(c.slug)} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-7 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
                  <span className="font-display text-[clamp(1.4rem,2.4vw,2rem)] font-extrabold uppercase leading-none tracking-[-0.01em] transition-colors group-hover:text-[var(--orange)]">{c.name}</span>
                  <span className="order-3 col-span-2 text-white/65 md:order-none md:col-span-1">{c.headline}</span>
                  <span className="text-right text-[0.875rem] text-white/55">{c.period}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="sticky top-28 hidden self-start md:col-span-4 md:block" aria-hidden="true">
            {list.map((c) => (
              <div key={c.slug} className={`transition-[opacity,transform] duration-500 ${c.slug === active ? "relative translate-x-0 opacity-100" : "pointer-events-none absolute inset-x-0 top-0 translate-x-6 opacity-0"}`}>
                <ReportCover cs={c} className="mx-auto w-[82%]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-paper py-24 text-[#0b0b0f]">
        <div className="nyx-wrap grid gap-10 md:grid-cols-12">
          <h2 className="nyx-display-lg md:col-span-7">Want your account written up like this?</h2>
          <div className="md:col-span-5">
            <p className="nyx-body">Every study here started with an audit. We'll look at your account with you, free, and tell you what we'd change first.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="xl" onClick={() => openBooking()}>Book a free call <ArrowUpRight /></Button>
              <Button asChild variant="outline" size="xl"><Link href="/services/google-ads">Google Ads management</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
