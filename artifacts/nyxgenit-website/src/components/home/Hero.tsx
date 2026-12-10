import type { CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoogleBadge } from "@/components/shared/GoogleBadge";
import { CountUp } from "@/components/shared/CountUp";
import { SplitReveal } from "@/components/nyx/Type";
import { openBooking } from "@/lib/popups";
import { SantaFlyby } from "./SantaFlyby";
import { HeadlineDecor } from "./HeadlineDecor";
import { Mascot } from "./Mascot";
import { HeroParticles } from "./HeroParticles";

const d = (ms: number) => ({ ["--d" as string]: ms }) as CSSProperties;

const STATS: ({ to: number; suffix: string; label: string } | { text: string; label: string })[] = [
  { text: "Worldwide", label: "Clients served" },
  { to: 500, suffix: "+", label: "Projects delivered" },
  { to: 50, suffix: "+", label: "Specialists" },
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
      <SantaFlyby />
      <div className="nyx-wrap relative flex flex-1 flex-col">
        <p className="nyx-label nyx-load" style={d(60)}>
          NyxGen Transitions, digital growth studio
        </p>

        <div className="mt-6 grid flex-1 grid-cols-12 content-end items-end gap-x-6 gap-y-6 md:mt-8">
          <div className="relative col-span-12">
            {/* "THEN WE MAKE" is about 14.3em wide in Syne 800: sized to fit 10 of 12 columns, clear of the mascot, from
                tablets up. Phones: "WE MAKE IT." stays on one line. Capped by screen height so the call to action shows. */}
            <SplitReveal
              as="h1"
              id="hero-title"
              trigger="load"
              delay={0.1}
              className="nyx-display-xl text-[clamp(min(2.25rem,8.8vw),min(5.2vw,9svh),5rem)] !leading-[0.88]"
              lines={["We make it.", "Then we make", { text: "it work.", className: "nyx-grad-words" }]}
            />
            <HeadlineDecor titleId="hero-title" />
          </div>
          <div className="col-span-12 md:col-span-7 lg:col-span-6">
            <p className="nyx-load flex flex-wrap items-center gap-x-3 gap-y-1 text-[1.0625rem] font-bold" style={d(320)}>
              <span>Digital growth</span>
              <span className="text-[var(--orange)]" aria-hidden="true">|</span>
              <span>Creative solutions</span>
              <span className="text-[var(--orange)]" aria-hidden="true">|</span>
              <span>Real results</span>
            </p>
            <p className="nyx-lede nyx-muted nyx-load nyx-load-solid mt-4 max-w-[30rem]" style={d(400)}>
              Digital marketing, web and software, CRM, AI and lead closing from one team. Based in India, working with clients worldwide.
            </p>
          </div>
          <div className="col-span-12 md:col-span-5 lg:col-span-6 md:justify-self-end">
            <div className="nyx-load flex flex-wrap items-center gap-x-6 gap-y-4 max-lg:items-end md:justify-end" style={d(480)}>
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

        <div className="nyx-load mt-10 grid grid-cols-12 items-end gap-x-6 gap-y-8 border-t border-white/15 pt-6" style={d(560)}>
          <dl className="col-span-12 grid grid-cols-3 gap-4 max-md:gap-2 max-md:pr-16 md:col-span-9">{/* pr-16: room for the fixed WhatsApp button on phones */}
            {STATS.map((s) => (
              <div key={s.label} className="@container flex flex-col-reverse justify-end gap-2">
                <dt className="text-[0.8125rem] leading-snug text-[#faf7f2]/75">{s.label}</dt>
                {"text" in s ? (
                  // A word, not a number: the regular face, sized to its column (the wide display face won't fit), on the figures' line.
                  <dd className="flex h-[clamp(1.25rem,min(5vw,7svh),4rem)] items-end whitespace-nowrap text-[min(14cqw,2.25rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
                    {s.text}
                  </dd>
                ) : (
                  <dd className="whitespace-nowrap font-display text-[clamp(1.25rem,min(5vw,7svh),4rem)] font-extrabold leading-none">
                    <CountUp to={s.to} suffix={s.suffix} />
                  </dd>
                )}
              </div>
            ))}
          </dl>
          <div className="col-span-12 md:col-span-3 md:justify-self-end">
            <GoogleBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
