import { useEffect, useRef, useState } from "react";
import { desktopMotion, scrollBehavior, scrollToY } from "@/lib/motion";
import { isLite } from "@/lib/perf";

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
const src = (slug: string, ext: "mp4" | "jpg") => `/videos/work/${slug}.${ext}`;
// Small copies blurred ahead of time (PIL): stretched by the browser they look blurred, with no live blur filter to redraw.
const blurred = (slug: string, kind: "plate" | "glow") => `/videos/work/${slug}-${kind}.jpg`;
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
        <img src={blurred(r.slug, "plate")} alt="" className="reel-plate" loading="lazy" decoding="async" />
        {still("b")}
        {video ? (
          <video src={src(r.slug, "mp4")} poster={src(r.slug, "jpg")} muted loop playsInline preload="none" aria-label={`${r.name} reel`} className={tile} />
        ) : (
          <img src={src(r.slug, "jpg")} alt={`Still from the ${r.name} reel`} loading="lazy" decoding="async" className={tile} />
        )}
        {still("c")}
      </div>
      <span className="reel-rim" aria-hidden="true" />
    </div>
  );
}

/**
 * Selected work. On desktop with motion the section pins and scrolling browses the
 * reels: a coverflow of glass cards, a project index on the
 * right and Play / All work / Skip work controls. Elsewhere it is a swipeable row.
 * Both open the same viewer, which plays each reel with sound.
 */
export function WorkReel() {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  // The swipe row has no scrollbar, so mouse users page it with these.
  const page = (dir: 1 | -1) => {
    const ul = strip.current;
    if (!ul) return;
    const pad = parseFloat(getComputedStyle(ul).paddingLeft);
    const lefts = [...ul.children].map((el) => (el as HTMLElement).offsetLeft - pad);
    const x = ul.scrollLeft;
    const to = dir > 0 ? lefts.find((l) => l > x + 2) : [...lefts].reverse().find((l) => l < x - 2);
    if (to !== undefined) ul.scrollTo({ left: to, behavior: scrollBehavior() });
  };
  const [pinned, setPinned] = useState(desktopMotion);
  const [active, setActive] = useState(0);
  const [view, setView] = useState<number | "all" | null>(null);
  const activeRef = useRef(active);
  const viewRef = useRef(view);
  activeRef.current = active;
  viewRef.current = view;

  useEffect(() => {
    if (isLite()) return;
    const desktopMq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPinned(desktopMotion());
    desktopMq.addEventListener("change", sync);
    reducedMq.addEventListener("change", sync);
    return () => {
      desktopMq.removeEventListener("change", sync);
      reducedMq.removeEventListener("change", sync);
    };
  }, []);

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
    const stage = sec.firstElementChild as HTMLElement;
    let f = 0;
    let shown = -1;
    let live = false;
    let raf = 0;
    let on = false;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let last = "";
    let then = performance.now();
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let cachedGoal = 0;
    let cachedNear = false;
    let glowPrefetched = false;

    const measureScroll = () => {
      const r = sec.getBoundingClientRect();
      const spanPx = Math.max(1, r.height - vh);
      const p = Math.min(1, Math.max(0, -r.top / spanPx));
      const raw = p * (N - 1);
      const i = Math.min(N - 2, Math.floor(raw));
      const t = raw - i;
      cachedGoal = i + t * t * (3 - 2 * t); // smoothstep: rests on each project, glides between them
      cachedNear = r.top < vh / 2;
    };

    const apply = (v: number) => {
      const sig = `${f.toFixed(4)} ${px.toFixed(3)} ${py.toFixed(3)} ${vw}`;
      if (sig === last) return;
      last = sig;
      // Only transform and opacity change per frame, so the cards move on the GPU without repainting.
      cards.forEach((c, i) => {
        const d = i - f;
        const a = Math.abs(d);
        const off = a > 1.35; // past this the card is off screen: don't draw it
        const vis = off ? "hidden" : "";
        if (c.style.visibility !== vis) c.style.visibility = vis;
        const wc = off ? "" : "transform";
        if (c.style.willChange !== wc) c.style.willChange = wc;
        if (off) return;
        const ry = Math.max(-38, Math.min(38, -d * 30)) + (a < 1 ? px * 6 * (1 - a) : 0) - v * 140;
        const rx = 5 - (a < 1 ? py * 5 * (1 - a) : 0);
        c.style.transform = `translate(-50%, -50%) translate3d(${d * vw * 0.72}px, ${a * 18}px, ${-a * 220}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${1 - Math.min(a, 1.5) * 0.16})`;
        c.style.opacity = String(Math.max(0, Math.min(1, 1.9 - a)));
      });

      const idx = Math.round(f);
      // Play only once the reel is half up the screen: playing starts the download, and the first reel alone is 2 MB.
      if (idx !== shown || cachedNear !== live) {
        if (idx !== shown) setActive(idx);
        shown = idx;
        live = cachedNear;
        videos.forEach((vid, i) => {
          if (i === idx && cachedNear) void vid.play().catch(() => {});
          else if (!vid.paused) vid.pause();
        });
      }
    };

    const frame = () => {
      raf = 0;
      if (!on) return;
      const now = performance.now();
      const ease = 1 - Math.pow(0.72, Math.min(4, (now - then) / 16.7)); // same feel at any frame rate
      then = now;
      const g = cachedGoal;
      const df = g - f;
      const snapF = Math.abs(df) < 0.0004;
      const v = snapF ? 0 : df * ease;
      f = snapF ? g : f + v;
      px = Math.abs(tx - px) < 0.0005 ? tx : px + (tx - px) * ease * 0.6;
      py = Math.abs(ty - py) < 0.0005 ? ty : py + (ty - py) * ease * 0.6;
      apply(v);

      if (f !== g || px !== tx || py !== ty) {
        raf = requestAnimationFrame(frame);
      }
    };

    const kick = () => {
      if (!on || raf) return;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      if (!on) return;
      measureScroll();
      kick();
    };

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      if (on) {
        measureScroll();
        last = "";
        kick();
      }
    };

    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      // Off screen the 3D stage still costs the compositor every frame (most on Mac screens): stop drawing it.
      stage.style.visibility = on ? "" : "hidden";
      if (on) {
        if (!glowPrefetched) {
          glowPrefetched = true;
          REELS.forEach((item) => {
            const img = new Image();
            img.src = blurred(item.slug, "glow");
          });
        }
        measureScroll();
        last = "";
        kick();
      } else {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        cards.forEach((c) => {
          if (c.style.willChange) c.style.willChange = "";
        });
        videos.forEach((vid) => {
          if (!vid.paused) vid.pause();
        });
        live = false; // the next frame on screen decides again
      }
    });
    io.observe(sec);

    const move = (e: PointerEvent) => {
      tx = (e.clientX / Math.max(1, vw)) * 2 - 1;
      ty = (e.clientY / Math.max(1, vh)) * 2 - 1;
      kick();
    };
    const leave = () => {
      tx = ty = 0;
      kick();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    stage.addEventListener("pointermove", move, { passive: true });
    stage.addEventListener("pointerleave", leave);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
    };
  }, [pinned]);

  // Left and right arrows step through projects while the section is pinned.
  useEffect(() => {
    if (!pinned) return;
    const key = (e: KeyboardEvent) => {
      if ((e.key !== "ArrowRight" && e.key !== "ArrowLeft") || viewRef.current !== null || e.altKey || e.ctrlKey || e.metaKey) return;
      if ((e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
      const r = root.current!.getBoundingClientRect();
      if (r.top > 1 || r.bottom < window.innerHeight - 1) return;
      e.preventDefault();
      goTo(activeRef.current + (e.key === "ArrowRight" ? 1 : -1));
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinned]);

  const r = REELS[active];
  const controls = (
    <>
      <button type="button" onClick={() => setView("all")} className={`${btn} border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] hover:bg-white/15`}>
        All work ({N})
      </button>
      <button type="button" onClick={skip} className={`${btn} border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] hover:bg-white/15`}>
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
          {/* The active poster, blown up and blurred, lights the stage. */}
          <img src={blurred(r.slug, "glow")} alt="" aria-hidden="true" className="reel-glow" />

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
                className="absolute left-1/2 top-[56%] cursor-pointer"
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
                    <span className={`rounded bg-black/70 px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-opacity ${i === active ? "opacity-100" : "opacity-0 group-hover:opacity-60 group-focus-visible:opacity-60"}`}>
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
          <ul ref={strip} className="relative -mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none]">
            {REELS.map((x, i) => (
              <li key={x.slug} className="w-[min(72vw,20rem)] shrink-0 snap-start">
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
          <div className="mt-8 flex flex-wrap gap-2">
            {controls}
            <span className="flex gap-2">
              {([[-1, "←", "Previous"], [1, "→", "Next"]] as const).map(([d, a, l]) => (
                <button key={d} type="button" onClick={() => page(d)} aria-label={`${l} project`} className={`${btn} h-10 w-10 justify-center border border-white/15 bg-white/[0.06] hover:bg-white/15`}>
                  <span aria-hidden="true">{a}</span>
                </button>
              ))}
            </span>
          </div>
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
    const prevOverflow = document.body.style.overflow;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (d.open) d.close();
      document.body.style.overflow = prevOverflow;
      back?.focus({ preventScroll: true });
    };
  }, []);

  const step = (n: number) => typeof view === "number" && setView((view + n + N) % N);
  const r = typeof view === "number" ? REELS[view] : null;

  return (
    <dialog
      ref={dlg}
      data-lenis-prevent
      aria-label={r ? `${r.name} reel` : "All work"}
      onClose={() => setView(null)}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "VIDEO") return; // arrows seek the video there
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      className="reel-viewer m-0 h-[100dvh] max-h-none w-screen max-w-none bg-[#0b0b0f]/95 p-0 text-[#faf7f2] backdrop:bg-black/70"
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
