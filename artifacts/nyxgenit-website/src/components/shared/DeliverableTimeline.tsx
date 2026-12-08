export interface TimelinePhase {
  /** Short label e.g. "Day 1", "Day 30", "Day 90". */
  label: string;
  title: string;
  items: string[];
}

interface DeliverableTimelineProps {
  phases: TimelinePhase[];
  className?: string;
  /** Kept for API compatibility — colours follow the surrounding surface. */
  tone?: "ink" | "paper";
}

/** "What you get by Day 1 / 30 / 90": a rule draws in, phases rise behind it. */
export function DeliverableTimeline({ phases, className = "" }: DeliverableTimelineProps) {
  const line = "hsl(var(--foreground) / 0.18)";
  return (
    <div className={`relative ${className}`}>
      <span data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-foreground" aria-hidden="true" />
      <ol className="grid md:grid-cols-3 gap-x-6" data-reveal="stagger">
        {phases.map((p, i) => (
          <li key={p.label} className={`pt-8 pb-10 md:pb-0 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < phases.length - 1 ? "border-b md:border-b-0" : ""}`} style={{ borderColor: line }}>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 bg-[var(--mark)]" aria-hidden="true" />
              <span className="nyx-label">{p.label}</span>
            </div>
            <h3 className="mt-6 nyx-h3 max-w-[16ch]">{p.title}</h3>
            <ul className="mt-6 space-y-2.5">
              {p.items.map((it) => (
                <li key={it} className="flex items-start gap-3 nyx-body nyx-muted">
                  <span className="mt-[0.8em] h-px w-3 shrink-0 bg-current" aria-hidden="true" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
