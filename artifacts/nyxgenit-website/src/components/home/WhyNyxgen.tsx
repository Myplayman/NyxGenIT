import { SectionHead } from "./SectionHead";

const REASONS = [
  { title: "Based in India", text: "A skilled, English-speaking team in India gives you global quality with a real cost advantage." },
  { title: "Best Rates", text: "Transparent, competitive pricing. Premium output without premium overheads." },
  { title: "Flexible Engagement", text: "Dedicated team, monthly, hourly or project based. Pick what fits your goals." },
  { title: "Regular Reviews", text: "Weekly updates and reviews that keep you in control." },
  { title: "One Partner, Every Need", text: "Lead generation, software, marketing, design, video and AI under one roof." },
  { title: "Agency Friendly", text: "White label services so agencies can grow under their own brand." },
];

/**
 * 03, Why NyxGen: six tiles on pink. Hovering (or focusing) a tile turns it
 * ink and opens its text; touch screens show the text all the time.
 * The text is always in the page, so screen readers and search see it.
 */
export function WhyNyxgen() {
  return (
    <section className="surface-pink nyx-section relative" aria-labelledby="why-title">
      <div className="nyx-wrap">
        <SectionHead n="03" label="Why NyxGen" id="why-title" lines={["Built for results.", { text: "Priced for growth.", className: "text-black/60" }]} />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-2xl)] border border-black/15 bg-black/15 sm:grid-cols-2 md:mt-20 lg:grid-cols-3" data-reveal="stagger">
          {REASONS.map((r, i) => (
            <li
              key={r.title}
              tabIndex={0}
              className="nyx-tile relative flex min-h-[14rem] flex-col justify-end bg-[hsl(var(--background))] p-7 outline-none transition-colors duration-500 hover:bg-[#0b0b0f] hover:text-[#faf7f2] focus-visible:bg-[#0b0b0f] focus-visible:text-[#faf7f2] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--yellow)] md:min-h-[18rem] md:p-8"
            >
              <span className="nyx-label absolute left-7 top-7 tabular-nums opacity-70 md:left-8 md:top-8">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="nyx-h3">{r.title}</h3>
              <div className="nyx-tile-desc">
                <p className="nyx-body pt-3 opacity-80">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
