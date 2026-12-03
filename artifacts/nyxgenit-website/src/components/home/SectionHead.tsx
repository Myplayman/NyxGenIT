import type { ReactNode } from "react";
import { SplitReveal, type RevealLine } from "@/components/nyx/Type";

/**
 * Section header on the 12-column grid: a small "(01) Label" line,
 * and an uppercase headline split into short lines that rise in on scroll.
 */
export function SectionHead({
  n,
  label,
  lines,
  id,
  lede,
}: {
  n: string;
  label: string;
  lines: RevealLine[];
  id: string;
  lede?: ReactNode;
}) {
  return (
    <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
      <div className="col-span-12 lg:col-span-8">
        <p className="nyx-label" data-reveal="up">
          <span className="tabular-nums" aria-hidden="true">({n})</span> {label}
        </p>
        <SplitReveal id={id} className="mt-5 md:mt-7 nyx-display-lg" lines={lines} />
      </div>
      {lede && (
        <div className="col-span-12 lg:col-span-4 nyx-lede nyx-muted max-w-md" data-reveal="up">
          {lede}
        </div>
      )}
    </div>
  );
}
