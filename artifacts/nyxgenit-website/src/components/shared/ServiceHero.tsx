import type { CSSProperties } from "react";
import { openBooking } from "@/lib/popups";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SplitReveal } from "@/components/nyx/Type";
import { SERVICES } from "@/lib/brand";

interface ServiceHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  subtitle: string;
  /** Legacy props — ignored. */
  gradient?: string;
  particles?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  /** When set, the button runs this (e.g. opens a popup) instead of following ctaHref. */
  onCta?: () => void;
  scrollLabel?: string;
}

const d = (ms: number) => ({ ["--d" as string]: ms }) as CSSProperties;

/** Inner-page hero: black, editorial, left-aligned. Load motion is CSS only. */
export function ServiceHero({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  ctaLabel = "Book a free strategy call",
  ctaHref = "/contact",
  onCta,
  scrollLabel = "Explore services",
}: ServiceHeroProps) {
  const [location] = useLocation();
  const svc = SERVICES.find((s) => location.startsWith(s.href));
  const opensBooking = ctaHref.startsWith("/contact");

  return (
    <section className="relative bg-black text-foreground pt-28 md:pt-36 pb-12 md:pb-16 min-h-[72svh] flex flex-col">
      <div className="nyx-wrap flex-1 flex flex-col">
        <div className="grid grid-cols-12 gap-6 nyx-label nyx-muted border-b border-white/10 pb-4 nyx-load" style={d(80)}>
          <div className="col-span-12 md:col-span-8 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 bg-[var(--orange)]" aria-hidden="true" />
            {eyebrow}
          </div>
          {svc && (
            <div className="hidden md:block md:col-span-4 text-right tabular-nums">
              Service {svc.index} / 0{SERVICES.length}
            </div>
          )}
        </div>

        <SplitReveal
          as="h1"
          trigger="load"
          delay={0.12}
          className="mt-12 md:mt-16 nyx-display-lg max-w-[17ch]"
          lines={titleAccent ? [title, { text: titleAccent, className: "text-foreground/60" }] : [title]}
        />

        <div className="mt-auto pt-14 grid grid-cols-12 gap-x-6 gap-y-8 items-end">
          <p className="col-span-12 md:col-span-7 lg:col-span-6 nyx-lede nyx-muted max-w-[38rem] nyx-load nyx-load-solid" style={d(420)}>
            {subtitle}
          </p>
          <div className="col-span-12 md:col-span-5 lg:col-span-6 flex flex-wrap items-center md:justify-end gap-x-7 gap-y-4 nyx-load" style={d(520)}>
            <a href="#main-content" className="group inline-flex min-h-11 items-center gap-2 font-medium">
              <span className="nyx-ulink">{scrollLabel}</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            {onCta || opensBooking ? (
              <Button variant="primary" size="xl" onClick={onCta ?? openBooking}>
                {ctaLabel}
                <ArrowUpRight />
              </Button>
            ) : (
              <Button variant="primary" size="xl" asChild>
                <Link href={ctaHref}>
                  {ctaLabel}
                  <ArrowUpRight />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
      <span id="main-content" className="absolute bottom-0" aria-hidden="true" />
    </section>
  );
}
