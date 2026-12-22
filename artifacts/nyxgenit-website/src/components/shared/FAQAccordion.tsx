import { useId, useState } from "react";
import { faqJsonLd } from "@/lib/seo";

export interface FAQItem {
  q: string;
  a: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
  /** Kept for API compatibility — colours follow the surrounding surface. */
  tone?: "ink" | "paper";
  /** Index of the item open on first render. Pass `null` for all-collapsed. */
  defaultOpenIndex?: number | null;
}

/**
 * Accessible FAQ accordion, one item open at a time. Answers stay in the DOM
 * (crawlable); closed panels are collapsed with CSS grid rows and made inert.
 */
export function FAQAccordion({ items, className = "", defaultOpenIndex = 0 }: FAQAccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpenIndex);
  const uid = useId();
  const line = "hsl(var(--foreground) / 0.18)";

  return (
    <div className={`border-t ${className}`} style={{ borderColor: line }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)).replace(/</g, "\\u003c") }} />
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${uid}-panel-${i}`;
        const btnId = `${uid}-btn-${i}`;
        return (
          <div key={i} className="border-b" style={{ borderColor: line }}>
            <h3>
              <button
                id={btnId}
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="group w-full grid grid-cols-[2.25rem_1fr_1.5rem] md:grid-cols-[3.5rem_1fr_1.5rem] items-baseline gap-3 py-6 text-left"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="nyx-label tabular-nums nyx-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-sans font-bold text-[1.125rem] md:text-[1.375rem] leading-[1.2] tracking-[-0.025em] transition-colors group-hover:text-foreground/70">
                  {item.q}
                </span>
                <span className="relative h-4 w-4 self-center justify-self-end" aria-hidden="true">
                  <span className={`absolute left-0 top-1/2 h-px w-4 transition-colors ${isOpen ? "bg-[var(--mark)]" : "bg-current"}`} />
                  <span
                    className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-500 ease-[var(--ease-nyx)] ${isOpen ? "scale-y-0" : ""}`}
                  />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="nyx-disclose" data-open={isOpen} inert={!isOpen}>
              <div>
                <p className="pb-7 pl-[calc(2.25rem+0.75rem)] md:pl-[calc(3.5rem+0.75rem)] pr-8 nyx-body nyx-muted max-w-3xl">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
