import type { CSSProperties, ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. Lower = faster. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  /** Tailwind gap class (e.g. "gap-10"). Also applied between the two copies. */
  gap?: string;
  /** Fade the left and right edges with a mask (no blur). */
  edgeFade?: boolean;
  /** Accessible name for the strip. */
  label?: string;
}

/**
 * Infinite strip: pure CSS keyframes on a duplicated track. Pauses on hover;
 * reduced-motion users get a static, wrapped
 * row instead (see index.css). The duplicate copy is hidden from assistive tech.
 */
export function Marquee({ children, duration = 40, reverse = false, className = "", gap = "gap-10", edgeFade = true, label }: MarqueeProps) {
  return (
    <div
      className={`nyx-marquee-wrap relative overflow-hidden ${edgeFade ? "nyx-fade-x" : ""} ${className}`}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      <div
        className="nyx-marquee"
        style={{ ["--dur" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : undefined } as CSSProperties}
      >
        <div className={`flex shrink-0 items-center ${gap} pr-[var(--mq-gap,2.5rem)]`}>{children}</div>
        <div className={`flex shrink-0 items-center ${gap} pr-[var(--mq-gap,2.5rem)]`} aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
