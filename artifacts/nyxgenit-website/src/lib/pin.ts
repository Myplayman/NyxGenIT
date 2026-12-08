/**
 * Scroll-pinned scenes. A `.pin-sec` section is several screens tall and holds one
 * sticky, screen-high `.pin` stage; scrolling through the section moves a progress
 * value p from 0 to 1, and each scene turns p into transforms and opacity.
 * The section's CSS height sets how long its scene lasts.
 *
 * One passive scroll listener and one requestAnimationFrame for every scene; scenes
 * off screen are skipped. Visitors who prefer reduced motion get `html.rm`: sections
 * collapse to normal height and show their finished state. Low-end devices still get
 * the scenes: they only move transform and opacity, which phones composite cheaply.
 */
import { useEffect, useLayoutEffect, type RefObject } from "react";
import { wantsLessMotion } from "./perf";

type Scene = { el: HTMLElement; fn: (p: number) => void; layout?: () => void; p: number };

const scenes = new Set<Scene>();
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Where p sits between a and b, as 0..1. */
export const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const backOut = (t: number) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);

/** Finished-state mode: the visitor asked for reduced motion. */
export const still = (): boolean => typeof window === "undefined" || wantsLessMotion();
if (typeof document !== "undefined" && still()) document.documentElement.classList.add("rm");

let vh = typeof window !== "undefined" ? window.innerHeight : 800;
let ticking = false;
let started = false;

function update(force = false) {
  for (const s of scenes) {
    const r = s.el.getBoundingClientRect();
    if (r.bottom < -60 || r.top > vh + 60) continue;
    const total = r.height - vh;
    const p = total > 0 ? clamp(-r.top / total) : 0;
    if (force || Math.abs(p - s.p) > 0.0004) {
      s.p = p;
      s.fn(p);
    }
  }
}

function layoutAll() {
  vh = window.innerHeight;
  scenes.forEach((s) => s.layout?.());
  update(true);
}

function start() {
  if (started) return;
  started = true;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    },
    { passive: true },
  );
  let t: ReturnType<typeof setTimeout>;
  // Phones fire resize as the address bar slides; only re-measure once it settles.
  window.addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(layoutAll, 120);
  });
  document.fonts?.ready.then(layoutAll);
}

/**
 * Drive a scene from scroll. `fn(p)` must only write transform, opacity or classes.
 * `layout` re-measures positions (on mount, resize and font load).
 * In finished-state mode the scene is drawn once, at `finalP`.
 */
export function usePin(ref: RefObject<HTMLElement | null>, fn: (p: number) => void, layout?: () => void, finalP = 1): void {
  // Layout effect: the first frame already shows the scene's start state, never a flash of the end state.
  const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
  useIso(() => {
    const el = ref.current;
    if (!el) return;
    layout?.();
    if (still()) {
      fn(finalP);
      return;
    }
    const s: Scene = { el, fn, layout, p: -1 };
    scenes.add(s);
    start();
    update(true);
    return () => {
      scenes.delete(s);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Scroll the page so a scene shows progress p (used by buttons inside a scene). */
export function scrollToProgress(el: HTMLElement, p: number): void {
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * p, behavior: still() ? "auto" : "smooth" });
}
