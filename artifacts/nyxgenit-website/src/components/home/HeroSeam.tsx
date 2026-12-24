import { useLayoutEffect, useRef, type ReactNode } from "react";
import { motionAllowed } from "@/lib/motion";

const REST = 0.42; // where the edge settles, in stage widths from the left
const DARK = 1.7; // fully off the right side

type Point = [number, number];
/** How far the wave stands out at `y` px along the edge. Repeats every `period` px. */
const ripple = (y: number, period: number) => {
  const t = (y / period) * 2 * Math.PI;
  return period * 0.045 * (Math.sin(t) + 0.38 * Math.sin(2 * t + 1.1) + 0.18 * Math.sin(3 * t + 2.6));
};
/** A smooth curve through `points`, closed around `ends` on the lit side. */
const shape = (points: Point[], ends: Point[]) =>
  `path("M${points[0]}${points.slice(1).map(([x, y], i) => `Q${points[i]} ${(points[i][0] + x) / 2} ${(points[i][1] + y) / 2}`).join("")}L${ends.join("L")}Z")`;

/**
 * The lit half of the hero: an orange copy of the stage with a liquid edge. It pours in once the headline is up. A
 * pointer or tap near it, or a scroll, makes it slosh a little; it never chases the pointer.
 *
 * Chrome also lets it drift, by moving finished layers only: the wave is cut once per size, its box slides along the
 * edge, and the copy inside slides back by the same amount, so the words stand still and no frame repaints them.
 * Firefox drops to half its frames with that tilted cut, and Safari can't be measured here, so they (and lite devices
 * and reduced motion, which get no motion at all) have the wave cut straight into the page: free while it rests.
 * Either way, frames run here only while the liquid is disturbed.
 */
export function HeroSeam({ children }: { children: ReactNode }) {
  const lit = useRef<HTMLDivElement>(null);
  const under = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = lit.current, back = under.current, words = copy.current;
    const stage = box?.parentElement;
    if (!box || !back || !words || !stage) return;
    const moves = motionAllowed(), safari = document.documentElement.dataset.safari !== undefined;
    const drifts = moves && !safari && !CSS.supports("-moz-appearance", "none");
    if (drifts) box.dataset.drift = back.dataset.drift = "";
    // x: the edge's middle. push and rock: how far the waves are shoved along the edge and across it, in px.
    let x = moves ? DARK : REST, push = 0, rock = 0, vx = 0, vp = 0, vr = 0;
    let raf = 0, last = 0, w = 1, h = 1, len = 1, period = 1;
    const clamp = (v: number, most: number) => Math.max(-most, Math.min(most, v));

    /** Puts a wave on the edge. (nx, ny) points across the edge towards the light; (-ny, nx) runs down it. */
    const lay = (el: HTMLElement, tall: number, shove: number, across: number) => {
      const nx = h / len, ny = w / len, top = (((shove % period) + period) % period) - 0.6 * len - period;
      if (!drifts) {
        const at = (a: number, s: number): Point => [x * w + a * nx - s * ny, h / 2 + a * ny + s * nx];
        const points: Point[] = [];
        for (let s = -0.7 * len; s <= 0.7 * len; s += period / 14) points.push(at(tall * ripple(s - top, period) + across, s));
        el.style.setProperty("--wave", shape(points, [at(2 * len, 0.7 * len), at(2 * len, -0.7 * len)]));
        return "";
      }
      const a = across - period * 0.1 * tall, ox = x * w + a * nx - top * ny, oy = h / 2 + a * ny + top * nx;
      el.style.transform = `matrix(${tall * nx},${tall * ny},${-ny},${nx},${ox},${oy})`;
      return `matrix(${nx},${-ny},${ny},${nx},${-(nx * ox + ny * oy)},${ny * ox - nx * oy})`; // undoes it, for tall = 1
    };
    const place = () => {
      // Only the dark wave swells: Chrome keeps the words blurred if the box around them is ever stretched.
      const stir = Math.min(1, Math.abs(vx) * 0.5 + Math.hypot(rock, vr / 5) / (period * 0.035));
      words.style.transform = lay(box, 1, push, rock);
      lay(back, 1.15 + 0.7 * stir, push * 0.6 + period * 0.45, rock * 0.4 - period * 0.035);
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      vx += ((REST - x) * 60 - vx * 11) * dt; x += vx * dt;
      vr += (-rock * 26 - vr * 3.4) * dt; rock = clamp(rock + vr * dt, period * 0.035);
      vp -= vp * 2.2 * dt; push += vp * dt;
      const still = Math.max(Math.abs(REST - x), Math.abs(vx)) < 0.001 && Math.max(Math.abs(rock), Math.abs(vr), Math.abs(vp)) < 0.5;
      if (still) { x = REST; rock = vx = vp = vr = raf = 0; } else raf = requestAnimationFrame(tick);
      place();
    };
    const disturb = (along: number, across: number) => {
      vp = clamp(vp + along, 260);
      vr = clamp(vr + across, period * 0.17);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    const size = () => {
      ({ width: w, height: h } = stage.getBoundingClientRect()); // exact: a rounded height would set the copy a hair off the words under it
      len = Math.hypot(w, h);
      period = Math.min(700, Math.max(300, len * 0.42));
      words.style.width = `${w}px`; words.style.height = `${h}px`;
      if (drifts) {
        const wide = len * 1.3, tall = len * 1.2 + period * 2, step = period / 14, points: Point[] = [];
        for (let y = -step; y <= tall + step; y += step) points.push([period * 0.1 + ripple(y, period), y]);
        for (const el of [box, back]) {
          el.style.width = `${wide}px`; el.style.height = `${tall}px`;
          el.style.setProperty("--tide", `${period}px`);
          el.style.setProperty("--wave", shape(points, [[wide, tall], [wide, -step]]));
        }
      }
      place();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(stage);

    const off = new AbortController();
    const on = { passive: true, signal: off.signal };
    let px = 0, py = 0, sy = 0;
    const near = (e: PointerEvent) => Math.max(0, 1 - Math.abs((e.pageX - REST * w) * h + (e.pageY - h / 2) * w) / len / (len * 0.2));
    let open: ReturnType<typeof setTimeout> | undefined;
    const pour = () => {
      if (document.querySelector("#nyx-boot:not(.done)")) { open = setTimeout(pour, 100); return; } // Safari's loading screen can outlast the wait
      sy = scrollY;
      disturb(0, 0);
      addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return; // a finger that moves is scrolling
        const dx = e.pageX - px, dy = e.pageY - py, n = near(e);
        px = e.pageX; py = e.pageY;
        if (n && Math.hypot(dx, dy) < 200) disturb(((dy * h - dx * w) / len) * n * 0.8, ((dx * h + dy * w) / len) * n * 0.6);
      }, on);
      addEventListener("pointerup", (e) => { const n = near(e); if (n) disturb(0, n * 90); }, on);
      if (drifts) addEventListener("scroll", () => { // elsewhere nothing may run while the page scrolls
        const dy = scrollY - sy;
        sy = scrollY;
        if (sy < h) disturb(dy * 0.5, clamp(dy, 40) * -0.5);
      }, on);
    };
    if (moves) open = setTimeout(pour, 1100);
    return () => {
      clearTimeout(open);
      cancelAnimationFrame(raf);
      ro.disconnect();
      off.abort();
    };
  }, []);
  return (
    <>
      {/* A darker wave peeking out behind the edge, at its own pace: it gives the liquid its depth. Under the cream words. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden">
        <div ref={under} className="hero-tide-box"><div className="hero-tide hero-tide-slow bg-[#a83606]" /></div>
      </div>
      <div aria-hidden="true" inert className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <div ref={lit} className="hero-tide-box">
          <div className="hero-tide">
            <div className="hero-tide-back">
              {/* The ring of orange runs past the stage, so its straight sides come from the frame above and stay crisp. */}
              <div ref={copy} className="hero-tide-words absolute left-0 top-0 flex origin-top-left flex-col text-[#0b0b0f] shadow-[0_0_0_4px_var(--orange)]">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
