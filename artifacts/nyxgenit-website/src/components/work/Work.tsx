import { useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, CHART, WORK_FILTERS, isReal, type CaseStudy, type Metric, type WorkFilter } from "@/lib/work";
import { REVIEWS } from "@/lib/brand";
import { CountUp } from "@/components/shared/CountUp";
import { Bars, DotGrid, Ring, Rings, StudyChartView } from "@/components/charts/Charts";
import { refreshScroll } from "@/lib/motion";

/** Industry monogram, used instead of a client logo (clients are not named). */
export function Monogram({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-[2px] nyx-grad-bg ${className}`} aria-hidden="true">
      <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0b0b0f] font-display text-[0.8125rem] font-extrabold tracking-[0.02em] text-[#faf7f2]">
        {text}
      </span>
    </span>
  );
}

/** A metric value: counts up when it is a real number, shows the placeholder text otherwise. */
export function MetricValue({ m, className = "" }: { m: Metric; className?: string }) {
  return isReal(m) ? (
    <CountUp to={m.value} prefix={m.prefix} suffix={m.suffix} className={className} />
  ) : (
    <span className={`${className} !text-[0.55em] !leading-tight`}>{m.value}</span>
  );
}

/** Visible label on illustrative figures, so sample numbers are never read as a client's real results. */
export function SampleTag({ className = "" }: { className?: string }) {
  return <span className={`rounded-full border border-current/30 px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-[0.08em] opacity-80 ${className}`}>Sample data</span>;
}

/** Device frame around a real screenshot (`screen`, 16:10) or, without one, an illustrative CSS screen. */
export function DeviceMockup({ kind, screen }: { kind: CaseStudy["mockup"]; screen?: string }) {
  if (kind === "phone") {
    return (
      <div className="flex h-full items-end justify-center gap-[6%] pt-[8%]" aria-hidden="true">
        {[0, 1].map((p) => (
          <div
            key={p}
            className={`w-[34%] aspect-[9/18.5] rounded-[20px] border-[3px] border-[#2c2c34] bg-[#16161c] p-[3%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${p ? "translate-y-[10%]" : ""}`}
          >
            <div className="nyx-zoom flex h-full flex-col gap-[6%] overflow-hidden rounded-[14px] bg-[#faf7f2] p-[8%]">
              <div className="mx-auto h-[3%] w-[30%] rounded-full bg-[#0b0b0f]/15" />
              {p === 0 ? (
                <>
                  <div className="aspect-square w-full rounded-[10px]" style={{ background: CHART[0] }} />
                  <div className="h-[4%] w-[70%] rounded-full bg-[#0b0b0f]/80" />
                  <div className="flex flex-wrap gap-[6%]">
                    {[CHART[0], CHART[4], CHART[3]].map((c) => (
                      <span key={c} className="h-[10px] w-[26%] rounded-full" style={{ background: c }} />
                    ))}
                  </div>
                  <div className="mt-auto flex justify-center gap-[10%]">
                    <span className="h-[26px] w-[26px] rounded-full border-2 border-[#0b0b0f]/20" />
                    <span className="h-[26px] w-[26px] rounded-full" style={{ background: CHART[2] }} />
                  </div>
                </>
              ) : (
                <>
                  <div className="h-[4%] w-[55%] rounded-full bg-[#0b0b0f]/80" />
                  {[CHART[0], CHART[4], CHART[1]].map((c) => (
                    <div key={c} className="flex items-center gap-[8%] rounded-[8px] bg-white p-[6%] shadow-sm">
                      <span className="aspect-square w-[22%] shrink-0 rounded-full" style={{ background: c }} />
                      <span className="flex-1 space-y-1">
                        <span className="block h-[5px] w-[80%] rounded-full bg-[#0b0b0f]/60" />
                        <span className="block h-[5px] w-[55%] rounded-full bg-[#0b0b0f]/20" />
                      </span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col items-center justify-end pb-[9%]" aria-hidden="true">
      <div className="w-[82%] rounded-t-[12px] border-[3px] border-b-0 border-[#2c2c34] bg-[#16161c] p-[2.2%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
        <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-[#faf7f2]">
          {screen ? (
            <img
              src={`${screen}-640.webp`}
              srcSet={`${screen}-640.webp 640w, ${screen}.webp 1280w`}
              sizes="(min-width: 1024px) 560px, 80vw"
              alt=""
              width={640}
              height={400}
              loading="lazy"
              decoding="async"
              className="nyx-zoom h-full w-full object-cover object-left-top"
            />
          ) : (
          <div className="nyx-zoom flex h-full flex-col">
            <div className="flex items-center gap-[2%] bg-[#0b0b0f] px-[4%] py-[2.5%]">
              <span className="h-[6px] w-[14%] rounded-full bg-[#faf7f2]" />
              <span className="ml-auto h-[4px] w-[8%] rounded-full bg-[#faf7f2]/40" />
              <span className="h-[4px] w-[8%] rounded-full bg-[#faf7f2]/40" />
              <span className="h-[4px] w-[8%] rounded-full bg-[#faf7f2]/40" />
            </div>
            <div className="relative flex-1 px-[5%] py-[5%]" style={{ background: CHART[4] }}>
              <span className="block h-[9px] w-[46%] rounded-full bg-[#0b0b0f]" />
              <span className="mt-[3%] block h-[9px] w-[34%] rounded-full bg-[#0b0b0f]" />
              <span className="mt-[5%] block h-[5px] w-[40%] rounded-full bg-[#0b0b0f]/50" />
              <span className="mt-[6%] inline-block h-[12px] w-[16%] rounded-full bg-[#0b0b0f]" />
            </div>
            <div className="grid grid-cols-3 gap-[3%] bg-[#faf7f2] px-[5%] py-[4%]">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-[26px] rounded-[4px] bg-[#0b0b0f]/[0.07]" />
              ))}
            </div>
          </div>
          )}
        </div>
      </div>
      <div className="h-[10px] w-[96%] rounded-b-[10px] bg-gradient-to-b from-[#3a3a44] to-[#22222a]" />
    </div>
  );
}

function CardGraph({ cs }: { cs: CaseStudy }) {
  const g = cs.graph;
  if (!g) return null;
  return g.kind === "bars" ? <Bars bars={g.bars} caption={g.caption} height={110} className="max-w-[15rem]" /> : <Rings rings={g.rings} caption={g.caption} size={88} />;
}

/** Case-study card in the iMark-style grid. */
export function WorkCard({ cs, index = 0, enter = false }: { cs: CaseStudy; index?: number; enter?: boolean }) {
  const href = `/work/${cs.slug}`;
  return (
    <article
      className={`surface-ink nyx-gborder group relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] ${enter ? "nyx-work-enter" : ""}`}
      style={{ ["--i" as string]: index } as CSSProperties}
    >
      <Link href={href} data-cursor="view" tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden">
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
      </Link>
      <div className="flex flex-1 flex-col gap-5 p-6 md:p-7">
        <div className="flex items-center gap-3">
          <Monogram text={cs.monogram} />
          <p className="text-[0.8125rem] leading-snug opacity-75">{cs.client}</p>
        </div>
        <div>
          <span className="nyx-tag">{cs.tag}</span>
          <h3 className="nyx-h3 mt-3">
            <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {cs.title}
            </Link>
          </h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed opacity-75">{cs.summary}</p>
        </div>
        {cs.quote && (
          <figure className="border-t border-white/10 pt-5">
            <blockquote className="font-display text-[1.125rem] font-extrabold leading-snug">&ldquo;{cs.quote.text}&rdquo;</blockquote>
            <figcaption className="mt-2 text-[0.8125rem] opacity-75">
              {cs.quote.name}, {cs.quote.role}
            </figcaption>
          </figure>
        )}
        {cs.metrics.length > 0 && (
        <dl className={`grid gap-4 border-t border-white/10 pt-5 ${cs.metrics.length > 2 ? "grid-cols-3" : "grid-cols-2"}`}>
          {cs.metrics.map((m, i) => (
            <div key={m.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-[0.75rem] leading-snug opacity-75">{m.label}</dt>
              <dd className="font-display text-[clamp(1.25rem,2.1vw,2.25rem)] font-extrabold leading-none" style={{ color: CHART[i] }}>
                <MetricValue m={m} />
              </dd>
            </div>
          ))}
        </dl>
        )}
        <CardGraph cs={cs} />
        <span className="mt-auto inline-flex items-center gap-1.5 text-[0.875rem] font-bold text-[var(--orange)]">
          View case study
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

/** Pill filter tabs plus the card grid. Cards re-enter with a short rise when the filter changes. */
export function WorkGrid({ exclude }: { exclude?: string }) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [changed, setChanged] = useState(false);
  const studies = CASE_STUDIES.filter((c) => c.slug !== exclude && (filter === "all" || c.filters.includes(filter)));
  const pick = (f: WorkFilter) => {
    setFilter(f);
    setChanged(true);
    requestAnimationFrame(refreshScroll);
  };
  return (
    <div>
      <div role="group" aria-label="Filter case studies" className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none]">
        <div className="flex w-max gap-2">
          {WORK_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => pick(f.key)}
              aria-pressed={filter === f.key}
              className={`min-h-11 whitespace-nowrap rounded-full border px-5 text-[0.875rem] font-bold transition-colors ${
                filter === f.key
                  ? "border-[var(--orange)] bg-[var(--orange)] text-[#0b0b0f]"
                  : "border-current/20 hover:border-[var(--orange)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {studies.length} case {studies.length === 1 ? "study" : "studies"} shown
      </p>
      {studies.length ? (
        <div key={filter} className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((cs, i) => (
            <WorkCard key={cs.slug} cs={cs} index={i} enter={changed} />
          ))}
        </div>
      ) : (
        <div key={filter} className="nyx-work-enter mt-8 rounded-[var(--radius-xl)] border border-dashed border-current/25 p-10 text-center">
          <p className="nyx-h3">Case studies coming soon</p>
          <p className="mx-auto mt-3 max-w-md opacity-75">
            We are writing these up with our clients' approval. Ask us on a call and we will walk you through similar work.
          </p>
          <button type="button" onClick={() => pick("all")} className="mt-6 min-h-11 rounded-full border border-current/25 px-5 font-bold hover:border-[var(--orange)]">
            Show all work
          </button>
        </div>
      )}
    </div>
  );
}

/** Results band: big count-up numbers, each with a small chart. Real figures only. */
export function ResultsBand() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[var(--radius-xl)] bg-white/10 sm:grid-cols-2 xl:grid-cols-4">
      <Stat value={<CountUp to={500} suffix="+" />} label="Projects delivered">
        <p className="text-[0.75rem] opacity-70">
          Projects per year: <span className="font-bold text-[var(--orange)] opacity-100">[REAL DATA]</span>
        </p>
      </Stat>
      <Stat value={<CountUp to={50} suffix="%" />} label="Faster landing pages">
        <Bars caption="Load time, before = 100" bars={[{ label: "Before", value: 100, display: "100" }, { label: "After", value: 50, display: "50" }]} height={96} className="max-w-[11rem]" />
      </Stat>
      <Stat value={<CountUp to={60} suffix="+" />} label="Countries on one platform">
        <DotGrid count={60} label="60 dots, one per country" />
      </Stat>
      <Stat value={<CountUp to={REVIEWS.rating} decimals={1} />} label={`Average rating on ${REVIEWS.source}`}>
        <div className="flex items-center gap-3">
          <Ring value={Math.round((REVIEWS.rating / REVIEWS.outOf) * 100)} label={`${REVIEWS.rating} out of ${REVIEWS.outOf}`} size={56} />
          <span className="text-[0.75rem] opacity-70">out of {REVIEWS.outOf}</span>
        </div>
      </Stat>
    </div>
  );
}

function Stat({ value, label, children }: { value: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 bg-[#0b0b0f] p-6 md:p-8 text-[#faf7f2]">
      <div className="font-display text-[clamp(2.5rem,4.2vw,4rem)] font-extrabold leading-[0.9] nyx-grad-text">{value}</div>
      <p className="nyx-label">{label}</p>
      <div className="mt-auto">{children}</div>
    </div>
  );
}
