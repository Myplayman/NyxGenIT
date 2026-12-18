import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SplitReveal } from "@/components/nyx/Type";
import { Marquee } from "@/components/shared/Marquee";
import { motionAllowed } from "@/lib/motion";
import { wantsLessMotion } from "@/lib/perf";

interface Panel {
  src: string;
  name: string;
  kind: string;
  alt: string;
  /** Heading colour that reads best on it (contrast measured on the lower third). */
  ink: "dark" | "light";
  /** Plays while the panel faces front; `src` is its still. */
  video?: string;
}

/** Websites: public/work (1080 wide, 3:2). NyxGen brand mockups: public/mockups (640 and 1280 wide). */
const PANELS: Panel[] = [
  { src: "/work/stems-and-smiles/panel.webp", video: "/work/stems-and-smiles/panel.mp4", ink: "dark", name: "Stems & Smiles", kind: "Website", alt: "Stems & Smiles website: Let the wild in, with plants growing in from the edges" },
  { src: "/mockups/building-wall", ink: "light", name: "Built for results", kind: "Brand mockup", alt: "NyxGen Media mockup: a building wall painted with Built for results, priced for growth" },
  { src: "/mockups/holographic-pouch", ink: "light", name: "One partner, every need", kind: "Packaging mockup", alt: "NyxGen Media mockup: holographic pouches printed with One partner, every need" },
  { src: "/work/rajeev-jewellery-house/panel.webp", video: "/work/rajeev-jewellery-house/panel.mp4", ink: "dark", name: "Rajeev Jewellery House", kind: "Website", alt: "Rajeev Jewellery House website: Some treasures are meant to be timeless, with a gold necklace" },
  { src: "/mockups/construction-banner", ink: "light", name: "Idea. Innovate. Grow.", kind: "Brand mockup", alt: "NyxGen Media mockup: a site banner reading Idea. Innovate. Grow." },
  { src: "/mockups/ipad-pro", ink: "light", name: "One partner, every need", kind: "Tablet mockup", alt: "NyxGen Media mockup: a tablet showing One partner, every need" },
  { src: "/mockups/iphone-duo", ink: "light", name: "NyxGen in hand", kind: "Phone mockup", alt: "NyxGen mockup: two phones in pink and yellow NyxGen branding" },
];

const N = PANELS.length;
const RADIUS = 0.5 / Math.tan(Math.PI / N); // centre to face, in panel widths
const WORDS = ["A look", "inside", "the studio."]; // on the left, front and right face
const HOLD = 2400; // ms a picture faces front, turn included
const ctl = "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:border-[var(--orange)]";

/** Computers get the ring; phones and tablets the scrolling strip, with stills of the websites. */
export function Gallery() {
  const [computer] = useState(() => window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches);
  return computer ? <Ring /> : <Strip />;
}

/**
 * A ring of panels that turns one face at a time (CSS 3D, styles in index.css).
 * Only transform and opacity change, so the graphics card does the work. The
 * website videos are small recordings, fetched before they come into view.
 */
function Ring() {
  const root = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [turn, setTurn] = useState(0); // keeps counting up or down, so the ring never spins back
  const [playing, setPlaying] = useState(() => !wantsLessMotion());
  const [withVideo, setWithVideo] = useState(motionAllowed);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  const [slow, setSlow] = useState(false);
  const strikes = useRef(0);
  const checks = useRef(0);
  const front = ((turn % N) + N) % N;
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x: 0, y: 0, turn: 0, width: 1, at: 0, speed: 0 });
  const run = playing && seen && !dragging;

  // Drag sideways to spin, up or down to tilt (10 degrees at most, so the ring stays inside the section). Letting go eases to the nearest face and the normal tilt.
  const grab = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const width = e.currentTarget.querySelector<HTMLElement>(".nyx-ring")!.offsetWidth;
    drag.current = { x: e.clientX, y: e.clientY, turn, width, at: turn, speed: 0 };
    setDragging(true);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const d = drag.current;
    const at = d.turn - (e.clientX - d.x) / d.width;
    d.speed = at - d.at;
    d.at = at;
    const face = Math.round(at);
    if (face !== turn) flushSync(() => setTurn(face)); // same frame as --spin below, or the ring would jump
    e.currentTarget.style.setProperty("--spin", `${((face - at) * 360) / N}deg`);
    e.currentTarget.style.setProperty("--tilt", `${Math.max(-10, Math.min(10, (d.y - e.clientY) * 0.08))}deg`);
  };
  const release = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    setTurn(Math.round(drag.current.at + Math.max(-1, Math.min(1, drag.current.speed * 8)))); // a flick carries on by up to one face
    e.currentTarget.style.removeProperty("--spin");
    e.currentTarget.style.removeProperty("--tilt");
  };

  useEffect(() => {
    const el = root.current!;
    const load = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        load.disconnect();
      },
      { rootMargin: "250% 0px" },
    );
    const view = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    load.observe(el);
    view.observe(el);
    return () => {
      load.disconnect();
      view.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!run) return;
    // Turn only on a drawn frame: timers keep firing in a hidden tab, and the missed turns would all spin by at once on return.
    let raf = 0;
    const next = () => void (raf = requestAnimationFrame(() => setTurn((n) => n + 1)));
    let t = window.setTimeout(() => {
      // Let a video that has started finish. One still loading is skipped and plays next time round.
      const v = videos.current[front];
      const left = v && v.currentTime > 0 ? v.duration - v.currentTime : 0;
      if (left > 0) t = window.setTimeout(next, left * 1000 + 800);
      else next();
    }, HOLD);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [turn, front, run]);

  // Watch the frame rate for the first stretch in view. Two slow seconds in a row and the ring fades between faces, with stills
  // for the videos. Under 24, not 30: iPhones in Low Power Mode are capped at 30 and still look fine.
  useEffect(() => {
    if (!run || slow) return;
    let start = performance.now();
    let frames = 0;
    let raf = requestAnimationFrame(function tick(now) {
      frames++;
      if (now - start >= 1000) {
        // Under 5 is a covered or background window, not a slow device.
        if (frames >= 5) strikes.current = frames < 24 ? strikes.current + 1 : 0;
        if (strikes.current === 2) {
          setSlow(true);
          setWithVideo(false);
          return;
        }
        if (++checks.current === 20) return;
        start = now;
        frames = 0;
      }
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [run, slow]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      // Autoplay refused (iPhone Low Power Mode, for one): show the stills instead.
      if (run && i === front) v.play().catch((e: DOMException) => e.name === "NotAllowedError" && setWithVideo(false));
      else v.pause();
      // Rewind out of sight, at the back of the ring.
      if (Math.abs(offset(i, front)) === 3) v.currentTime = 0;
    });
  }, [front, run]);

  return (
    <section ref={root} className="nyx-studio relative isolate overflow-hidden py-16 text-[#faf7f2] md:py-24" aria-labelledby="gallery-title">
      <h2 id="gallery-title" className="sr-only">A look inside the studio.</h2>
      <div className="nyx-ring-stage" data-dragging={dragging || undefined} onPointerDown={grab} onPointerMove={move} onPointerUp={release} onPointerCancel={release}>
        <ul key={slow && !dragging ? turn : 0} data-slow={slow || undefined} className="nyx-ring" style={{ "--radius": RADIUS } as CSSProperties}>
          {PANELS.map((p, i) => {
            const side = offset(i, front);
            const away = Math.abs(side);
            return (
              <li key={p.src} className="nyx-ring-panel" style={{ "--angle": `${((i - turn) * 360) / N}deg`, "--shade": [0, 0.3, 0.45, 0.2][away], zIndex: N - away } as CSSProperties}>
                {p.video && withVideo ? (
                  <video
                    ref={(v) => void (videos.current[i] = v)}
                    // The first one loads ahead of the section, the next one once the ring starts turning.
                    src={near && (i === 0 || turn !== 0) ? p.video : undefined}
                    poster={near ? p.video.replace(".mp4", "-start.webp") : undefined}
                    preload="auto"
                    muted
                    playsInline
                    onError={() => setWithVideo(false)}
                    aria-label={p.alt}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    {...picture(p, "768px")}
                    alt={p.alt}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                )}
                {/* Every face carries all three words and shows the one for where it stands, so the heading turns with the ring. */}
                {WORDS.map((word, w) => (
                  <span key={word} aria-hidden="true" data-ink={p.ink} data-on={w === side + 1 || undefined} className="nyx-ring-word font-display font-extrabold uppercase">
                    {word}
                  </span>
                ))}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="nyx-wrap relative z-10 flex flex-col items-center gap-5">
        <p className={`text-center transition-opacity ${dragging ? "opacity-0" : ""}`}>
          <span className="block font-bold">{PANELS[front].name}</span>
          <span className="mt-1 block text-[0.875rem] text-white/60">{PANELS[front].kind}</span>
        </p>
        <div className="flex gap-3">
          <button type="button" className={ctl} aria-label="Previous panel" onClick={() => setTurn((n) => n - 1)}>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" className={ctl} aria-label={playing ? "Pause the ring" : "Play the ring"} onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button type="button" className={ctl} aria-label="Next panel" onClick={() => setTurn((n) => n + 1)}>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

/** Faces between panel `i` and the front one, the short way round (-3 to 3). */
function offset(i: number, front: number): number {
  const d = (i - front + N) % N;
  return d > N / 2 ? d - N : d;
}

/** Mockups come in two widths; website stills in one. */
const picture = (p: Panel, sizes: string) =>
  p.src.endsWith(".webp")
    ? { src: p.src, width: 1080, height: 720 }
    : { src: `${p.src}-640.webp`, srcSet: `${p.src}-640.webp 640w, ${p.src}.webp 1280w`, sizes, width: 640, height: 478 };

/**
 * Infinite strip of the same panels. A CSS marquee drifts on its own;
 * scrolling the page speeds it up briefly (playbackRate on the running
 * animation, eased back to 1 in one short rAF loop). Pauses on hover and with
 * its button.
 */
function Strip() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || !motionAllowed() || typeof el.getAnimations !== "function") return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let rate = 1;
    let target = 1;
    let raf = 0;
    const tick = () => {
      target += (1 - target) * 0.06;
      rate += (target - rate) * 0.12;
      const anim = el.getAnimations()[0];
      const done = Math.abs(rate - 1) < 0.01 && Math.abs(target - 1) < 0.01;
      if (anim) anim.playbackRate = done ? 1 : rate;
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const now = performance.now();
      const speed = Math.abs(window.scrollY - lastY) / Math.max(16, now - lastT); // px per ms
      lastY = window.scrollY;
      lastT = now;
      target = Math.max(target, Math.min(5, 1 + speed * 2.5));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="nyx-studio relative isolate overflow-hidden py-16 text-[#faf7f2] md:py-24" aria-labelledby="gallery-title">
      <div className="nyx-wrap">
        <SplitReveal id="gallery-title" className="nyx-display-md" lines={["A look inside", { text: "the studio.", className: "text-white/60" }]} />
      </div>
      <Marquee ref={track} label="NyxGen websites and brand mockups" controls duration={70} gap="gap-4 md:gap-5" className="mt-10 md:mt-14 [--mq-gap:1rem] md:[--mq-gap:1.25rem]">
        {/* Two passes so one copy is wider than a large screen; the second pass is hidden from screen readers. */}
        {[0, 1].flatMap((pass) =>
          PANELS.map((p) => (
            <img
              key={`${p.src}-${pass}`}
              {...picture(p, "(min-width: 768px) 430px, 295px")}
              alt={pass ? "" : p.alt}
              aria-hidden={pass ? true : undefined}
              data-repeat={pass ? true : undefined}
              loading="lazy"
              decoding="async"
              className="h-[220px] w-auto shrink-0 rounded-[var(--radius-lg)] object-cover md:h-[320px]"
            />
          )),
        )}
      </Marquee>
    </section>
  );
}
