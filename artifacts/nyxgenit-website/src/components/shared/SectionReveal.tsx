import { createElement, type CSSProperties, type ReactNode } from "react";

/**
 * Entrance reveals, CSS-driven (see lib/reveal.ts and index.css "Motion").
 * The props of the old animation wrappers are accepted so call sites stay
 * unchanged; only `delay` and `className` still matter.
 */

type RevealAs = "div" | "li" | "ul" | "ol" | "section" | "article" | "tbody" | "tr";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  [legacy: string]: unknown;
}

export function SectionReveal({ children, className = "", delay = 0 }: SectionRevealProps) {
  return (
    <div className={className} data-reveal="up" style={{ ["--d" as string]: Math.round(delay * 1000) } as CSSProperties}>
      {children}
    </div>
  );
}

/** Staggered group: its direct children rise in sequence. */
export function RevealGroup({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: RevealAs;
  [legacy: string]: unknown;
}) {
  return createElement(as, { className, "data-reveal": "stagger" }, children);
}

export function RevealItem({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: RevealAs;
  [legacy: string]: unknown;
}) {
  return createElement(as, { className }, children);
}

/** Light parallax (CSS scroll-driven; static where unsupported). */
export function ScrollParallax({ children, className = "" }: { children: ReactNode; className?: string; [legacy: string]: unknown }) {
  return (
    <div className={className} data-parallax="">
      {children}
    </div>
  );
}
