import { Users, CalendarClock, Timer, Flag } from "lucide-react";
import { SectionHead } from "./SectionHead";

const MODELS = [
  {
    icon: Users,
    name: "Dedicated Team",
    text: "Developers, designers, marketers or callers who work only for you, full time, billed monthly.",
    best: "Long term products and ongoing growth",
  },
  {
    icon: CalendarClock,
    name: "Monthly Retainer",
    text: "A fixed monthly fee for a clear scope, like lead generation, SEO, social, video or website care.",
    best: "Predictable budgets, steady results",
  },
  {
    icon: Timer,
    name: "Hourly",
    text: "Pay for the hours you use. Start small and scale up whenever you are ready.",
    best: "Quick tasks and changing needs",
  },
  {
    icon: Flag,
    name: "Project Based",
    text: "A fixed cost and timeline, delivered in clear phases from idea to launch.",
    best: "Defined scope with a clear finish line",
  },
];

/** 08, Engagement models: four ways to work together, each with a "Best for" line. */
export function Engagement() {
  return (
    <section className="nyx-section relative text-[#faf7f2]" aria-labelledby="engage-title">
      <div className="nyx-wrap">
        <SectionHead
          n="06"
          label="Engagement models"
          id="engage-title"
          lines={["Work with us", { text: "your way.", className: "text-white/60" }]}
          lede="Pick the model that fits today and change it as the work grows."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-y-0">
          {MODELS.map((m, i) => (
            <li key={m.name} className="flex flex-col overflow-hidden rounded-[var(--radius-xl)] bg-[#faf7f2] text-[#0b0b0f] transition-colors duration-300 hover:bg-[var(--yellow)] focus-within:bg-[var(--yellow)] lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <span className="h-1.5 w-full bg-[var(--yellow)]" aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6 md:p-7 lg:row-span-4 lg:grid lg:grid-rows-subgrid">
                <m.icon className="h-6 w-6" aria-hidden="true" />
                <h3 className="nyx-h3 mt-6">{m.name}</h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-black/70">{m.text}</p>
                <p className="mt-6 border-t border-black/10 pt-4 text-[0.875rem]">
                  <span className="nyx-label block text-black/70">Best for</span>
                  <span className="mt-1 block font-bold">{m.best}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
