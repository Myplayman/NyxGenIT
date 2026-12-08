import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoogleBadge } from "@/components/shared/GoogleBadge";
import { CountUp } from "@/components/shared/CountUp";
import { SplitReveal } from "@/components/nyx/Type";
import { openBooking } from "@/lib/popups";
import { SERVICES } from "@/lib/brand";
import { still } from "@/lib/pin";
import { SantaFlyby } from "./SantaFlyby";
import { HeadlineDecor } from "./HeadlineDecor";
import { Mascot } from "./Mascot";

const STATS = [
  { to: 186, suffix: "%", label: "Organic traffic growth for one client" },
  { to: 500, suffix: "+", label: "Projects delivered" },
  { to: 50, suffix: "+", label: "Specialists" },
];

/** Load-in delay in ms for the hero choreography (.nyx-load). */
const d = (ms: number) => ({ ["--d" as string]: ms }) as CSSProperties;

const CELL = 64; // the site grid's square (index.css)
const POOL = 24;

/**
 * Cells of the hero grid light up in the six service colours under the pointer and
 * fade out behind it. A fixed pool of squares, moved and faded with transform and
 * opacity only. Touch screens have no pointer to follow, so a cell lights now and
 * then on its own (and under a tap). None in finished-state mode.
 */
function useCellTrail(grid: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = grid.current;
    if (!el || still()) return;
    const pool = Array.from({ length: POOL }, (_, i) => {
      const c = document.createElement("i");
      c.className = "hero-cell";
      c.style.background = SERVICES[i % SERVICES.length].color;
      el.appendChild(c);
      return c;
    });
    let n = 0;
    let last = "";
    const light = (x: number, y: number, peak = 0.6) => {
      const w = el.clientWidth;
      const x0 = (((w - CELL) / 2) % CELL + CELL) % CELL; // the grid is centred, so its first line sits here
      const cx = x0 + Math.floor((x - x0) / CELL) * CELL;
      const cy = Math.floor(y / CELL) * CELL;
      const key = `${cx} ${cy}`;
      if (key === last) return;
      last = key;
      const c = pool[n++ % POOL];
      c.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      c.animate([{ opacity: peak }, { opacity: peak * 0.75, offset: 0.4 }, { opacity: 0 }], { duration: 1500, easing: "ease-out" });
    };
    const hero = el.parentElement!;
    let raf = 0;
    let px = 0;
    let py = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(() => ((raf = 0), light(px, py)));
    };
    const tap = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      light(e.clientX - r.left, e.clientY - r.top, 0.7);
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerdown", tap);
    // No hover (phones, tablets): a random cell every so often, only while the hero is on screen.
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting && matchMedia("(hover: none)").matches)
        timer = window.setInterval(() => light(Math.random() * el.clientWidth, Math.random() * el.clientHeight * 0.8, 0.35), 650);
    });
    io.observe(hero);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerdown", tap);
      cancelAnimationFrame(raf);
      clearInterval(timer);
      io.disconnect();
      pool.forEach((c) => c.remove());
    };
  }, [grid]);
}

/**
 * Home hero. The headline is live text (the LCP element) that says what we do in plain
 * words. The backdrop grid lights up under the pointer in the six service colours.
 */
export function Hero() {
  const grid = useRef<HTMLDivElement>(null);
  useCellTrail(grid);
  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 pb-10 text-[#faf7f2] md:pb-12"
      aria-labelledby="hero-title"
    >
      <div ref={grid} aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10 overflow-hidden" />
      <SantaFlyby />
      <div className="nyx-wrap relative flex flex-1 flex-col">
        <p className="nyx-label nyx-load" style={d(60)}>NyxGen Transitions, digital growth studio</p>

        <div className="mt-6 grid flex-1 grid-cols-12 content-end items-end gap-x-6 gap-y-6 md:mt-8">
          <div className="relative col-span-12 lg:col-span-10">
            <SplitReveal
              as="h1"
              id="hero-title"
              trigger="load"
              delay={0.1}
              className="nyx-display-xl hero-title"
              lines={[{ text: "We make it.", className: "hero-big" }, { text: "Then we make it work.", className: "nyx-grad-words" }]}
            />
            <HeadlineDecor titleId="hero-title" />
          </div>
          <div className="col-span-12 md:col-span-7 lg:col-span-6">
            <p className="nyx-lede nyx-muted-solid nyx-load nyx-load-solid max-w-[32rem]" style={d(900)}>
              SEO, paid ads, websites, CRM, AI and outbound calling from one team, so the leads we bring in land somewhere that turns them into sales. Based in India,
              working with clients worldwide.
            </p>
          </div>
          <div className="hero-cta nyx-load col-span-12 md:col-span-5 lg:col-span-6 md:justify-self-end" style={d(1000)}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 max-lg:items-end md:justify-end">
              <Button variant="primary" size="xl" onClick={openBooking} data-testid="button-hero-cta">
                Book a free discovery call
                <ArrowUpRight />
              </Button>
              <Mascot />
              <Link href="/work" className="group inline-flex min-h-11 items-center gap-2 font-bold" data-testid="button-hero-secondary">
                <span className="nyx-ulink">See our work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-45" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="nyx-load mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8 border-t border-white/15 pt-6" style={d(1100)}>
          <dl className="col-span-12 grid grid-cols-3 gap-4 max-md:gap-2 max-md:pr-16 md:col-span-9">{/* pr-16: room for the fixed WhatsApp button on phones */}
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-[0.8125rem] leading-snug text-[#faf7f2]/75">{s.label}</dt>
                <dd className="whitespace-nowrap font-display text-[clamp(1.25rem,min(5vw,7svh),4rem)] font-extrabold leading-none">
                  <CountUp to={s.to} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="col-span-12 md:col-span-3 md:justify-self-end">
            <GoogleBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
