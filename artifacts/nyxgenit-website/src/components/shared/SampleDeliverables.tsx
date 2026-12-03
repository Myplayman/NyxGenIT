import type { ReactNode } from "react";

export type Deliverable = {
  /** Kept for API compatibility — not rendered. */
  icon?: ReactNode;
  name: string;
  format: string;
  desc: string;
};

/** Deliverables set as a document register: number, name, format, description. */
export function SampleDeliverables({ items, className = "" }: { items: Deliverable[]; className?: string }) {
  const line = "hsl(var(--foreground) / 0.18)";
  return (
    <div className={className} role="table" aria-label="Sample deliverables">
      <div role="row" className="hidden md:grid grid-cols-12 gap-x-6 pb-4 nyx-label nyx-muted border-b" style={{ borderColor: "hsl(var(--foreground))" }}>
        <span role="columnheader" className="col-span-1">No.</span>
        <span role="columnheader" className="col-span-4">Deliverable</span>
        <span role="columnheader" className="col-span-3">Format</span>
        <span role="columnheader" className="col-span-4">What it is</span>
      </div>
      <div role="rowgroup" data-reveal="stagger">
        {items.map((d, i) => (
          <div key={d.name} role="row" className="group grid grid-cols-12 gap-x-6 gap-y-1.5 py-6 border-b items-baseline" style={{ borderColor: line }}>
            <span role="cell" className="col-span-2 md:col-span-1 nyx-label tabular-nums nyx-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span role="cell" className="col-span-10 md:col-span-4 font-display font-semibold text-[1.3125rem] leading-[1.1] tracking-[-0.03em] transition-transform duration-700 ease-[var(--ease-nyx)] md:group-hover:translate-x-1.5">
              {d.name}
            </span>
            <span role="cell" className="col-start-3 col-span-10 md:col-start-auto md:col-span-3 nyx-label nyx-muted">
              {d.format}
            </span>
            <span role="cell" className="col-start-3 col-span-10 md:col-start-auto md:col-span-4 nyx-body nyx-muted">
              {d.desc}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
