import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { desktopMotion } from "@/lib/motion";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Widest first. Every tone keeps ink text readable (4.5:1 or better). */
const RINGS = [
  { size: "126vmax", tone: "color-mix(in srgb, var(--orange-600), var(--orange))" },
  { size: "88vmax", tone: "var(--orange)" },
  { size: "57vmax", tone: "var(--orange-400)" },
  { size: "32vmax", tone: "var(--orange-300)" },
];

/** The O of "WORK." is the light switch. It takes the place of the real letter, which index.css masks out, so the headline stays plain text. */
export function HeroSwitch({ lit, onToggle }: { lit: boolean; onToggle: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={lit} aria-label="Hero lights" className="hero-switch" onClick={onToggle} data-testid="switch-hero-lights">
      <span />
    </button>
  );
}

/**
 * The lit hero: an orange copy of the stage that bursts out of the switch in rings, and gets sucked back into it.
 * One-shot CSS transitions, so nothing runs while it rests; Safari has its own, GPU-only version (index.css). With a mouse, the rings lean with the pointer like a tunnel.
 */
export function HeroLights({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const stage = box.current?.parentElement;
    const knob = stage?.querySelector<HTMLElement>(".hero-switch");
    if (!stage || !knob) return;
    const aim = () => {
      // offsets, not getBoundingClientRect: the switch may be mid-animation
      let x = knob.offsetWidth / 2, y = knob.offsetHeight / 2;
      for (let el: HTMLElement | null = knob; el && el !== stage; el = el.offsetParent as HTMLElement | null) { x += el.offsetLeft; y += el.offsetTop; }
      box.current?.style.setProperty("--sx", `${x}px`);
      box.current?.style.setProperty("--sy", `${y}px`);
    };
    aim();
    const ro = new ResizeObserver(aim);
    ro.observe(stage);
    ro.observe(knob);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const stage = box.current?.parentElement;
    if (!stage || !desktopMotion() || document.documentElement.dataset.safari !== undefined) return;
    const lean = (e: PointerEvent) => {
      rings.current?.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
      rings.current?.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    stage.addEventListener("pointermove", lean, { passive: true });
    return () => stage.removeEventListener("pointermove", lean);
  }, []);
  return (
    <div ref={box} aria-hidden="true" inert className="hero-lit pointer-events-none absolute inset-0 z-[1] flex flex-col overflow-hidden text-[#0b0b0f]">
      <div ref={rings} className="absolute inset-0 -z-10">
        <span className="hero-ring hero-flood" style={v({ "--size": "40vmax", "--i": 0, background: "var(--front)" })} />
        {RINGS.map((r, i) => <span key={r.size} className="hero-ring" style={v({ "--size": r.size, "--i": i, background: r.tone })} />)}
      </div>
      {children}
    </div>
  );
}
