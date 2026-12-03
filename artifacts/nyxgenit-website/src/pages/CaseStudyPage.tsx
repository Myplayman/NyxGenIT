import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SplitReveal } from "@/components/nyx/Type";
import { SectionHead } from "@/components/home/SectionHead";
import { FinalCta } from "@/components/home/FinalCta";
import { DeviceMockup, MetricValue, Monogram, SampleTag, WorkCard } from "@/components/work/Work";
import { Bars, ChartPlaceholder, LineChart, Rings, StudyChartView } from "@/components/charts/Charts";
import { CASE_STUDIES, CHART, findCaseStudy } from "@/lib/work";
import { webPageJsonLd } from "@/lib/seo";
import NotFound from "@/pages/not-found";

/** Case-study detail: intro, challenges, solution, results charts, built with, more work, CTA. */
export default function CaseStudyPage() {
  const [, params] = useRoute("/work/:slug");
  const cs = findCaseStudy(params?.slug ?? "");
  if (!cs) return <NotFound />;
  const path = `/work/${cs.slug}`;
  const more = CASE_STUDIES.filter((c) => c.slug !== cs.slug);
  const resultsN = cs.video ? "04" : "03";

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-foreground">
      <SeoHead
        title={cs.seo.title}
        description={cs.seo.description}
        path={path}
        type="article"
        breadcrumbName={cs.title}
        jsonLd={webPageJsonLd({ path, name: cs.seo.title, description: cs.seo.description })}
      />
      <Navbar />
      <main id="main">
        {/* Intro */}
        <section className="relative overflow-hidden bg-[#0b0b0f] pt-28 pb-16 text-[#faf7f2] md:pt-36 md:pb-24" aria-labelledby="cs-title">
          <div className="nyx-wrap grid grid-cols-12 items-center gap-x-6 gap-y-12">
            <div className="col-span-12 lg:col-span-6">
              <Link href="/work" className="nyx-load inline-flex min-h-11 items-center gap-2 text-[0.875rem] font-bold text-white/75 hover:text-[var(--orange)]">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All case studies
              </Link>
              <div className="nyx-load mt-6 flex items-center gap-3" style={{ ["--d" as string]: 80 }}>
                <Monogram text={cs.monogram} />
                <p className="text-[0.875rem] leading-snug text-white/75">{cs.client}</p>
              </div>
              <span className="nyx-tag nyx-load mt-6" style={{ ["--d" as string]: 120 }}>
                {cs.tag}
              </span>
              <SplitReveal as="h1" id="cs-title" trigger="load" delay={0.15} className="mt-5 nyx-display-md" lines={cs.title.split(": ")} />
              <p className="nyx-lede nyx-load mt-6 max-w-xl text-white/80" style={{ ["--d" as string]: 500 }}>
                {cs.intro}
              </p>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <div className="nyx-load relative aspect-[4/3] overflow-hidden rounded-[var(--radius-2xl)]" style={{ ["--d" as string]: 300 }}>
                <div className="absolute inset-0 bg-[#121218]" />
                <div className="relative h-full">
                  {cs.mockup === "chart" && cs.charts?.[0] ? (
                    <div className="flex h-full flex-col justify-center p-[7%] text-[#faf7f2]">
                      <StudyChartView chart={cs.charts[0]} />
                      {cs.sample && <SampleTag className="absolute right-4 top-4" />}
                    </div>
                  ) : (
                    <DeviceMockup kind={cs.mockup} screen={cs.screens?.[0].src} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section className="surface-paper nyx-section" aria-labelledby="cs-challenge">
          <div className="nyx-wrap">
            <SectionHead n="01" label="Challenges" id="cs-challenge" lines={["The", { text: "challenge.", className: "text-black/60" }]} />
            <ul className="mt-12 grid gap-x-6 gap-y-8 md:mt-16 md:grid-cols-2" data-reveal="stagger">
              {cs.challenges.map((c, i) => (
                <li key={c} className="border-t-2 pt-5 nyx-body" style={{ borderColor: CHART[i % CHART.length] }}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Solution */}
        <section className="nyx-section bg-[#0b0b0f] text-[#faf7f2]" aria-labelledby="cs-solution">
          <div className="nyx-wrap">
            <SectionHead n="02" label="Solution" id="cs-solution" lines={["What we", { text: "built.", className: "text-white/60" }]} />
            <ol className="mt-12 md:mt-16" data-reveal="stagger">
              {cs.solution.map((s, i) => (
                <li key={s} className="grid grid-cols-12 gap-x-6 border-t border-white/15 py-6">
                  <span className="col-span-2 font-display text-[1.75rem] font-extrabold leading-none md:col-span-1" style={{ color: CHART[i % CHART.length] }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="nyx-lede col-span-10 md:col-span-9">{s}</p>
                </li>
              ))}
            </ol>
            {cs.screens && (
              <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2" data-reveal="stagger">
                {cs.screens.map((sc) => (
                  <li key={sc.src} className="overflow-hidden rounded-[var(--radius-xl)] border border-white/10">
                    <img
                      src={`${sc.src}-640.webp`}
                      srcSet={`${sc.src}-640.webp 640w, ${sc.src}.webp 1280w`}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      alt={sc.alt}
                      width={640}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Client story: the client's own video and words */}
        {cs.video && (
          <section className="surface-yellow nyx-section" aria-labelledby="cs-story">
            <div className="nyx-wrap">
              <SectionHead n="03" label="Client story" id="cs-story" lines={["In their", { text: "own words.", className: "text-black/60" }]} />
              <div className="mt-12 grid grid-cols-12 items-end gap-x-6 gap-y-10 md:mt-16">
                <div className="col-span-12 lg:col-span-7">
                  <video
                    src={cs.video.src}
                    poster={cs.video.poster}
                    width={cs.video.width}
                    height={cs.video.height}
                    controls
                    playsInline
                    preload="none"
                    title={cs.video.title}
                    className="block aspect-video h-auto w-full rounded-[var(--radius-xl)] bg-[#0b0b0f]"
                  />
                </div>
                {cs.quote && (
                  <figure className="col-span-12 lg:col-span-5">
                    <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] font-extrabold uppercase leading-[1.02]">&ldquo;{cs.quote.text}&rdquo;</blockquote>
                    <figcaption className="mt-5 text-[0.9375rem]">
                      <span className="font-bold">{cs.quote.name}</span>
                      <br />
                      {cs.quote.role}
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Results */}
        <section className="surface-paper nyx-section" aria-labelledby="cs-results">
          <div className="nyx-wrap">
            <SectionHead n={resultsN} label="Results" id="cs-results" lines={["What", { text: "changed.", className: "text-black/60" }]} />
            <ul className="mt-10 space-y-3" data-reveal="stagger">
              {cs.results.map((r) => (
                <li key={r} className="nyx-lede flex gap-3">
                  <span className="mt-3 h-2 w-2 shrink-0 rounded-full nyx-grad-bg" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>

            <dl className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-xl)] bg-black/10 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up">
              {cs.kpis.map((m, i) => (
                <div key={m.label} className="surface-ink flex flex-col gap-2 p-6 md:p-7">
                  <dt className="nyx-label text-white/70">{m.label}</dt>
                  <dd className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-none" style={{ color: CHART[i % CHART.length] }}>
                    <MetricValue m={m} />
                  </dd>
                </div>
              ))}
            </dl>

            {cs.sample && (
              <p className="mt-4 flex flex-wrap items-center gap-3 text-[0.875rem] text-black/70">
                <SampleTag /> Illustrative figures. Real client results replace them once confirmed.
              </p>
            )}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {cs.graph?.kind === "bars" && (
                <div className="surface-ink rounded-[var(--radius-xl)] p-6 md:p-8">
                  <p className="nyx-label text-white/70">Speed</p>
                  <Bars bars={cs.graph.bars} caption={cs.graph.caption} height={150} className="mt-4 max-w-sm" />
                </div>
              )}
              {cs.insight && (
                <div className="surface-ink rounded-[var(--radius-xl)] p-6 md:p-8">
                  <p className="nyx-label text-white/70">{cs.insight.title}</p>
                  <Rings rings={cs.insight.rings} caption={`Source: ${cs.insight.source}. Context for the brief, not a NyxGen result.`} size={132} className="mt-5" />
                </div>
              )}
              {cs.charts ? (
                cs.charts.map((c) => (
                  <div key={c.title} className="surface-ink rounded-[var(--radius-xl)] p-6 md:p-8">
                    <StudyChartView chart={c} />
                  </div>
                ))
              ) : (
                <>
              <div className="surface-ink rounded-[var(--radius-xl)] p-6 md:p-8">
                  {cs.traffic ? (
                    <LineChart points={cs.traffic} caption="Organic traffic over time" />
                  ) : (
                    <ChartPlaceholder title="Organic traffic over time" />
                  )}
                </div>
                <div className="surface-ink rounded-[var(--radius-xl)] p-6 md:p-8">
                  {cs.keywordsTop3 ? (
                    <Bars
                      caption="Keywords in Google's top 3"
                      bars={[
                        { label: "Before", value: cs.keywordsTop3.before, display: String(cs.keywordsTop3.before) },
                        { label: "After", value: cs.keywordsTop3.after, display: String(cs.keywordsTop3.after) },
                      ]}
                      height={150}
                      className="max-w-sm"
                    />
                  ) : (
                    <ChartPlaceholder title="Keywords in Google's top 3, before and after" kind="bars" />
                  )}
                </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Built with */}
        {cs.builtWith.length > 0 && (
        <section className="bg-[#0b0b0f] py-16 text-[#faf7f2] md:py-20" aria-labelledby="cs-stack">
          <div className="nyx-wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <h2 id="cs-stack" className="nyx-label">
              Built with
            </h2>
            <ul className="flex flex-wrap gap-2" data-reveal="stagger">
              {cs.builtWith.map((t) => (
                <li key={t} className="nyx-tag !text-[0.8125rem]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
        )}

        {/* More work */}
        {more.length > 0 && (
          <section className="surface-paper nyx-section" aria-labelledby="cs-more">
            <div className="nyx-wrap">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <SplitReveal id="cs-more" className="nyx-display-md" lines={["View more", { text: "case studies.", className: "text-black/60" }]} />
                <Link href="/work" className="group inline-flex min-h-11 items-center gap-1.5 font-bold">
                  <span className="nyx-ulink">All work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {more.map((c) => (
                  <WorkCard key={c.slug} cs={c} />
                ))}
              </div>
            </div>
          </section>
        )}

        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
