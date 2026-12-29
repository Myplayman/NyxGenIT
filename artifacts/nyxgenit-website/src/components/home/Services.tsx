import { useRef, type CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/brand";
import { scrollBehavior } from "@/lib/motion";
import { PinnedTrack } from "./PinnedTrack";
import { SectionHead } from "./SectionHead";

/**
 * 02, Services: tall cards in a sideways row, each a flat field in its service
 * colour with an oversized number. On desktop with motion scrolling moves the row
 * (PinnedTrack); elsewhere swipe, or use the arrow buttons.
 */
export function Services() {
  const track = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    el?.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 20), behavior: scrollBehavior() });
  };
  const arrow = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-[var(--orange)] hover:text-[var(--orange)]";

  return (
    <PinnedTrack
      id="services"
      titleId="services-title"
      head={
        <>
          <SectionHead
            n="02"
            label="What we do"
            id="services-title"
            lines={["Dedicated team", { text: "for all services.", className: "text-white/60" }]}
            lede="Pick one service or combine them. Every project gets a quality team that plans the marketing, the software and the follow-up together."
          />
          <div className="nyx-cards-arrows mt-10 flex justify-end gap-3 md:mt-14">
            <button type="button" onClick={() => step(-1)} aria-label="Previous services" className={arrow}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next services" className={arrow}>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </>
      }
    >
      <ul ref={track} className="nyx-cards nyx-hscroll-track mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2" data-reveal="stagger">
        {SERVICES.map((s) => (
          <li key={s.href} className="w-[min(82vw,22rem)] shrink-0 snap-start md:w-[23rem]">
            <Link
              href={s.href}
              className="group relative flex h-[28rem] flex-col overflow-hidden rounded-[var(--radius-2xl)] p-7 text-[#0b0b0f] md:h-[32rem] md:p-8"
              style={{ background: s.color } as CSSProperties}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Size from the card width (minus padding and arrow) so DEVELOPMENT (13.2em wide) fits beside the arrow and never pushes it off the card. */}
                <h3 className="nyx-h3 min-w-0 text-[min(1.125rem,calc((min(82vw,22rem)_-_7.25rem)/13.6))] md:text-[1.125rem]">{s.label}</h3>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b0b0f] text-[#faf7f2] transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 max-w-[18rem] text-[0.9375rem] leading-relaxed text-black/80">{s.desc}</p>
              {/* Sized from the card width: the widest pair ("06", 2.1em) fits inside the card's padding. */}
              <span
                className="pointer-events-none mt-auto -mb-8 -ml-1 font-display text-[calc((min(82vw,22rem)_-_3.5rem)/2.15)] font-extrabold leading-[0.8] tracking-[-0.06em] transition-transform duration-700 ease-[var(--ease-nyx)] group-hover:-translate-y-3 md:text-[calc((23rem_-_4rem)/2.15)]"
                aria-hidden="true"
              >
                {s.index}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PinnedTrack>
  );
}
