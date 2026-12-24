import type { CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoogleBadge } from "@/components/shared/GoogleBadge";
import { SplitReveal } from "@/components/nyx/Type";
import { openBooking } from "@/lib/popups";
import { HeadlineDecor } from "./HeadlineDecor";
import { Mascot } from "./Mascot";
import { HeroParticles } from "./HeroParticles";
import { HeroSeam } from "./HeroSeam";

const d = (ms: number) => ({ ["--d" as string]: ms }) as CSSProperties;

const STATS = [
  { text: "Worldwide", label: "Clients served" },
  { text: "Your ambition", label: "Our execution" },
  { text: "Results", label: "Measured from day one" },
];

// Phones: five short lines, so the type can be huge. Laptops up: "We make it." shares one line.
const LINES = [{ text: "We", className: "lg:inline" }, { text: "make it.", className: "lg:inline" }, "Then we", "make it", "work."];

const STAGE = "hero-stage nyx-wrap grid flex-1 grid-rows-[auto_auto_1fr] gap-x-2 sm:gap-x-6 lg:grid-rows-none lg:content-center";
const PILL = "border-[#faf7f2] focus-visible:shadow-[0_0_0_2px_#0b0b0f] focus-visible:outline-[#faf7f2]"; // ink inside the cream ring: cream alone is too faint on the orange

/** The words on the stage. Set twice in the same place, so anything that changes their size or wrapping must match: cream on ink, and (`lit`) ink on the orange side of the seam. */
function Words({ lit = false }: { lit?: boolean }) {
  return (
    <>
      <div className="relative col-span-full">
        <SplitReveal
          as={lit ? "div" : "h1"}
          id={lit ? undefined : "hero-title"}
          trigger="load"
          delay={0.1}
          className="hero-type nyx-display-xl"
          lines={LINES}
        />
        {!lit && <HeadlineDecor titleId="hero-title" />}
      </div>
      {/* At least as tall as the stacked buttons beside it, which only one copy has. */}
      <div className="col-span-full mt-6 lg:col-span-1 lg:min-h-31">
        <p className="nyx-load flex items-center gap-x-2 whitespace-nowrap text-[min(1.0625rem,3.7vw)] font-bold sm:gap-x-3" style={d(320)}>
          <span>Digital growth</span>
          <span className={lit ? "" : "text-[var(--orange)]"} aria-hidden="true">|</span>
          <span>Creative solutions</span>
          <span className={lit ? "" : "text-[var(--orange)]"} aria-hidden="true">|</span>
          <span>Real results</span>
        </p>
        <p className="nyx-lede nyx-load nyx-load-solid mt-3 max-w-[30rem]" style={d(400)}>
          Digital marketing, web and software, CRM, AI and lead closing from a quality team. Based in India, working with clients worldwide.
        </p>
      </div>
    </>
  );
}

/**
 * Home hero: "we make it" in the dark, "then we make it work" with the lights on. The stage is painted twice,
 * once on ink and once on orange, and HeroSeam.tsx draws the liquid edge between them.
 * The headline is live text that rises in line by line (CSS only).
 */
export function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0b0b0f] text-[#faf7f2]"
      aria-labelledby="hero-title"
    >
      <div className="relative flex flex-1 flex-col">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10 overflow-hidden" />
        <HeroParticles />
        <div className={STAGE}>
          <Words />
          <div className="nyx-load z-[3] mt-6 flex flex-col items-start justify-self-start gap-3 self-center pb-6 lg:self-end lg:pb-0 xl:flex-row xl:items-center" style={d(480)}>
            <Button size="xl" className={`${PILL} bg-[#faf7f2] hover:border-[#faf7f2] hover:bg-[#0b0b0f] hover:text-[#faf7f2] active:border-[#faf7f2] active:bg-[#0b0b0f]`} onClick={openBooking} data-testid="button-hero-cta">
              Book a free discovery call
              <ArrowUpRight />
            </Button>
            <Button asChild size="xl" className={`${PILL} border-[#faf7f2]/25 bg-[#0b0b0f] text-[#faf7f2]`}>
              <Link href="/case-studies" data-testid="button-hero-secondary">
                See our work
                <ArrowDownRight />
              </Link>
            </Button>
          </div>
          <Mascot />
        </div>
        <HeroSeam>
          <div className={STAGE}>
            <Words lit />
          </div>
        </HeroSeam>
      </div>

      <div className="nyx-wrap w-full py-6 lg:py-7">
        <div className="nyx-load grid grid-cols-1 items-center gap-x-6 gap-y-6 lg:grid-cols-4 lg:max-xl:pr-16" style={d(560)}>
          <dl className="grid grid-cols-3 gap-4 max-md:gap-2 lg:col-span-3">
            {STATS.map((s) => (
              <div key={s.label} className="@container flex flex-col-reverse items-center justify-end gap-2 text-center">
                <dt className="text-[0.8125rem] leading-snug text-[#faf7f2]/75">{s.label}</dt>
                {/* Words, not numbers: the regular face, sized to its column (the wide display face won't fit). */}
                <dd className="flex items-end justify-center whitespace-nowrap text-[min(14cqw,2.25rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
                  {s.text}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex justify-center">
            <GoogleBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
