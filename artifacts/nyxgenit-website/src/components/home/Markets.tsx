import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "./SectionHead";

/* Simplified flags (decorative; the market name is always written out). viewBox 0 0 30 20. */
const UK = (
  <>
    <rect width="30" height="20" fill="#012169" />
    <path d="M0 0L30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
    <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.4" />
    <path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6" />
    <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.4" />
  </>
);
const FLAGS: Record<string, ReactNode> = {
  india: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#FF9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.7" />
    </>
  ),
  usa: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} y={(i * 40) / 13} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="13" height={(20 / 13) * 7} fill="#3C3B6E" />
    </>
  ),
  europe: (
    <>
      <rect width="30" height="20" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={15 + 6 * Math.cos((i * Math.PI) / 6)} cy={10 + 6 * Math.sin((i * Math.PI) / 6)} r="0.9" fill="#FFCC00" />
      ))}
    </>
  ),
  uae: (
    <>
      <rect width="30" height="6.67" fill="#00732F" />
      <rect y="6.67" width="30" height="6.67" fill="#fff" />
      <rect y="13.33" width="30" height="6.67" fill="#000" />
      <rect width="7.5" height="20" fill="#FF0000" />
    </>
  ),
  saudi: (
    <>
      <rect width="30" height="20" fill="#006C35" />
      <path d="M9 8.5h12M10 10.5h10" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M8 14h14" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  uk: UK,
  canada: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="7.5" height="20" fill="#D52B1E" />
      <rect x="22.5" width="7.5" height="20" fill="#D52B1E" />
      <path
        d="M15 4.2l1 2 1.4-.6-.4 2.6 1.8-1.6.4 1 1.6-.3-.6 1.8.8.5-3 2.4.3 1.2-2.9-.4V15h-.8v-2.2l-2.9.4.3-1.2-3-2.4.8-.5-.6-1.8 1.6.3.4-1 1.8 1.6-.4-2.6 1.4.6z"
        fill="#D52B1E"
      />
    </>
  ),
  australia: (
    <>
      <rect width="30" height="20" fill="#00008B" />
      <g transform="scale(0.5)">{UK}</g>
      <circle cx="7.5" cy="15" r="1.5" fill="#fff" />
      {[
        [22, 4.5],
        [25.5, 9],
        [22, 16],
        [18.5, 9.5],
        [23.5, 11.5],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" fill="#fff" />
      ))}
    </>
  ),
  singapore: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="10" fill="#EF3340" />
      <circle cx="7" cy="5" r="3.2" fill="#fff" />
      <circle cx="8.3" cy="5" r="3" fill="#EF3340" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={11 + 1.8 * Math.cos(((i * 72 - 90) * Math.PI) / 180)} cy={5 + 1.8 * Math.sin(((i * 72 - 90) * Math.PI) / 180)} r="0.5" fill="#fff" />
      ))}
    </>
  ),
};

/* Thin line-art landmarks, viewBox 0 0 120 72. */
const LANDMARKS: Record<string, string> = {
  india:
    "M8 66H112M24 66V52H96V66M54 66V58a6 6 0 0 1 12 0V66M42 52C42 40 50 34 60 27C70 34 78 40 78 52M60 27V18M58 20h4M30 52c0-5 3-8 6-8s6 3 6 8M78 52c0-5 3-8 6-8s6 3 6 8M14 66V34M18 66V34M13 34h6M16 34V29M102 66V34M106 66V34M101 34h6M104 34V29",
  usa: "M8 66H112M46 66V36H74V66M50 36V28H70V36M54 28V20H66V28M57 20V13H63V20M60 13V4M52 44H68M52 52H68M52 60H68M30 66V48H46M74 48H90V66",
  europe: "M8 66H112M38 66L54 18H66L82 66M44 66Q60 50 76 66M47 44H73M51 32H69M54 18L58 8H62L66 18M60 8V3",
  middleeast: "M8 66H112M52 66V40H56V26H58V14H60V3M68 66V40H64V26H62V14H60M44 66V52H52M76 66V52H68M56 52H64M56 40H64",
  uk: "M8 66H112M52 66V22H68V66M50 22H70M52 22L60 6L68 22M60 6V2M55 30a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M60 30V27M60 30h2M56 44H64M56 52H64M56 60H64M30 66V50H52M68 50H90V66",
  canada: "M8 66H112M56 66L58.5 36H61.5L64 66M53 30H67L65 36H55ZM58 30V22H62V30M60 22V3M40 66V54H52M68 54H80V66",
  australia:
    "M6 66H114M12 60H108M18 60C24 44 32 36 44 32C42 44 40 52 40 60M36 60C44 40 54 30 68 26C64 40 62 50 62 60M58 60C66 44 76 36 88 34C86 44 84 52 84 60M80 60C86 50 94 46 102 46C100 52 99 56 99 60",
  singapore: "M8 66H112M30 66V26H40V66M54 66V26H64V66M78 66V26H88V66M24 24H96Q102 24 104 20M24 24V20H96",
  world: "M36 36a24 24 0 1 0 48 0a24 24 0 1 0 -48 0M36 36H84M60 12V60M60 12C48 22 48 50 60 60C72 50 72 22 60 12M40 24H80M40 48H80",
};

const ALL = "digital marketing, websites and software, CRM, AI, lead closing and customer support, all from a quality team";

/** One page each at /markets/<slug>. The copy only states what the site already says: HQ in Punjab, serving these regions. */
export const MARKETS: { slug: string; name: string; region: string; text: string; intro: string; flags: string[]; art: string }[] = [
  { slug: "india", name: "India", region: "India", text: "HQ & Delivery, Punjab", flags: ["india"], art: "india",
    intro: `Our headquarters and delivery team are in Punjab. We work with businesses across India on ${ALL}.` },
  ...(
    [
      ["usa", "USA", "the United States", ["usa"], "usa"],
      ["europe", "Europe", "Europe", ["europe"], "europe"],
      ["middle-east", "Middle East", "the UAE and Saudi Arabia", ["uae", "saudi"], "middleeast"],
      ["uk", "UK", "the United Kingdom", ["uk"], "uk"],
      ["canada", "Canada", "Canada", ["canada"], "canada"],
      ["australia", "Australia", "Australia", ["australia"], "australia"],
      ["singapore", "Singapore", "Singapore", ["singapore"], "singapore"],
    ] as const
  ).map(([slug, name, region, flags, art]) => ({
    slug,
    name,
    region,
    text: `Serving businesses across ${region}`,
    intro: `We work with businesses across ${region} from our delivery team in Punjab, India: ${ALL}.`,
    flags: [...flags],
    art,
  })),
];

/** A market's flags, for its page. */
export function MarketFlags({ m, size = 36 }: { m: (typeof MARKETS)[number]; size?: number }) {
  return (
    <span className="flex gap-1.5">
      {m.flags.map((f) => (
        <svg key={f} viewBox="0 0 30 20" width={size} height={(size * 2) / 3} className="rounded-[4px] ring-1 ring-white/15" aria-hidden="true">
          {FLAGS[f]}
        </svg>
      ))}
    </span>
  );
}

function Card({ m }: { m: (typeof MARKETS)[number] }) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <MarketFlags m={m} />
        <ArrowUpRight className="h-5 w-5 text-white/40 transition-colors duration-500 group-hover:text-[var(--orange)]" aria-hidden="true" />
      </div>
      <svg
        viewBox="0 0 120 72"
        className="mt-6 h-20 w-full text-white/55 transition-colors duration-500 group-hover:text-[var(--orange)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={LANDMARKS[m.art]} />
      </svg>
      <h3 className="mt-6 font-display text-[1.375rem] font-extrabold uppercase leading-none">{m.name}</h3>
      <p className="mt-2 text-[0.9375rem] text-white/70">{m.text}</p>
    </>
  );
}

/** 09, Markets: where NyxGen works, one card per region. */
export function Markets() {
  return (
    <section className="nyx-section relative bg-[#0b0b0f] text-[#faf7f2]" aria-labelledby="markets-title">
      <div className="nyx-wrap">
        <SectionHead
          n="08"
          label="Global reach"
          id="markets-title"
          lines={["Based in India.", { text: "Working worldwide.", className: "text-white/60" }]}
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3" data-reveal="stagger">
          {MARKETS.map((m) => (
            <li key={m.slug}>
              <Link href={`/markets/${m.slug}`} className="nyx-card nyx-gborder group flex h-full flex-col p-6 md:p-7" aria-label={`${m.name}: ${m.text}`}>
                <Card m={m} />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="nyx-card nyx-gborder group flex h-full flex-col p-6 md:p-7">
              <svg
                viewBox="0 0 120 72"
                className="mt-[3rem] h-20 w-full text-white/55 transition-colors duration-500 group-hover:text-[var(--orange)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={LANDMARKS.world} />
              </svg>
              <h3 className="mt-6 font-display text-[1.375rem] font-extrabold uppercase leading-none">Your region</h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-[0.9375rem] font-bold text-[var(--orange)]">
                Let's talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </p>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
