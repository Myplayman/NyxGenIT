/**
 * Site-wide scroll reveals: one IntersectionObserver, one MutationObserver.
 *
 * Components only add `data-reveal="up|fade|mask|img|line|stagger"`; this
 * module marks each element `.is-in` the first time it nears the viewport.
 * CSS (index.css, "Motion") hides unrevealed elements only while
 * <html class="js-motion"> is set, which happens here and only on full-tier
 * devices without reduced motion. No JS / failed JS → everything is visible.
 */
import { isLite } from "./perf";

export function startReveals(): void {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  if (isLite() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
  );

  const scan = (root: ParentNode) => {
    root.querySelectorAll?.("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
  };

  new MutationObserver((records) => {
    for (const r of records) {
      r.addedNodes.forEach((n) => {
        if (n.nodeType !== 1) return;
        const el = n as Element;
        if (el.matches("[data-reveal]:not(.is-in)")) io.observe(el);
        scan(el);
      });
    }
  }).observe(document.body, { childList: true, subtree: true });

  document.documentElement.classList.add("js-motion");
  scan(document);
}
