import { LiveGrain } from "./LiveGrain";
import { SectionHead } from "./SectionHead";

const REASONS = [
  { title: "No lock-in", text: "No long-term contracts. Stay for the value, or walk away any time." },
  { title: "8–10 hour replies", text: "That's the average we aim for, so your project keeps moving." },
  { title: "Dedicated teams", text: "Separate specialists for SEO and AI search, PPC, social, video, leads, apps and web." },
  { title: "One agency for all", text: "Marketing, technology and sales under one roof, not multiple vendors." },
  { title: "No empty promises", text: "Clear deliverables, realistic expectations and open progress updates." },
];

// Darker than --orange so orange type keeps contrast on paper.
const ACCENT = "text-[var(--orange-700)]";

/** 01, Who we are: a warm-paper break between two dark sections; the story as a statement, then five reasons to pick us as rows that flood with ink on hover. */
export function WhoWeAre() {
  return (
    <section id="about" className="surface-paper surface-apricot nyx-section relative isolate overflow-hidden" aria-labelledby="who-title">
      <LiveGrain />
      <div className="nyx-wrap">
        <SectionHead n="01" label="Who we are" id="who-title" lines={["Anything is possible", { text: "if you set your mind to it.", className: ACCENT }]} />

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-20">
          <p
            className="col-span-12 text-balance font-medium leading-[1.2] tracking-[-0.02em] text-[clamp(1.5rem,2.9vw,2.6rem)] lg:col-span-8"
            data-reveal="up"
          >
            NyxGen Transitions began with a simple conviction: technology should be a <span className={ACCENT}>growth partner</span>, not a hurdle.
          </p>
          <p className="nyx-body nyx-muted col-span-12 max-w-[52ch] lg:col-span-4 lg:self-end" data-reveal="up">
            What started as a small team solving hard problems for early clients has grown into a full-service technology and digital transformation company, built
            around curiosity, craftsmanship and follow-through.
          </p>
        </div>

        <h2 className="nyx-h3 mt-10 md:mt-14" data-reveal="up">
          Why NyxGenIT? <span className={ACCENT}>Your business comes first.</span>
        </h2>
        <ul className="mt-4 border-t-2 border-[#0b0b0f] md:mt-5" data-reveal="stagger">
          {REASONS.map((p) => (
            <li key={p.title} className="group relative isolate overflow-hidden border-b border-black/20">
              {/* Ink wipes up from the baseline on hover; touch devices just see the row. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[#0b0b0f] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 motion-reduce:transition-none"
              />
              <div className="grid gap-x-10 gap-y-1 px-1 py-3 transition-colors duration-300 group-hover:text-[#faf7f2] md:grid-cols-[1fr_minmax(0,24rem)] md:items-center md:px-4 md:py-5">
                <h3 className="font-display font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-[clamp(0.9rem,4.7vw,1.5rem)] md:text-[clamp(1.25rem,2.9vw,2.75rem)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-4">
                  {p.title}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-black/70 transition-colors duration-300 group-hover:text-[#faf7f2]/75">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
