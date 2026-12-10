import { useEffect, useRef } from "react";

/** Slow drifting specks behind the hero. Off for reduced motion; paused when the hero is off screen. */
export function HeroParticles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d")!;
    const dpr = 1; // soft specks need no retina pixels; 1x keeps the full-screen redraw cheap
    let w = 0, h = 0, raf = 0, on = true;
    const count = innerWidth < 768 ? 28 : 60;
    const ps = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00012, vy: -0.00005 - Math.random() * 0.00016,
      orange: Math.random() < 0.35, t: Math.random() * 6.28,
    }));
    const size = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50); last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.t += dt * 0.001;
        p.x += p.vx * dt + Math.sin(p.t) * 0.00004 * dt;
        p.y += p.vy * dt;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02; else if (p.x > 1.02) p.x = -0.02;
      }
      // Two batched paths (one per colour) instead of one fill per speck.
      for (const orange of [false, true]) {
        ctx.fillStyle = orange ? "#ff671e" : "#faf7f2";
        ctx.globalAlpha = orange ? 0.45 : 0.3;
        ctx.beginPath();
        for (const p of ps) {
          if (p.orange !== orange) continue;
          const x = p.x * w, y = p.y * h, r = p.r * (0.7 + 0.3 * Math.sin(p.t * 1.7));
          ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.283);
        }
        ctx.fill();
      }
      if (on) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      on = !!e?.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    size(); io.observe(cv); addEventListener("resize", size);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}
