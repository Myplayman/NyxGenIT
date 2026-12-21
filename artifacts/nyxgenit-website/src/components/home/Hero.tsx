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

const d = (ms: number) => ({ ["--d" as string]: ms }) as CSSProperties;

const STATS = [
  { text: "Worldwide", label: "Clients served" },
  { text: "Your ambition", label: "Our execution" },
  { text: "Results", label: "Measured from day one" },
];

/**
 * Home hero. The headline is live text that rises in line by line (CSS only),
 * so it paints with the first font swap and stays the LCP element. Flat ink
 * background; the only colour is the last word and the call to action.
 */
export function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0b0b0f] pt-28 pb-10 text-[#faf7f2] md:pb-12"
      aria-labelledby="hero-title"
    >
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10 overflow-hidden" />
      <HeroParticles />
      <div className="nyx-wrap relative flex flex-1 flex-col">
        <div className="grid flex-1 grid-cols-12 content-center items-end gap-x-6 gap-y-6">
          <p className="nyx-label nyx-load col-span-12" style={d(60)}>
            NyxGen Transitions, digital growth studio
          </p>
          <div className="relative col-span-12">
            {/* "THEN WE MAKE" is about 13.4em wide in Syne 800. Phones and tablets: it fills the row on one line. Laptops up:
                leaves room for the mascot beside it (.guy-slot in index.css uses the same size), capped by screen height. */}
            <SplitReveal
              as="h1"
              id="hero-title"
              trigger="load"
              delay={0.1}
              className="nyx-display-xl text-[6.7vw] lg:text-[min(5.2vw,9svh,5rem)] !leading-[0.88]"
              lines={["We make it.", "Then we make", { text: "it work.", className: "nyx-grad-words" }]}
            />
            <HeadlineDecor titleId="hero-title" />
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="nyx-load flex items-center gap-x-2 whitespace-nowrap text-[min(1.0625rem,3.7vw)] font-bold sm:gap-x-3" style={d(320)}>
              <span>Digital growth</span>
              <span className="text-[var(--orange)]" aria-hidden="true">|</span>
              <span>Creative solutions</span>
              <span className="text-[var(--orange)]" aria-hidden="true">|</span>
              <span>Real results</span>
            </p>
            <p className="nyx-lede nyx-muted nyx-load nyx-load-solid mt-4 max-w-[30rem]" style={d(400)}>
              Digital marketing, web and software, CRM, AI and lead closing from a quality team. Based in India, working with clients worldwide.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:justify-self-end">
            <div className="nyx-load grid grid-cols-[auto_1fr] items-center justify-items-start gap-y-3 max-[349px]:grid-cols-1 sm:grid-cols-[auto_auto_1fr] sm:gap-x-6 lg:flex lg:gap-x-6" style={d(480)}>
              <Button variant="primary" size="xl" onClick={openBooking} data-testid="button-hero-cta">
                Book a free discovery call
                <ArrowUpRight />
              </Button>
              <Mascot />
              <Link href="/case-studies" className="group inline-flex min-h-11 items-center gap-2 font-bold" data-testid="button-hero-secondary">
                <span className="nyx-ulink">See our work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-45" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="nyx-load mt-10 grid grid-cols-1 items-center gap-x-6 gap-y-8 border-t border-white/15 pt-6 lg:grid-cols-4 lg:max-xl:pr-16" style={d(560)}>
          <dl className="grid grid-cols-3 gap-4 max-md:gap-2 lg:col-span-3">
            {STATS.map((s) => (
              <div key={s.label} className="@container flex flex-col-reverse items-center justify-end gap-2 text-center">
                <dt className="text-[0.8125rem] leading-snug text-[#faf7f2]/75">{s.label}</dt>
                {/* Words, not numbers: the regular face, sized to its column (the wide display face won't fit). */}
                <dd className="flex h-[clamp(1.25rem,min(5vw,7svh),4rem)] items-end justify-center whitespace-nowrap text-[min(14cqw,2.25rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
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
