import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/brand";
import { still } from "@/lib/pin";

const points = (desc: string) =>
  desc
    .split(/,|&|\+(?= )/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1));

/**
 * 02, What we do. One step per service, zigzagging down the page. As you scroll,
 * a line draws itself from step to step; each step lights up when the line
 * reaches its dot. Finished-state mode (reduced motion) shows the whole line.
 */
export function Services() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = wrap.current;
    if (!box) return;
    const svg = box.querySelector("svg")!;
    const [base, line] = [...svg.querySelectorAll("path")];
    const steps = [...box.querySelectorAll<HTMLElement>(".step")];
    let len = 0;
    let samples: [number, number][] = []; // [length along the line, y there]; y only grows along the line
    let dotY: number[] = [];
    let raf = 0;

    const draw = () => {
      raf = 0;
      if (!samples.length) return;
      const r = box.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const reach = still() ? Infinity : window.innerHeight * 0.62 - r.top;
      let L = len;
      if (reach <= samples[0][1]) L = 0;
      else if (reach < samples[samples.length - 1][1]) {
        let lo = 0;
        let hi = samples.length - 1;
        while (hi - lo > 1) {
          const mid = (lo + hi) >> 1;
          if (samples[mid][1] < reach) lo = mid;
          else hi = mid;
        }
        const t = (reach - samples[lo][1]) / (samples[hi][1] - samples[lo][1] || 1);
        L = samples[lo][0] + t * (samples[hi][0] - samples[lo][0]);
      }
      line.style.strokeDashoffset = String(len - L);
      steps.forEach((s, i) => s.classList.toggle("on", reach >= dotY[i] - 2));
    };

    const layout = () => {
      const b = box.getBoundingClientRect();
      const pts = steps.map((s) => {
        const r = s.querySelector(".dot")!.getBoundingClientRect();
        return [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2];
      });
      let d = `M ${pts[0][0]} ${Math.max(0, pts[0][1] - 70)} L ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        const D = y1 - y0;
        d += ` C ${x0} ${y0 + D * 0.85}, ${x1} ${y0 + D * 0.6}, ${x1} ${y1}`;
      }
      d += ` L ${pts[pts.length - 1][0]} ${b.height}`;
      svg.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
      base.setAttribute("d", d);
      line.setAttribute("d", d);
      len = line.getTotalLength();
      line.style.strokeDasharray = String(len);
      samples = Array.from({ length: 241 }, (_, i): [number, number] => [(len * i) / 240, line.getPointAtLength((len * i) / 240).y]);
      dotY = pts.map((q) => q[1]);
      draw();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const ro = new ResizeObserver(layout); // also fires once on observe, and again when fonts change the height
    ro.observe(box);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="services" className="how-sec bg-black text-[#faf7f2]" aria-labelledby="services-title">
      <div className="nyx-wrap">
        <p className="nyx-label">
          <span className="tabular-nums" aria-hidden="true">(02)</span> What we do
        </p>
        <h2 id="services-title" className="how-h">
          <span className="ln">Six services.</span> <span className="ln">One growth team.</span>
        </h2>
        <div ref={wrap} className="steps">
          <svg className="how-svg" aria-hidden="true">
            <path className="how-base" />
            <path className="how-line" />
          </svg>
          <ol>
            {SERVICES.map((s, i) => (
              <li key={s.key} className={`step ${i % 2 ? "r" : ""}`} style={{ "--c": s.color } as CSSProperties}>
                <span className="dot" aria-hidden="true" />
                <div className="step-body">
                  <span className="step-n" aria-hidden="true">
                    {s.index}
                  </span>
                  <h3 className="step-t">
                    <Link href={s.href} className="group">
                      {s.label}
                      <ArrowUpRight className="step-go" aria-hidden="true" />
                    </Link>
                  </h3>
                  <ul className="step-p">
                    {points(s.desc).map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
