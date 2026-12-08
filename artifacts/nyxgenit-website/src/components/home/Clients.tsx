import { useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { CLIENTS, REVIEW_PLATFORMS } from "@/lib/brand";
import { STAR } from "@/components/shared/GoogleBadge";
import { Marquee } from "@/components/shared/Marquee";
import { SplitReveal } from "@/components/nyx/Type";

/** Intrinsic logo sizes, so each image reserves its box before it loads (no layout shift). */
const SIZE: Record<string, [number, number]> = {
  "/clients/nestle.svg": [300, 82],
  "/clients/monster.webp": [881, 400],
  "/clients/lays.svg": [251, 231],
  "/clients/titleist.webp": [442, 128],
  "/clients/callaway.webp": [426, 245],
  "/clients/ping.webp": [377, 93],
};

/** Review platform marks: Google's G and a Clutch C drawn inline; GoodFirms' shield from goodfirms.co. */
const PLATFORM_LOGO: Record<string, ReactNode> = {
  Google: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  ),
  Clutch: (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path d="M18.4 17.1A8.3 8.3 0 1 1 18.4 6.9" fill="none" stroke="#faf7f2" strokeWidth="3.2" strokeLinecap="butt" />
      <circle cx="12" cy="12" r="3.1" fill="#EF4335" />
    </svg>
  ),
  GoodFirms: <img src="/reviews/goodfirms.webp" alt="" width={83} height={96} className="h-7 w-auto" loading="lazy" decoding="async" />,
};

/** `repeat`: a second pass of the same logos so one copy is wider than a large screen; hidden from screen readers. */
function Item({ c, repeat = false }: { c: (typeof CLIENTS)[number]; repeat?: boolean }) {
  const [w, h] = (c.logo && SIZE[c.logo]) || [160, 56];
  return (
    <div
      className="flex h-20 min-w-[10.5rem] items-center justify-center rounded-[var(--radius-lg)] border border-white/10 px-8 md:h-24"
      aria-hidden={repeat || undefined}
      data-repeat={repeat || undefined}
    >
      {c.logo ? (
        <img src={c.logo} alt={repeat ? "" : c.name} width={w} height={h} loading="lazy" decoding="async" className="nyx-logo h-9 w-auto max-w-[8.5rem] object-contain md:h-11" />
      ) : (
        <span className="nyx-logo whitespace-nowrap font-display text-[1.25rem] font-extrabold uppercase tracking-[-0.01em] md:text-[1.5rem]">{c.name}</span>
      )}
    </div>
  );
}

/** Five stars filled in orange up to the rating (4.7 fills 94%). Decorative: the number is the text. */
function Stars({ value }: { value: number }) {
  const row = (
    <svg viewBox="0 0 120 24" width="100" height="20" className="block max-w-none" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={STAR} transform={`translate(${i * 24} 0)`} fill="currentColor" />
      ))}
    </svg>
  );
  return (
    <span className="relative block w-[100px] text-white/20">
      {row}
      <span className="absolute inset-y-0 left-0 overflow-hidden text-[var(--orange)]" style={{ width: `${(value / 5) * 100}%` }}>
        {row}
      </span>
    </span>
  );
}

/**
 * "Trusted by clients worldwide": one logo row drifting sideways (CSS
 * marquee). Greyscale until hover; hovering pauses the strip, and the button
 * pauses it for people who prefer no movement.
 * Below the logos: ratings on Clutch, Google and GoodFirms.
 */
export function Clients() {
  const [paused, setPaused] = useState(false);
  const row = (list: typeof CLIENTS) => [
    ...list.map((c) => <Item key={c.name} c={c} />),
    ...list.map((c) => <Item key={`${c.name}-r`} c={c} repeat />),
  ];
  return (
    <section className="relative border-t border-white/10 bg-[#0b0b0f] py-16 text-[#faf7f2] md:py-24" aria-labelledby="clients-title">
      <div className="nyx-wrap flex flex-wrap items-end justify-between gap-6">
        <SplitReveal id="clients-title" className="nyx-display-md" lines={["Trusted by", { text: "clients worldwide.", className: "text-white/60" }]} />
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="nyx-marquee-ctl inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 text-[0.875rem] font-bold hover:border-[var(--orange)]"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          {paused ? "Play logos" : "Pause logos"}
        </button>
      </div>
      <div className="nyx-marquee-wrap mt-10 md:mt-14" data-paused={paused || undefined}>
        <Marquee label="Client logos" duration={42} gap="gap-4" className="[--mq-gap:1rem]">
          {row(CLIENTS)}
        </Marquee>
      </div>

      <div className="nyx-wrap mt-14 md:mt-20">
        <p className="nyx-label text-white/60">Rated on</p>
        <ul className="mt-6 grid border-t border-white/15 sm:grid-cols-3" data-reveal="stagger">
          {REVIEW_PLATFORMS.map((p) => (
            <li key={p.name} className="border-b border-white/15 py-8 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
              <p className="flex items-center gap-3 font-display text-[1.25rem] font-extrabold uppercase">
                {PLATFORM_LOGO[p.name]}
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="nyx-ulink">
                    {p.name}
                    <span className="sr-only"> reviews (opens in a new tab)</span>
                  </a>
                ) : (
                  p.name
                )}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-display text-[clamp(3rem,6vw,5rem)] font-extrabold leading-none tabular-nums">{p.rating.toFixed(1)}</span>
                <span className="flex flex-col gap-1.5">
                  <Stars value={p.rating} />
                  <span className="text-[0.8125rem] text-white/60">out of 5</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
