import { type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SectionIndex, SplitReveal, type RevealLine } from "@/components/nyx/Type";
import { ContactForm } from "@/components/shared/ContactForm";
import { CONTACT } from "@/lib/brand";

/**
 * Editorial section kit for inner pages. Two surfaces only — black and warm
 * paper. Fine-line accents read `--mark`: orange on black, ink on paper.
 * ("accent" is accepted for older call sites and renders as black.)
 */

export type Surface = "black" | "paper" | "accent";

const surfaceClass = (s: Surface) =>
  s === "paper" ? "surface-paper" : "bg-black text-foreground border-t border-white/10";

const line = "hsl(var(--foreground) / 0.16)";

/* ------------------------------------------------------------------------ */
/* Chapter — section shell with index, label, masked headline and intro.    */
/* ------------------------------------------------------------------------ */

interface ChapterProps {
  id?: string;
  n?: string;
  label: string;
  title: RevealLine[];
  intro?: ReactNode;
  surface?: Surface;
  /** "split": headline left, intro right. "stack": intro under the headline. "sticky": headline column pins beside the content. */
  layout?: "split" | "stack" | "sticky";
  size?: "lg" | "md";
  children?: ReactNode;
  className?: string;
}

export function Chapter({
  id,
  n,
  label,
  title,
  intro,
  surface = "black",
  layout = "split",
  size = "lg",
  children,
  className = "",
}: ChapterProps) {
  const headingId = id ? `${id}-title` : undefined;
  const display = size === "lg" && layout !== "sticky" ? "nyx-display-lg" : "nyx-display-md";
  const heading = <SplitReveal id={headingId} className={`mt-6 md:mt-8 ${display} max-w-[16ch]`} lines={title} />;
  const introEl = intro && (
    <div data-reveal="up" className="nyx-lede nyx-muted max-w-[34rem]">
      {intro}
    </div>
  );

  return (
    <section id={id} aria-labelledby={headingId} className={`relative nyx-section scroll-mt-20 ${surfaceClass(surface)} ${className}`}>
      <div className="nyx-wrap">
        {layout === "sticky" ? (
          <div className="grid grid-cols-12 gap-x-6 gap-y-12">
            <div className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionIndex n={n}>{label}</SectionIndex>
                {heading}
                {introEl && <div className="mt-6">{introEl}</div>}
              </div>
            </div>
            <div className="col-span-12 lg:col-span-8">{children}</div>
          </div>
        ) : (
          <>
            <div className={layout === "split" ? "grid grid-cols-12 gap-x-6 gap-y-6 items-end" : "max-w-4xl"}>
              <div className={layout === "split" ? "col-span-12 lg:col-span-7" : ""}>
                <SectionIndex n={n}>{label}</SectionIndex>
                {heading}
              </div>
              {introEl && (
                <div className={layout === "split" ? "col-span-12 lg:col-span-5 lg:pb-2" : "mt-6"}>{introEl}</div>
              )}
            </div>
            {children && <div className="mt-14 md:mt-20">{children}</div>}
          </>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Prose — explanatory copy as an editorial column.                         */
/* ------------------------------------------------------------------------ */

export function Prose({ lede, children }: { lede?: ReactNode; children?: ReactNode }) {
  return (
    <div className="max-w-2xl" data-reveal="up">
      {lede && <p className="text-[clamp(1.375rem,2.2vw,2rem)] leading-[1.2] tracking-[-0.03em] font-display font-medium">{lede}</p>}
      <div className="mt-6 space-y-4 nyx-body nyx-muted [&_strong]:text-foreground [&_strong]:font-semibold">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* KeyList — label / value rows.                                            */
/* ------------------------------------------------------------------------ */

export function KeyList({ title, intro, items }: { title?: string; intro?: string; items: { k: string; v: string }[] }) {
  return (
    <div>
      {title && <h3 className="nyx-label nyx-muted mb-3">{title}</h3>}
      {intro && <p className="mb-6 nyx-body nyx-muted max-w-md">{intro}</p>}
      <dl className="border-t" style={{ borderColor: line }} data-reveal="stagger">
        {items.map((it) => (
          <div key={it.k} className="grid grid-cols-12 gap-x-6 gap-y-1 py-4 border-b" style={{ borderColor: line }}>
            <dt className="col-span-12 sm:col-span-5 font-display font-semibold text-[1.0625rem] tracking-[-0.015em]">{it.k}</dt>
            <dd className="col-span-12 sm:col-span-7 nyx-body nyx-muted">{it.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* IndexList — numbered title/description rows.                             */
/* ------------------------------------------------------------------------ */

export function IndexList({ items, columns = 1 }: { items: { title: string; desc: string }[]; columns?: 1 | 2 }) {
  return (
    <ul
      className={`border-t ${columns === 2 ? "md:grid md:grid-cols-2 md:gap-x-10" : ""}`}
      style={{ borderColor: line }}
      data-reveal="stagger"
    >
      {items.map((it, i) => (
        <li key={it.title} className="group relative border-b" style={{ borderColor: line }}>
          <span
            className="absolute left-0 top-[-1px] h-px w-full origin-left scale-x-0 bg-[var(--mark)] transition-transform duration-700 ease-[var(--ease-nyx)] group-hover:scale-x-100"
            aria-hidden="true"
          />
          <div className={`grid grid-cols-12 gap-x-6 gap-y-2 py-7 md:py-9 ${columns === 2 ? "" : "items-baseline"}`}>
            <span className="col-span-2 md:col-span-1 nyx-label tabular-nums nyx-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className={`col-span-10 ${columns === 2 ? "md:col-span-11" : "md:col-span-5"} nyx-h3 transition-transform duration-700 ease-[var(--ease-nyx)] group-hover:translate-x-1.5`}>
              {it.title}
            </h3>
            <p className={`col-span-12 ${columns === 2 ? "md:col-start-2 md:col-span-11" : "md:col-span-6"} nyx-body nyx-muted`}>{it.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------------ */
/* StatBand — oversized figures set in type.                                */
/* ------------------------------------------------------------------------ */

export function StatBand({ items, source }: { items: { value: string; label: string }[]; source?: string }) {
  return (
    <div>
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} border-t`}
        style={{ borderColor: "hsl(var(--foreground))" }}
        data-reveal="stagger"
      >
        {items.map((s) => (
          <div key={s.label} className="pt-6 pb-10 sm:pr-8">
            <div className={`font-display font-semibold text-[clamp(3rem,6vw,6rem)] leading-[0.88] tracking-[-0.05em] tabular-nums ${items.length >= 4 ? "lg:text-[clamp(2.5rem,4.4vw,4.25rem)]" : ""}`}>
              {s.value}
            </div>
            <p className="mt-4 nyx-body nyx-muted max-w-[18rem]">{s.label}</p>
          </div>
        ))}
      </div>
      {source && <p className="mt-6 nyx-label nyx-muted">{source}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* DeepDive — one block per service: pinned index + title, labelled copy.   */
/* ------------------------------------------------------------------------ */

export interface DeepDiveItem {
  title: string;
  tag?: string;
  kicker?: string;
  blocks: { label: string; text: string }[];
  featuresLabel?: string;
  features?: string[];
  outcomeLabel?: string;
  outcome?: string;
  platforms?: ReactNode[];
}

export function DeepDive({ items }: { items: DeepDiveItem[] }) {
  return (
    <div>
      {items.map((it, i) => (
        <article key={it.title} className="relative grid grid-cols-12 gap-x-6 gap-y-8 pt-10 md:pt-14 pb-14 md:pb-20">
          <span data-reveal="line" className="absolute inset-x-0 top-0 h-px" style={{ background: "hsl(var(--foreground) / 0.25)" }} aria-hidden="true" />
          <header className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="nyx-label tabular-nums nyx-muted">
                {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </div>
              <h3 className="mt-5 font-display font-semibold text-[clamp(1.5rem,2.6vw,2.75rem)] leading-[0.98] tracking-[-0.04em] max-w-[18ch]">
                {it.title}
              </h3>
              {(it.tag || it.kicker) && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {it.tag && <span className="nyx-label inline-block px-2 py-1 border border-[var(--mark)] text-foreground">{it.tag}</span>}
                  {it.kicker && <span className="nyx-label inline-block px-2 py-1 border nyx-muted" style={{ borderColor: line }}>{it.kicker}</span>}
                </div>
              )}
            </div>
          </header>

          <div className="col-span-12 lg:col-span-7 space-y-9" data-reveal="up">
            {it.blocks.map((b) => (
              <div key={b.label}>
                <h4 className="nyx-label nyx-muted mb-3">{b.label}</h4>
                <p className="text-[1.125rem] leading-[1.6] max-w-2xl text-foreground/85">{b.text}</p>
              </div>
            ))}

            {it.features && it.features.length > 0 && (
              <div>
                <h4 className="nyx-label nyx-muted mb-3">{it.featuresLabel ?? "What's included"}</h4>
                <ul className="grid sm:grid-cols-2 gap-x-8 border-t" style={{ borderColor: line }}>
                  {it.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 py-3 border-b nyx-body" style={{ borderColor: line }}>
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-[var(--mark)]" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {it.platforms && it.platforms.length > 0 && (
              <div>
                <h4 className="nyx-label nyx-muted mb-3">Platforms we work with</h4>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-foreground/80">
                  {it.platforms.map((p, j) => (
                    <span key={j}>{p}</span>
                  ))}
                </div>
              </div>
            )}

            {it.outcome && (
              <div className="border-l border-[var(--mark)] pl-5">
                <h4 className="nyx-label nyx-muted mb-2">{it.outcomeLabel ?? "Outcome"}</h4>
                <p className="font-display font-medium text-[clamp(1.2rem,1.7vw,1.5rem)] leading-[1.25] tracking-[-0.025em] max-w-2xl">{it.outcome}</p>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Steps — numbered process columns with a rule that draws in.              */
/* ------------------------------------------------------------------------ */

export function Steps({ items }: { items: { title: string; desc: string; num?: string }[] }) {
  // Four or five across only from 1280px: below that the columns are too narrow for long capitalised titles.
  const cols = items.length >= 5 ? "lg:grid-cols-3 xl:grid-cols-5" : items.length === 4 ? "lg:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3";
  return (
    <div className="relative">
      <span data-reveal="line" className="hidden lg:block absolute inset-x-0 top-0 h-px bg-[var(--mark)]" aria-hidden="true" />
      <ol className={`grid sm:grid-cols-2 ${cols} gap-x-6`} data-reveal="stagger">
        {items.map((s, i) => (
          <li key={s.title} className="relative border-t lg:border-t-0 pt-6 lg:pt-8 pb-10" style={{ borderColor: line }}>
            <div className="flex items-baseline gap-3">
              <span className="font-display font-semibold text-[2.75rem] leading-none tracking-[-0.05em] tabular-nums nyx-outline">
                {s.num ?? String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 nyx-h3">{s.title}</h3>
            <p className="mt-3 nyx-body nyx-muted max-w-[22rem]">{s.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* Comparison — two-option table; "ours" column marked with a fine rule.    */
/* ------------------------------------------------------------------------ */

export function Comparison({
  headers,
  rows,
  oursColumn = 1,
}: {
  headers: [string, string, string];
  rows: [string, string, string][];
  oursColumn?: 1 | 2;
}) {
  return (
    <div role="table" aria-label={`${headers[1]} versus ${headers[2]}`} data-reveal="up">
      <div role="row" className="hidden md:grid grid-cols-12 gap-x-6 pb-4 border-b" style={{ borderColor: "hsl(var(--foreground))" }}>
        {headers.map((h, i) => (
          <span key={h} role="columnheader" className={`nyx-label col-span-4 ${i === oursColumn ? "text-foreground" : "nyx-muted"}`}>
            {i === oursColumn && <span className="inline-block h-2 w-2 bg-[var(--mark)] mr-2 align-middle" aria-hidden="true" />}
            {h}
          </span>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r[0]} role="row" className="grid grid-cols-12 gap-x-6 gap-y-2 py-6 border-b" style={{ borderColor: line }}>
          <span role="rowheader" className="col-span-12 md:col-span-4 font-display font-semibold text-[1.25rem] tracking-[-0.03em]">
            {r[0]}
          </span>
          {[1, 2].map((c) => (
            <span key={c} role="cell" className={`col-span-12 md:col-span-4 nyx-body ${c === oursColumn ? "text-foreground" : "nyx-muted"}`}>
              <span className="md:hidden nyx-label nyx-muted block mb-1">{headers[c]}</span>
              {r[c]}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* PageContact — contact chapter shared by every inner page.                */
/* ------------------------------------------------------------------------ */

export function PageContact({ n, title, subtitle }: { n?: string; title: string; subtitle: string; word?: string }) {
  const words = title.split(" ");
  const half = Math.ceil(words.length / 2);
  return <ContactChapter n={n} id="contact-form" lines={[words.slice(0, half).join(" "), { text: words.slice(half).join(" "), className: "text-foreground/60" }]} intro={subtitle} />;
}

/** Shared contact chapter (home and inner pages). */
export function ContactChapter({
  n,
  id,
  lines,
  intro,
  address = false,
}: {
  n?: string;
  id?: string;
  lines: RevealLine[];
  intro: ReactNode;
  address?: boolean;
}) {
  const details = [
    { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { label: "India", value: CONTACT.phoneIndia.display, href: CONTACT.phoneIndia.href },
    { label: "United States", value: CONTACT.phoneUS.display, href: CONTACT.phoneUS.href },
    ...(address ? [{ label: "HQ", value: `${CONTACT.address}, India`, href: "" }] : []),
  ];
  return (
    <section id={id} className="relative bg-black text-foreground nyx-section border-t border-white/10 scroll-mt-20" aria-labelledby={`${id ?? "contact"}-title`}>
      <div className="nyx-wrap grid grid-cols-12 gap-x-6 gap-y-14 items-start">
        <div className="col-span-12 lg:col-span-5">
          <SectionIndex n={n}>Get started</SectionIndex>
          <SplitReveal id={`${id ?? "contact"}-title`} className="mt-6 md:mt-8 nyx-display-md max-w-[14ch]" lines={lines} />
          <p data-reveal="up" className="mt-6 nyx-lede nyx-muted max-w-md">
            {intro}
          </p>
          <dl className="mt-10 border-t border-white/15">
            {details.map((d) => (
              <div key={d.label} className="grid grid-cols-3 gap-4 py-4 border-b border-white/15">
                <dt className="nyx-label nyx-muted pt-1">{d.label}</dt>
                <dd className="col-span-2 nyx-body">
                  {d.href ? (
                    <a href={d.href} className="nyx-link font-medium hover:text-[var(--orange)]">
                      {d.value}
                    </a>
                  ) : (
                    <span className="nyx-muted">{d.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="nyx-panel p-6 sm:p-10">
            <ContactForm dark title="Send us the brief" subtitle="We reply within one business day." />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* NextChapter — large link block to another page.                          */
/* ------------------------------------------------------------------------ */

export function NextChapter({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <Link href={href} className="group block bg-black text-foreground border-t border-white/10 hover:bg-[#f4f1ea] hover:text-black transition-colors duration-500">
      <div className="nyx-wrap py-16 md:py-24 flex items-end justify-between gap-8">
        <div>
          <div className="nyx-label opacity-70 mb-6">{label}</div>
          <div className="nyx-display-lg max-w-[16ch] transition-transform duration-700 ease-[var(--ease-nyx)] group-hover:translate-x-3">{title}</div>
        </div>
        <ArrowUpRight className="hidden md:block h-16 w-16 shrink-0 stroke-[1.25] text-[var(--orange)] transition-transform duration-700 ease-[var(--ease-nyx)] group-hover:rotate-45" aria-hidden="true" />
      </div>
    </Link>
  );
}
