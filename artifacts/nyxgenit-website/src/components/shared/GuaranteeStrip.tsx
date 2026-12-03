import type { ReactNode } from "react";

export interface Guarantee {
  /** Kept for API compatibility — not rendered (no decorative icons). */
  icon?: ReactNode;
  title: string;
  desc: string;
}

interface GuaranteeStripProps {
  items: Guarantee[];
  className?: string;
  /** Kept for API compatibility — colours follow the surrounding surface. */
  tone?: "ink" | "paper";
  /** Columns at lg+. Defaults to 4. */
  cols?: 3 | 4;
}

/** Written promises, set like clauses in a contract: numbered, ruled, plain. */
export function GuaranteeStrip({ items, className = "", cols = 4 }: GuaranteeStripProps) {
  const colClass = cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <ol className={`grid sm:grid-cols-2 ${colClass} gap-x-8 gap-y-12 ${className}`} data-reveal="stagger">
      {items.map((g, i) => (
        <li key={g.title} className="border-t border-[var(--mark)] pt-5">
          <div className="nyx-label tabular-nums nyx-muted">Clause {String(i + 1).padStart(2, "0")}</div>
          <h3 className="mt-8 nyx-h3">{g.title}</h3>
          <p className="mt-3 nyx-body nyx-muted">{g.desc}</p>
        </li>
      ))}
    </ol>
  );
}
