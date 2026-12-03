import type { CSSProperties } from "react";
import { REVIEWS } from "@/lib/brand";

export const STAR = "M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z";

/** Review rating, set in type: "4.8 ★★★★★ Google reviews". */
export function GoogleBadge({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const pct = Math.round((REVIEWS.rating / REVIEWS.outOf) * 100);
  return (
    <a
      href={REVIEWS.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 ${className}`}
      style={style}
      aria-label={`Rated ${REVIEWS.rating} out of ${REVIEWS.outOf} on ${REVIEWS.source}, read our reviews (opens in a new tab)`}
    >
      <span className="font-display font-semibold text-[1.75rem] leading-none tracking-[-0.04em] tabular-nums">{REVIEWS.rating}</span>
      <span className="flex flex-col gap-1">
        <svg viewBox="0 0 120 24" width="80" height="16" aria-hidden="true">
          <defs>
            <linearGradient id="nyx-star-fill" x1="0" x2="1" y1="0" y2="0">
              <stop offset={`${pct}%`} stopColor="#ff671e" />
              <stop offset={`${pct}%`} stopColor="rgba(244,241,234,0.25)" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={STAR} transform={`translate(${i * 24} 0)`} fill="url(#nyx-star-fill)" />
          ))}
        </svg>
        <span className="text-xs nyx-muted nyx-link w-fit">{REVIEWS.source} reviews</span>
      </span>
    </a>
  );
}
