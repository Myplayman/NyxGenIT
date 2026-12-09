import type { CSSProperties } from "react";
import { REVIEWS } from "@/lib/brand";

export const STAR = "M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z";

/** Google's "G" mark. */
export function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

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
      <GoogleG className="h-7 w-7 shrink-0" />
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
