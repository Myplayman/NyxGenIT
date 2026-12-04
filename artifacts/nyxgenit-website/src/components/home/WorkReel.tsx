import { useEffect, useRef, useState } from "react";
import { desktopMotion, scrollToY } from "@/lib/motion";

/** Client videos (public/videos/work, 720p h264 with a poster each). Tags are only what the videos themselves show. */
export const REELS = [
  { slug: "tfix-quesabirria", name: "Taste the Fix", tags: ["Casa Umami", "Food reel", "0:17"] },
  { slug: "sbc-f1", name: "SBC Card & Game Day", tags: ["Conroe, TX", "Event promo", "0:20"] },
  { slug: "cinematic-edit", name: "Cinematic Edit", tags: ["Lift City", "Automotive", "0:16"] },
  { slug: "dragon-bowl", name: "Dragon Bowl", tags: ["After-school meal", "Restaurant promo", "0:20"] },
  { slug: "fraziers-remodeling", name: "Frazier's Remodeling", tags: ["Kitchen remodel", "Ad", "0:14"], wide: true },
  { slug: "bowie-designs", name: "Bowie Designs", tags: ["Event decor", "Promo", "0:26"] },
] as { slug: string; name: string; tags: string[]; wide?: boolean }[];

const N = REELS.length;
/** Lens map for the refraction filter: neutral in the middle, bending harder toward and past the card edge. */
const LENS = "data:image/png;base64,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";
const src = (slug: string, ext: "mp4" | "jpg") => `/videos/work/${slug}.${ext}`;
const no = (i: number) => `N°${String(i + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
const btn = "inline-flex items-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const chip = "rounded-md border border-white/15 bg-white/[0.06] px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/80";

/**
 * The glass card: a blurred copy of the poster fills the glass and the reel sits sharp
 * on it. With `row`, two stills from the same reel flank it. The rim catches light.
 */
function Glass({ r, video, row, className = "" }: { r: (typeof REELS)[number]; video?: boolean; row?: boolean; className?: string }) {
  const tile = `reel-tile ${r.wide ? "reel-tile-wide" : ""}`;
  const still = (k: "b" | "c") => row && !r.wide && <img src={`/videos/work/${r.slug}-${k}.jpg`} alt="" loading="lazy" decoding="async" className={tile} />;
  return (
    <div className={`reel-glass ${className}`}>
      <div data-media className="absolute inset-0 flex items-center justify-center gap-[1.6%]">
        <img src={src(r.slug, "jpg")} alt="" className="reel-plate" loading="lazy" decoding="async" />
        {still("b")}
        {video ? (
          <video src={src(r.slug, "mp4")} poster={src(r.slug, "jpg")} muted loop playsInline preload="none" className={tile} />
        ) : (
          <img src={src(r.slug, "jpg")} alt="" loading="lazy" decoding="async" className={tile} />
        )}
        {still("c")}
      </div>
      <span className="reel-rim" aria-hidden="true" />
    </div>
  );
}

/**
 * Selected work. On desktop with motion the section pins and scrolling browses the
 * reels: one glass card that morphs from project to project (an SVG displacement
 * plus a colour split that peaks mid-change), a project index on the
 * right and Play / All work / Skip work controls. Elsewhere it is a swipeable row.
 * Both open the same viewer, which plays each reel with sound.
 */
export function WorkReel() {
  const root = useRef<HTMLElement>(null);
  const [pinned] = useState(desktopMotion);
  const [active, setActive] = useState(0);
  const [view, setView] = useState<number | "all" | null>(null);

  const span = () => {
    const el = root.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    return { top, run: el.offsetHeight - window.innerHeight };
  };
  const goTo = (i: number) => {
    const { top, run } = span();
    scrollToY(top + (run * Math.max(0, Math.min(N - 1, i))) / (N - 1));
  };
  const skip = () => {
    const { top } = span();
    scrollToY(top + root.current!.offsetHeight);
  };

  useEffect(() => {
    const sec = root.current;
    if (!pinned || !sec) return;
    const cards = [...sec.querySelectorAll<HTMLElement>("[data-card]")];
    const videos = cards.map((c) => c.querySelector("video")!);
    const [wide, narrow] = sec.querySelectorAll("feDisplacementMap");
    let f = 0;
    let shown = -1;
    let raf = 0;
    let on = false;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let last = "";
    let then = performance.now();

    const goal = () => {
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const raw = p * (N - 1);
      const i = Math.min(N - 2, Math.floor(raw));
      const t = raw - i;
      return i + t * t * (3 - 2 * t); // smoothstep: rests on each project, glides between them
    };

    const frame = () => {
      raf = on ? requestAnimationFrame(frame) : 0;
      const now = performance.now();
      const ease = 1 - Math.pow(0.86, Math.min(4, (now - then) / 16.7)); // same feel at any frame rate
      then = now;
      const g = goal();
      const v = (g - f) * ease;
      f = Math.abs(g - f) < 0.0004 ? g : f + v;
      px += (tx - px) * ease * 0.6;
      py += (ty - py) * ease * 0.6;
      const sig = `${f.toFixed(4)} ${px.toFixed(3)} ${py.toFixed(3)}`;
      if (sig === last) return; // settled: nothing to redraw
      last = sig;
      // Morph: every card sits in the same spot. While the reel changes, the glass bulges
      // like a thick lens (red bends more than blue at the edges) and the next reel
      // cross-fades in under the strongest bend; at rest the card is clean.
      const t = f - Math.floor(f);
      const m = Math.min(1, 4 * t * (1 - t) + Math.abs(v) * 10);
      if (m > 0.01) {
        wide.setAttribute("scale", String(m * 0.17));
        narrow.setAttribute("scale", String(m * 0.15));
      }
      cards.forEach((c, i) => {
        const d = i - f;
        const a = Math.abs(d);
        c.style.filter = a < 1 && m > 0.01 ? "url(#reel-refract)" : "";
        if (a >= 1) {
          c.style.visibility = "hidden";
          return;
        }
        c.style.visibility = "";
        c.style.zIndex = String(a < 0.5 ? 2 : 1);
        const ry = px * 6;
        const rx = 5 - py * 5 + m * 4;
        c.style.transform = `translate(-50%, -50%) translate3d(0, 0, ${-m * 60}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${1 - m * 0.03})`;
        c.style.opacity = String(Math.max(0, Math.min(1, (0.8 - a) / 0.4)));
        c.style.setProperty("--shine", `${50 + d * 80 + px * 12}%`);
      });

      const idx = Math.round(f);
      if (idx !== shown) {
        shown = idx;
        setActive(idx);
        videos.forEach((vid, i) => (i === idx ? void vid.play().catch(() => {}) : vid.pause()));
      }
    };

    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(frame);
      if (!on) videos.forEach((vid) => vid.pause());
      else if (shown >= 0) void videos[shown].play().catch(() => {});
    });
    io.observe(sec);

    const stage = sec.firstElementChild as HTMLElement;
    const move = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const leave = () => (tx = ty = 0);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", leave);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
    };
  }, [pinned]);

  // Left and right arrows step through projects while the section is pinned.
  useEffect(() => {
    if (!pinned) return;
    const key = (e: KeyboardEvent) => {
      if ((e.key !== "ArrowRight" && e.key !== "ArrowLeft") || view !== null || e.altKey || e.ctrlKey || e.metaKey) return;
      if ((e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
      const r = root.current!.getBoundingClientRect();
      if (r.top > 1 || r.bottom < window.innerHeight - 1) return;
      e.preventDefault();
      goTo(active + (e.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  const r = REELS[active];
  const controls = (
    <>
      <button type="button" onClick={() => setView("all")} className={`${btn} border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] backdrop-blur hover:bg-white/15`}>
        All work ({N})
      </button>
      <button type="button" onClick={skip} className={`${btn} border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] backdrop-blur hover:bg-white/15`}>
        Skip work <span aria-hidden="true">↓</span>
      </button>
    </>
  );

  return (
    <section
      ref={root}
      id="work-reel"
      aria-labelledby="reel-title"
      className="relative bg-[#0b0b0f] text-[#faf7f2]"
      style={pinned ? { height: `${100 + (N - 1) * 70}vh` } : undefined}
    >
      {pinned ? (
        <div className="reel-stage sticky top-0 h-screen overflow-hidden">
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <filter id="reel-refract" x="-0.1" y="-0.1" width="1.2" height="1.2" primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
              <feImage href={LENS} x="-0.1" y="-0.1" width="1.2" height="1.2" preserveAspectRatio="none" result="lens" />
              <feDisplacementMap in="SourceGraphic" in2="lens" scale="0" xChannelSelector="R" yChannelSelector="G" result="wide" />
              <feDisplacementMap in="SourceGraphic" in2="lens" scale="0" xChannelSelector="R" yChannelSelector="G" result="narrow" />
              <feColorMatrix in="wide" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
              <feColorMatrix in="narrow" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cyan" />
              <feBlend in="red" in2="cyan" mode="screen" />
            </filter>
          </svg>

          {/* The active poster, blown up and blurred, lights the stage. */}
          {REELS.map((x, i) => (
            <img key={x.slug} src={src(x.slug, "jpg")} alt="" aria-hidden="true" className={`reel-glow ${i === active ? "opacity-45" : "opacity-0"}`} />
          ))}

          <p className="nyx-label absolute left-[var(--gutter)] top-24 z-10">Selected work</p>
          <h2 id="reel-title" className="sr-only">
            Selected work
          </h2>

          <div className="absolute inset-x-0 top-0 bottom-[13.5rem] [perspective:1600px]">
            {REELS.map((x, i) => (
              <div
                key={x.slug}
                data-card
                aria-hidden="true"
                onClick={() => (i === active ? setView(i) : goTo(i))}
                className="absolute left-1/2 top-[56%] cursor-pointer will-change-transform"
              >
                <Glass r={x} video row className="h-[min(calc(100svh-24rem),34vw,36rem)]" />
              </div>
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-[4.75rem] z-10 px-[var(--gutter)] text-center">
            <div key={active} className="reel-in" aria-live="polite">
              <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/60">{no(active)}</p>
              <h3 className="font-display mt-2 text-[clamp(1.75rem,4.2vw,3.75rem)] font-bold uppercase leading-none tracking-[-0.01em]">{r.name}</h3>
              <ul className="mt-3 flex flex-wrap justify-center gap-2">
                {r.tags.map((t) => (
                  <li key={t} className={chip}>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <button type="button" onClick={() => setView(active)} className={`${btn} mt-4 bg-white px-4 py-2 text-[0.875rem] text-black hover:bg-[var(--orange)]`}>
              <span aria-hidden="true">▶</span> Play reel
            </button>
          </div>

          <nav aria-label="Projects" className="absolute right-[var(--gutter)] top-1/2 z-10 -translate-y-1/2">
            <ol className="flex flex-col items-end gap-1">
              {REELS.map((x, i) => (
                <li key={x.slug}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === active ? "true" : undefined}
                    className="group flex h-6 items-center gap-3 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span className={`rounded bg-black/55 px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] backdrop-blur transition-opacity ${i === active ? "opacity-100" : "opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60"}`}>
                      {x.name}
                    </span>
                    <span className={`block h-px transition-all duration-500 ${i === active ? "w-10 bg-white" : "w-4 bg-white/35"}`} />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="absolute bottom-6 left-[var(--gutter)] z-10 flex gap-2">{controls}</div>
          <p className="absolute bottom-7 right-[calc(var(--gutter)+4.5rem)] z-10 hidden text-right font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.14em] text-white/50 xl:block">
            Scroll to browse · Click to open
            <br />← → projects
          </p>
        </div>
      ) : (
        <div className="nyx-wrap py-16 md:py-24">
          <p className="nyx-label">Selected work</p>
          <h2 id="reel-title" className="nyx-display-md mt-5">
            Reels we made.
          </h2>
          <ul className="-mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none]">
            {REELS.map((x, i) => (
              <li key={x.slug} className="w-[min(72vw,20rem)] shrink-0 snap-center">
                <button type="button" onClick={() => setView(i)} aria-label={`Play ${x.name}`} className="block w-full rounded-[28px] focus-visible:outline-2 focus-visible:outline-white">
                  <Glass r={x} className="aspect-[4/5]" />
                </button>
                <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.2em] text-white/60">{no(i)}</p>
                <h3 className="font-display mt-1 text-[1.5rem] font-bold uppercase leading-none">{x.name}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {x.tags.map((t) => (
                    <li key={t} className={chip}>
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-2">{controls}</div>
        </div>
      )}

      {view !== null && <Viewer view={view} setView={setView} />}
    </section>
  );
}

/** Full-screen player (sound on) and the "All work" grid, in one modal dialog. */
function Viewer({ view, setView }: { view: number | "all"; setView: (v: number | "all" | null) => void }) {
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current!;
    const back = document.activeElement as HTMLElement | null;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      back?.focus({ preventScroll: true });
    };
  }, []);

  const step = (n: number) => typeof view === "number" && setView((view + n + N) % N);
  const r = typeof view === "number" ? REELS[view] : null;

  return (
    <dialog
      ref={dlg}
      aria-label={r ? `${r.name} reel` : "All work"}
      onClose={() => setView(null)}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "VIDEO") return; // arrows seek the video there
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="reel-viewer m-0 h-[100dvh] max-h-none w-screen max-w-none bg-[#0b0b0f]/95 p-0 text-[#faf7f2] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <button type="button" onClick={() => setView(null)} className={`${btn} absolute right-5 top-5 z-10 border border-white/20 px-4 py-2 text-[0.875rem] hover:bg-white/10`}>
        Close <span aria-hidden="true">✕</span>
      </button>

      {r ? (
        <div className="flex h-full flex-col items-center justify-center gap-5 px-5 py-16">
          <video
            key={r.slug}
            src={src(r.slug, "mp4")}
            poster={src(r.slug, "jpg")}
            autoPlay
            controls
            playsInline
            className={`min-h-0 rounded-[var(--radius-xl)] bg-black ${r.wide ? "w-full max-w-5xl" : "h-full max-h-[78dvh]"}`}
          />
          <div className="text-center">
            <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-white/60">{no(view as number)}</p>
            <p className="font-display mt-1 text-[1.5rem] font-bold uppercase leading-none">{r.name}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => step(-1)} className={`${btn} border border-white/20 px-4 py-2 text-[0.875rem] hover:bg-white/10`}>
              <span aria-hidden="true">←</span> Previous
            </button>
            <button type="button" onClick={() => setView("all")} className={`${btn} border border-white/20 px-4 py-2 text-[0.875rem] hover:bg-white/10`}>
              All work ({N})
            </button>
            <button type="button" onClick={() => step(1)} className={`${btn} border border-white/20 px-4 py-2 text-[0.875rem] hover:bg-white/10`}>
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="nyx-label">All work ({N})</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {REELS.map((x, i) => (
              <li key={x.slug}>
                <button type="button" onClick={() => setView(i)} className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-white">
                  <Glass r={x} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.02]" />
                  <span className="font-display mt-3 block text-[1.125rem] font-bold uppercase leading-tight">{x.name}</span>
                  <span className="mt-1 block text-[0.8125rem] text-white/60">{x.tags.join(" · ")}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
}
