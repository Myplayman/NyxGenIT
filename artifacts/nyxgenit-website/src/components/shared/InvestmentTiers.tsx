export interface TierItem {
  name: string;
  /** Headline label, e.g. "Fixed-scope sprint" or "Monthly retainer". */
  range: string;
  /** Optional sub-cadence, e.g. "monthly retainer". */
  cadence?: string;
  tagline: string;
  includes: string[];
  /** Highlight this tier. */
  featured?: boolean;
}

interface InvestmentTiersProps {
  tiers: TierItem[];
  className?: string;
  /** Optional fine print under the grid. */
  note?: string;
}

/** Engagement shapes as three ruled columns; the featured one carries a fine accent rule. */
export function InvestmentTiers({ tiers, className = "", note }: InvestmentTiersProps) {
  const line = "hsl(var(--foreground) / 0.18)";
  return (
    <div className={className}>
      <div className="grid lg:grid-cols-3 border-t" style={{ borderColor: "hsl(var(--foreground))" }} data-reveal="stagger">
        {tiers.map((t, i) => (
          <div key={t.name} className={`relative flex flex-col pt-6 pb-10 lg:pb-4 ${i > 0 ? "border-t lg:border-t-0 lg:border-l lg:pl-8" : ""} ${i < tiers.length - 1 ? "lg:pr-8" : ""}`} style={{ borderColor: line }}>
            {t.featured && <span className="absolute inset-x-0 lg:left-8 top-[-1px] h-[3px] bg-[var(--mark)]" aria-hidden="true" />}
            <div className="flex items-center justify-between gap-4 nyx-label">
              <span className="tabular-nums nyx-muted">0{i + 1}</span>
              {t.featured && <span>Most chosen</span>}
            </div>
            <div className="mt-10 nyx-label nyx-muted">{t.name}</div>
            <div className="mt-2 font-display font-semibold text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1] tracking-[-0.04em]">{t.range}</div>
            {t.cadence && <div className="mt-2 nyx-label nyx-muted">{t.cadence}</div>}
            <p className="mt-5 nyx-body">{t.tagline}</p>
            <ul className="mt-auto pt-8 space-y-2">
              {t.includes.map((inc) => (
                <li key={inc} className="flex items-start gap-3 nyx-body nyx-muted border-t pt-2" style={{ borderColor: line }}>
                  {inc}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {note && <p className="mt-8 text-[0.9375rem] nyx-muted max-w-3xl">{note}</p>}
    </div>
  );
}
