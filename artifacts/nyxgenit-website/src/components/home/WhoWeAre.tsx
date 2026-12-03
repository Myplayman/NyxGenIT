import { SectionHead } from "./SectionHead";

const PILLARS = [
  { title: "Based in India", text: "Global quality, delivered from India." },
  { title: "Best Rates", text: "Premium work at the best rates." },
  { title: "Clients Worldwide", text: "Already collaborating across the globe." },
  { title: "Flexible Engagement", text: "Dedicated team, monthly, hourly or project based." },
];

/** 01, Who we are: brochure story and four pillar tiles (text opens on hover or focus). */
export function WhoWeAre() {
  return (
    <section id="about" className="surface-yellow nyx-section relative" aria-labelledby="who-title">
      <div className="nyx-wrap">
        <SectionHead n="01" label="Who we are" id="who-title" lines={["Anything is possible", { text: "if you set your mind to it.", className: "text-black/60" }]} />

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-20">
          <div className="col-span-12 xl:col-span-5">
            <p className="nyx-lede" data-reveal="up">
              NyxGen Transitions began with a simple conviction: technology should be a growth partner, not a hurdle.
            </p>
            <p className="nyx-body nyx-muted mt-5" data-reveal="up">
              What started as a small team solving hard problems for early clients has grown into a full-service technology and digital transformation company, built
              around curiosity, craftsmanship and follow-through. Every great achievement starts with a single, well-cultivated idea.
            </p>
          </div>

          <div className="col-span-12 xl:col-span-6 xl:col-start-7">
            <ul className="grid gap-4 sm:grid-cols-2" data-reveal="stagger">
              {PILLARS.map((p, i) => (
                <li
                  key={p.title}
                  tabIndex={0}
                  className="nyx-tile relative flex min-h-[10rem] flex-col justify-end rounded-[var(--radius-xl)] border border-black/20 bg-white/30 p-6 outline-none transition-colors duration-500 hover:border-transparent hover:bg-[#0b0b0f] hover:text-[#faf7f2] focus-visible:bg-[#0b0b0f] focus-visible:text-[#faf7f2] focus-visible:ring-2 focus-visible:ring-[var(--orange)] md:min-h-[13rem]"
                >
                  <span className="nyx-label absolute left-6 top-6 tabular-nums opacity-70">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-[1.0625rem] font-extrabold uppercase">{p.title}</h3>
                  <div className="nyx-tile-desc">
                    <p className="pt-1.5 text-[0.9375rem] leading-relaxed opacity-80">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
