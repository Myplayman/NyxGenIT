import type { CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Car, Gamepad2, GraduationCap, HeartPulse, ShoppingCart, Store, type LucideIcon } from "lucide-react";
import { CHART } from "@/lib/work";
import { SectionHead } from "./SectionHead";

const INDUSTRIES: { name: string; text: string; href?: string; icon: LucideIcon }[] = [
  {
    name: "E-commerce",
    text: "E-commerce is transforming the way businesses reach and engage with customers. We help businesses build and optimize their online presence through customized strategies, whether you are just starting out or ready to take your e-commerce efforts to the next level.",
    href: "/industries/ecommerce",
    icon: ShoppingCart,
  },
  {
    name: "Healthcare",
    text: "Our healthcare IT services modernize foundational infrastructure to enable an ecosystem-based operating model, so clients can prioritize collaboration, agility and resilience while delivering the care experiences patients expect.",
    href: "/industries/healthcare",
    icon: HeartPulse,
  },
  {
    name: "Retail",
    text: "With far more sales happening online, we help retailers generate exceptional revenue growth by driving a higher percentage of sales from digital channels.",
    icon: Store,
  },
  {
    name: "Edtech",
    text: "Data analytics, AI and machine learning enable hyper-personalized student experiences, helping to identify and support at-risk learners and meet the unique needs of each student.",
    href: "/industries/education",
    icon: GraduationCap,
  },
  {
    name: "Automotive",
    text: "We use human-centered design, data-driven intelligence and at-scale digital engineering to help automotive suppliers, dealers and finance companies transform the customer experience.",
    href: "/industries/automotive",
    icon: Car,
  },
  {
    name: "Gaming & Media",
    text: "From fantasy sports and game studios to streaming platforms, we build engaging, scalable experiences that keep players and viewers coming back.",
    icon: Gamepad2,
  },
];

/** Bento spans on large screens: wide, narrow / narrow, wide / wide, narrow. */
const SPAN = ["lg:col-span-2", "", "", "lg:col-span-2", "lg:col-span-2", ""];
/** Hover colours that stand out on the orange section. */
const FILL = [CHART[0], CHART[3], CHART[1], "#faf7f2"];

/**
 * 06, Industries: a bento grid of ink windows on orange. Hovering or focusing
 * a window floods it with its colour and opens its text and link; touch
 * screens always show the text. Windows are tall enough that opening never
 * changes their size, so nothing below moves.
 */
export function Industries() {
  return (
    <section className="surface-orange nyx-section relative" aria-labelledby="industries-title">
      <div className="nyx-wrap">
        <SectionHead n="06" label="Industries" id="industries-title" lines={["Industries", { text: "we know well.", className: "text-black/60" }]} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3" data-reveal="stagger">
          {INDUSTRIES.map((ind, i) => (
            <li
              key={ind.name}
              tabIndex={ind.href ? undefined : 0}
              data-icon
              className={`nyx-tile group relative flex min-h-[17rem] flex-col justify-end overflow-hidden rounded-[var(--radius-2xl)] bg-[#0b0b0f] p-7 text-[#faf7f2] outline-none transition-colors duration-500 hover:bg-[var(--c)] hover:text-[#0b0b0f] focus-within:bg-[var(--c)] focus-within:text-[#0b0b0f] md:min-h-[26rem] md:p-8 ${SPAN[i]}`}
              style={{ ["--c" as string]: FILL[i % FILL.length] } as CSSProperties}
            >
              <span className="nyx-label absolute left-7 top-7 tabular-nums opacity-70 md:left-8 md:top-8">{String(i + 1).padStart(2, "0")}</span>
              <ind.icon
                className="absolute right-6 top-6 h-14 w-14 text-[var(--c)] transition-[color,transform] duration-500 ease-[var(--ease-nyx)] group-hover:-rotate-12 group-hover:text-[#0b0b0f] group-focus-within:text-[#0b0b0f] md:right-8 md:top-8 md:h-20 md:w-20"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <h3
                className={`font-display font-extrabold uppercase leading-[0.95] transition-transform duration-500 ease-[var(--ease-nyx)] group-hover:translate-x-1 text-[clamp(1.375rem,2.1vw,2.25rem)]`}
              >
                {ind.name}
              </h3>
              <div className="nyx-tile-desc">
                <div className="pt-3">
                  <p className="nyx-body max-w-xl opacity-80">{ind.text}</p>
                  {ind.href && (
                    <Link href={ind.href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-bold">
                      <span className="nyx-ulink">{ind.name} services</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
