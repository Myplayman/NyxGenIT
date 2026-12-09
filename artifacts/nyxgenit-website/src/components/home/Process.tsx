import { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useScene } from "@/lib/motion";
import { CHART } from "@/lib/work";
import { SectionHead } from "./SectionHead";

const STEPS = [
  { title: "Define Ideal Buyers", text: "Agree target industries, roles and regions." },
  { title: "Build Verified Lists", text: "Research and verify every contact first." },
  { title: "Multi-Channel Outreach", text: "Calls, LinkedIn and email work together." },
  { title: "Qualify & Nurture", text: "Handle replies and qualify real interest." },
  { title: "Book Meetings", text: "Qualified meetings land on your calendar." },
];

/**
 * 04, Process. On desktop with motion the section pins (CSS sticky inside a
 * tall wrapper, so nothing reflows) and GSAP scrubs the track sideways while
 * the background tint steps through the palette. Everywhere else it is a
 * plain vertical list.
 */
export function Process() {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, ({ gsap, lenis }, el) => {
    const sticky = el.querySelector<HTMLElement>(".nyx-hscroll-sticky")!;
    const track = el.querySelector<HTMLElement>(".nyx-hscroll-track")!;
    const layers = gsap.utils.toArray<HTMLElement>("[data-layer]", el);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: lenis ? true : 0.5, invalidateOnRefresh: true },
    });
    // Without Lenis (Macs), Safari fires scroll late; a short scrub lag hides the jumps.
    tl.to(track, { x: () => -Math.max(0, track.scrollWidth - sticky.clientWidth), duration: 1 }, 0);
    tl.fromTo(el.querySelector("[data-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
    const seg = 1 / (layers.length - 1);
    layers.slice(1).forEach((l, i) => tl.to(l, { opacity: 1, duration: seg * 0.7 }, i * seg + seg * 0.15));
  });

  return (
    <section ref={ref} id="process" className="nyx-hscroll relative bg-[#0b0b0f] text-[#faf7f2]" aria-labelledby="process-title">
      <div className="nyx-hscroll-sticky relative isolate overflow-hidden py-20 md:py-28 lg:py-12">
        {CHART.map((c, i) => (
          <span
            key={c}
            data-layer
            aria-hidden="true"
            className={`absolute inset-0 -z-10 ${i ? "opacity-0" : ""}`}
            style={{ background: `color-mix(in srgb, ${c} 9%, #0b0b0f)` }}
          />
        ))}
        <div className="nyx-wrap">
          <SectionHead
            n="03"
            label="How we work"
            id="process-title"
            lines={["From first impression", { text: "to customer.", className: "text-white/60" }]}
          />
        </div>
        <ol className="nyx-hscroll-track mt-12 flex flex-col gap-5 px-[var(--gutter)] md:mt-16 lg:mt-10 lg:gap-6" data-reveal="stagger">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="relative isolate flex min-h-[16rem] flex-col overflow-hidden rounded-[var(--radius-2xl)] [-webkit-mask-image:-webkit-radial-gradient(white,black)] p-7 text-[#0b0b0f] md:p-10 lg:min-h-[20rem]"
              style={{ background: CHART[i] }}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="nyx-label text-black/65">
                  Step {i + 1} of {STEPS.length}
                </span>
                {i < STEPS.length - 1 ? (
                  <ArrowRight className="h-9 w-9 md:h-12 md:w-12" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Check className="h-9 w-9 md:h-12 md:w-12" strokeWidth={1.5} aria-hidden="true" />
                )}
              </div>
              <h3 className="relative z-[1] mt-auto pt-10 font-display text-[clamp(1.375rem,3vw,2.75rem)] font-extrabold uppercase leading-[0.95] [overflow-wrap:normal] md:max-w-[70%]">{s.title}</h3>
              <p className="nyx-lede relative z-[1] mt-3 max-w-[85%] text-black/80 md:max-w-[70%]">{s.text}</p>
              {/* Oversized step number, cropped by the card's bottom-right corner. */}
              <span
                className="pointer-events-none absolute -bottom-[0.18em] -right-[0.04em] font-display text-[clamp(8rem,16vw,15rem)] font-extrabold leading-none tracking-[-0.06em] text-black/15"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ol>
        <div className="nyx-hscroll-progress nyx-wrap mt-8" aria-hidden="true">
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div data-progress className="h-full origin-left scale-x-0 nyx-grad-bg" />
          </div>
        </div>
      </div>
    </section>
  );
}
