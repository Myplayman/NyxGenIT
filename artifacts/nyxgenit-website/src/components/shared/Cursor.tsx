import { useEffect, useRef, useState } from "react";
import { motionAllowed } from "@/lib/motion";

const HOVER = 'a, button, [role="button"], label, summary, select, img, [data-cursor="hover"]';
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]';

/**
 * Gradient cursor bubble. Mouse only (never touch), off for reduced motion and
 * lite devices. One rAF loop that sleeps when the bubble has caught up;
 * moved with transform only, so it never causes layout or shift.
 * Elements can opt in with data-cursor="view" (shows a "View" label) or "hover".
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [on] = useState(
    () => typeof window !== "undefined" && motionAllowed() && window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );

  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    const root = document.documentElement;
    let x = -100, y = -100, tx = -100, ty = -100;
    let raf = 0;
    let seen = false;

    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        root.classList.add("has-cursor");
        el.dataset.hidden = "false";
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onOver = (e: Event) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      el.dataset.state = t.closest(TEXT) ? "text" : t.closest('[data-cursor="view"]') ? "view" : t.closest(HOVER) ? "hover" : "";
    };
    const onLeave = () => (el.dataset.hidden = "true");
    const onEnter = () => (el.dataset.hidden = "false");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div ref={ref} className="nyx-cursor" data-hidden="true" aria-hidden="true">
      <div className="nyx-cursor-dot" />
      <span className="nyx-cursor-label">View</span>
    </div>
  );
}
