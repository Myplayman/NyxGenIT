import { useRef, type ReactNode } from "react";
import { scrollToY, useScene } from "@/lib/motion";
import { CHART } from "@/lib/work";

/**
 * Dark section whose card list (`children`, a list with class "nyx-hscroll-track")
 * moves sideways as you scroll. On desktop with motion the section pins (CSS sticky
 * inside a tall wrapper, so nothing reflows) and GSAP scrubs the track while the
 * background tint steps through the palette. Elsewhere the list keeps its own layout.
 */
export function PinnedTrack({ id, titleId, head, children }: { id: string; titleId: string; head: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useScene(ref, ({ gsap, lenis }, el) => {
    const sticky = el.querySelector<HTMLElement>(".nyx-hscroll-sticky")!;
    const track = el.querySelector<HTMLElement>(".nyx-hscroll-track")!;
    const layers = gsap.utils.toArray<HTMLElement>("[data-layer]", el);
    const travel = () => Math.max(0, track.scrollWidth - sticky.clientWidth);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: lenis ? true : 0.5, invalidateOnRefresh: true },
    });
    // Without Lenis (Macs), Safari fires scroll late; a short scrub lag hides the jumps.
    tl.to(track, { x: () => -travel(), duration: 1 }, 0);
    tl.fromTo(el.querySelector("[data-progress]"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
    const seg = 1 / (layers.length - 1);
    layers.slice(1).forEach((l, i) => tl.to(l, { opacity: 1, duration: seg * 0.7 }, i * seg + seg * 0.15));
    // Tabbing to a card that is off to the side: scroll the page to where that card is in view.
    track.addEventListener("focusin", (e) => {
      const link = e.target as HTMLElement;
      if (!link.matches(":focus-visible") || !travel()) return;
      const left = link.getBoundingClientRect().left - track.getBoundingClientRect().left - parseFloat(getComputedStyle(track).paddingLeft);
      const top = el.getBoundingClientRect().top + window.scrollY;
      scrollToY(top + (el.offsetHeight - window.innerHeight) * Math.min(1, left / travel()));
    });
  });

  return (
    <section ref={ref} id={id} className="nyx-hscroll relative bg-[#0b0b0f] text-[#faf7f2]" aria-labelledby={titleId}>
      <div className="nyx-hscroll-sticky relative isolate overflow-hidden py-20 md:py-28 lg:py-12">
        {CHART.map((c, i) => (
          <span
            key={c}
            data-layer
            aria-hidden="true"
            className={`absolute inset-0 -z-10 ${i ? "opacity-0" : ""}`}
            style={{ background: `color-mix(in srgb, var(--orange) ${2 + i * 2}%, var(--ink))` }}
          />
        ))}
        <div className="nyx-wrap">{head}</div>
        {children}
        <div className="nyx-hscroll-progress nyx-wrap mt-8" aria-hidden="true">
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div data-progress className="h-full origin-left scale-x-0 nyx-grad-bg" />
          </div>
        </div>
      </div>
    </section>
  );
}
