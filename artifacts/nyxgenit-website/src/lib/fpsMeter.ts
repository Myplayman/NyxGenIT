/**
 * Hidden speed meter: add ?fps to any URL. Records frame times while the page
 * scrolls, per section of <main>, so a visitor's own device (real Safari,
 * which our test machines can't run) can show where frames drop. Loaded only
 * with ?fps (see main.tsx), so nobody else downloads it.
 */
type Stat = { frames: number; ms: number; slow: number; worst: number };

const SLOW = 34; // ms: two missed frames at 60 Hz, a stutter people notice

export function start(): void {
  let stats = new Map<string, Stat>();
  let now: number[] = [];

  const box = document.createElement("div");
  box.setAttribute("aria-hidden", "true");
  // Solid dark panel: readable over both the dark and the light sections.
  box.style.cssText =
    "position:fixed;left:8px;top:8px;z-index:2147483647;max-width:min(92vw,26rem);padding:8px 10px;border-radius:8px;background:rgb(0 0 0/.88);color:#fff;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;pointer-events:none;white-space:pre-wrap";
  const text = document.createElement("div");
  const buttons = document.createElement("div");
  buttons.style.cssText = "margin-top:6px;display:flex;gap:6px";
  const button = (label: string, onClick: () => void) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "pointer-events:auto;padding:4px 10px;border-radius:6px;background:#ff671e;color:#000;font:inherit;font-weight:700";
    b.onclick = onClick;
    buttons.append(b);
    return b;
  };
  const copy = button("Copy", () => {
    void navigator.clipboard?.writeText(report()).then(() => (copy.textContent = "Copied"), () => (copy.textContent = "Copy failed"));
  });
  button("Reset", () => {
    stats = new Map();
    copy.textContent = "Copy";
  });
  box.append(text, buttons);
  document.body.append(box);

  const sectionAt = (y: number): string => {
    const all = [...document.querySelectorAll<HTMLElement>("main > *")];
    const i = all.findIndex((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= y && r.bottom > y;
    });
    if (i < 0) return "outside main";
    const el = all[i];
    return el.id || el.getAttribute("aria-labelledby") || `section ${i + 1}`;
  };

  const report = (): string => {
    const d = document.documentElement;
    const fps = now.length > 1 ? Math.round((1000 * (now.length - 1)) / (now[now.length - 1] - now[0])) : 0;
    const rows = [...stats]
      .map(([name, s]) => ({ name, fps: Math.round((1000 * s.frames) / s.ms), ...s }))
      .sort((a, b) => a.fps - b.fps)
      .map((r) => `${r.name.slice(0, 18).padEnd(18)} ${String(r.fps).padStart(3)} fps ${String(r.slow).padStart(3)} slow ${String(Math.round(r.worst)).padStart(4)} ms`);
    return [
      `now ${fps} fps   ${location.pathname}${location.search}`,
      `perf=${d.dataset.perf} safari=${d.dataset.safari !== undefined ? "yes" : "no"} dpr=${devicePixelRatio} ${innerWidth}x${innerHeight}`,
      navigator.userAgent.replace(/^Mozilla\/5\.0 /, "").slice(0, 110),
      `while scrolling, worst first (slow = frames over ${SLOW} ms):`,
      ...(rows.length ? rows : ["  scroll the page to start"]),
    ].join("\n");
  };

  let last = performance.now();
  let lastY = scrollY;
  let shown = 0;
  const tick = (t: number) => {
    const dt = t - last;
    last = t;
    now.push(t);
    now = now.filter((x) => t - x <= 1000);
    // Only frames where the page moved count: an idle page draws few frames by design.
    if (scrollY !== lastY && dt < 1000) {
      const name = sectionAt(innerHeight / 2);
      const s = stats.get(name) ?? { frames: 0, ms: 0, slow: 0, worst: 0 };
      s.frames++;
      s.ms += dt;
      if (dt > SLOW) s.slow++;
      s.worst = Math.max(s.worst, dt);
      stats.set(name, s);
    }
    lastY = scrollY;
    // Redraw the box 4 times a second: updating it every frame would cost frames itself.
    if (t - shown > 250) {
      text.textContent = report();
      shown = t;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
