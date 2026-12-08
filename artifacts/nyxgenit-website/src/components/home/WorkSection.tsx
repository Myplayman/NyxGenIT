import { useRef, type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, findCaseStudy, isReal, type CaseStudy } from "@/lib/work";
import { SERVICES } from "@/lib/brand";
import { CardVisual, MetricValue, Monogram, ResultsBand } from "@/components/work/Work";
import { clamp, scrollToProgress, still, usePin } from "@/lib/pin";

/** Studies with real figures, picked by slug; /work keeps all of them. */
const FEATURED = [
  "money-skills-washington-website",
  "meal-delivery-google-ads",
  "dating-friend-finder-app",
  "childcare-centre-google-ads",
  "consumer-appliances-corporate-website",
  "hvac-contractor-google-ads",
]
  .map(findCaseStudy)
  .filter((c): c is CaseStudy => c !== undefined);
/** Per card (the last is "All work"): width in units, drift speed, resting height as a share of the stage. */
const CARDS = [
  { w: 30, d: 1, y: 0.04 },
  { w: 24, d: 1.25, y: 0.22 },
  { w: 21, d: 0.9, y: 0 },
  { w: 25, d: 1.3, y: 0.2 },
  { w: 30, d: 1, y: 0.06 },
  { w: 24, d: 1.2, y: 0.16 },
  { w: 19, d: 0.95, y: 0.3 },
];
const SHADOW = ["var(--orange)", ...SERVICES.map((s) => s.color)];
const T = 150; // how far, in units, a card travels over the whole scroll
/** Scroll progress at which card i passes the centre. */
const at = (i: number) => 0.06 + (0.86 * i) / FEATURED.length;

/**
 * 04, Our work. Pinned: case-study cards drift in from the right at different
 * speeds and heights, overlapping, largest as they pass the centre, while the
 * heading swaps halfway. Finished-state mode (reduced motion) shows a grid.
 */
export function WorkSection() {
  const sec = useRef<HTMLDivElement>(null);
  const geo = useRef({ cw: 1, u: 14, k: 1, H: 500, ws: [] as number[], hs: [] as number[] });
  const mocks = () => [...(sec.current?.querySelectorAll<HTMLElement>(".mock") ?? [])];

  const layout = () => {
    const stage = sec.current?.querySelector<HTMLElement>(".sw-stage");
    if (!stage) return;
    const g = geo.current;
    g.cw = stage.clientWidth;
    g.k = g.cw < 700 ? 2.3 : 1;
    g.u = Math.min(window.innerWidth / 100, window.innerHeight * 0.016);
    stage.style.setProperty("--k", String(g.k));
    g.H = stage.offsetHeight;
    g.ws = mocks().map((m) => m.offsetWidth);
    g.hs = mocks().map((m) => m.offsetHeight);
  };

  usePin(sec, (p) => {
    const g = geo.current;
    sec.current?.querySelector(".sw-inner")?.classList.toggle("two", p > 0.44);
    mocks().forEach((m, i) => {
      const { d, y: yf } = CARDS[i];
      const w = g.ws[i];
      const h = g.hs[i];
      const cx = g.cw / 2 + (at(i) - p) * T * d * g.u * g.k;
      const dist = (cx - g.cw / 2) / (g.cw / 2);
      const s = 0.86 + 0.14 * (1 - Math.min(1, Math.abs(dist)));
      const y = clamp(yf * g.H, 0, Math.max(0, g.H - h)) - dist * d * 26;
      m.style.zIndex = String(200 - Math.round(Math.min(2, Math.abs(dist)) * 60));
      m.style.transform = `translate3d(${cx - w / 2}px,${y}px,0) scale(${s})`;
    });
  }, layout);

  // Keyboard: tabbing to a card off to the side scrolls it to the centre.
  const show = (i: number) => !still() && sec.current && scrollToProgress(sec.current, at(i));

  return (
    <section id="work" className="bg-black text-[#faf7f2]" aria-labelledby="work-title">
      <div ref={sec} className="pin-sec sw-sec">
        <div className="pin">
          <div className="sw-inner">
            <p className="nyx-label sw-label">
              <span className="tabular-nums" aria-hidden="true">(04)</span> Our work
            </p>
            <div className="sw-heads">
              <h2 id="work-title" className="sw-h sw-h1">
                Results we're proud of.
              </h2>
              <p className="sw-h sw-h2">Real work. Real numbers.</p>
            </div>
            <div className="sw-stage">
              {FEATURED.map((cs, i) => {
                const m = cs.metrics.find(isReal);
                return (
                  <figure key={cs.slug} className="mock" style={{ "--w": CARDS[i].w, "--ms": SHADOW[i % SHADOW.length] } as CSSProperties}>
                    <Link href={`/work/${cs.slug}`} className="ms" onFocus={() => show(i)}>
                      <div className="ms-vis">
                        <div className="relative h-full">
                          <CardVisual cs={cs} />
                        </div>
                      </div>
                      <div className="ms-body">
                        <span className="flex items-center gap-[3cqw]">
                          <Monogram text={cs.monogram} />
                          <span className="ms-client">{cs.client}</span>
                        </span>
                        <h3 className="ms-title">{cs.title}</h3>
                      </div>
                    </Link>
                    <figcaption>
                      {cs.tag}
                      {m && (
                        <>
                          {" · "}
                          <MetricValue m={m} /> {m.label.toLowerCase()}
                        </>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
              <figure className="mock" style={{ "--w": CARDS[6].w, "--ms": "#faf7f2" } as CSSProperties}>
                <Link href="/work" className="ms ms-all" onFocus={() => show(FEATURED.length)}>
                  All {CASE_STUDIES.length} case studies
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </figure>
            </div>
          </div>
        </div>
      </div>
      <div className="nyx-wrap pb-[clamp(3.5rem,7vw,6rem)]">
        <ResultsBand />
      </div>
    </section>
  );
}
