import { createElement, Fragment, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type RevealLine = string | { text: string; className?: string };

interface SplitRevealProps {
  lines: RevealLine[];
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  className?: string;
  lineClassName?: string;
  /** "load" plays on mount (hero); "scroll" waits until in view. */
  trigger?: "load" | "scroll";
  /** Delay in seconds. */
  delay?: number;
  /** Optional node appended to the final line (e.g. an orange full stop). */
  tail?: ReactNode;
  id?: string;
}

/**
 * Masked headline: each word rises from behind its own clip, in sequence (CSS in
 * index.css, "Motion"; lib/reveal.ts starts the scroll ones). Each word is an
 * unbreakable block, shrunk to fit its column. The text is real and visible
 * without JavaScript. A line with a dimmed class is set in the muted second half.
 */
export function SplitReveal({
  lines,
  as = "h2",
  className = "",
  lineClassName = "",
  trigger = "scroll",
  delay = 0,
  tail,
  id,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  // Each word is an unbreakable block, so a long word in a narrow column would stick out over the
  // text beside it. Shrink the heading just enough for its widest word to fit the column.
  useLayoutEffect(() => {
    const el = ref.current;
    const col = el?.parentElement;
    if (!el || !col) return;
    let live = true;
    const fit = () => {
      if (!live) return;
      el.style.fontSize = "";
      const cs = getComputedStyle(col);
      const avail = col.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const widest = Math.max(0, ...Array.from(el.querySelectorAll<HTMLElement>(".nyx-mask"), (m) => m.offsetWidth));
      if (avail > 0 && widest > avail) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * avail * 0.98) / widest}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(col);
    document.fonts?.ready.then(fit);
    return () => {
      live = false;
      ro.disconnect();
    };
  }, []);
  let w = 0;
  const content = lines.map((line, li) => {
    const text = typeof line === "string" ? line : line.text;
    const rawCls = typeof line === "string" ? "" : line.className ?? "";
    const soft = /text-(foreground|black|white)\/|opacity-/.test(rawCls);
    const cls = soft ? "nyx-serif nyx-muted" : rawCls;
    const words = text.split(" ");
    return (
      // The space keeps lines apart in the text (screen readers, search); it collapses visually between blocks.
      <Fragment key={li}>
      {li > 0 ? " " : null}
      <span className={`block ${lineClassName} ${cls}`}>
        {words.map((word, wi) => (
          <Fragment key={wi}>
            <span className="nyx-mask">
              <span style={{ ["--w" as string]: w++ } as CSSProperties}>
                {word}
                {li === lines.length - 1 && wi === words.length - 1 ? tail : null}
              </span>
            </span>
            {wi < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
      </Fragment>
    );
  });

  const motion = trigger === "load" ? { className: `${className} nyx-load-mask` } : { className, "data-reveal": "mask" };
  return createElement(as, { ...motion, id, ref, style: { ["--d" as string]: Math.round(delay * 1000) } as CSSProperties }, content);
}

/** Large statement paragraph. Fades up once in view (no per-word scrubbing). */
export function ScrubText({
  text,
  className = "",
  as = "p",
}: {
  text: string;
  className?: string;
  as?: "p" | "h2" | "div";
  highlight?: string[];
  highlightClassName?: string;
}) {
  return createElement(as, { className, "data-reveal": "up" }, text);
}

/** Small uppercase index label, e.g. "(02) — Core service". */
export function SectionIndex({
  n,
  children,
  className = "",
}: {
  n?: string;
  children: ReactNode;
  className?: string;
  color?: string;
}) {
  return (
    <div className={`nyx-label flex items-center gap-3 nyx-muted ${className}`}>
      {n && <span className="tabular-nums">{n}</span>}
      <span className="h-px w-8 bg-[var(--mark)]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
