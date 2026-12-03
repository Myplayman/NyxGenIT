import { forwardRef, useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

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
  /** Show a pause / play button for the auto-scrolling strip. */
  controls?: boolean;
}

/**
 * Infinite strip: pure CSS keyframes on a duplicated track. Pauses on hover and
 * with its pause button; reduced-motion and lite devices get a static, wrapped
 * row instead (see index.css). The duplicate copy is hidden from assistive tech.
 */
export const Marquee = forwardRef<HTMLDivElement, MarqueeProps>(function Marquee(
  { children, duration = 40, reverse = false, className = "", gap = "gap-10", edgeFade = true, label, controls = false },
  ref,
) {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className={`nyx-marquee-wrap relative overflow-hidden ${edgeFade ? "nyx-fade-x" : ""} ${className}`}
      data-paused={paused || undefined}
      role={label ? "region" : undefined}
      aria-label={label}
    >
      <div
        ref={ref}
        className="nyx-marquee"
        style={{ ["--dur" as string]: `${duration}s`, animationDirection: reverse ? "reverse" : undefined } as CSSProperties}
      >
        <div className={`flex shrink-0 items-center ${gap} pr-[var(--mq-gap,2.5rem)]`}>{children}</div>
        <div className={`flex shrink-0 items-center ${gap} pr-[var(--mq-gap,2.5rem)]`} aria-hidden="true" inert>
          {children}
        </div>
      </div>
      {controls && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? `Play ${label ?? "scrolling strip"}` : `Pause ${label ?? "scrolling strip"}`}
          className="nyx-marquee-ctl absolute right-2 bottom-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#0b0b0f]/80 text-[#faf7f2] border border-white/15 backdrop-blur hover:border-[var(--orange)]"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  );
});
