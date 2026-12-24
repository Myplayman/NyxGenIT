import { SectionHead } from "./SectionHead";

const CEO = { name: "Shubham Sharma", role: "Chief Executive Officer", slug: "shubham-sharma" };
const TEAM = [
  { name: "Abhishek Kaushik", role: "Business Head - Client projects & Client Communications", slug: "abhishek-kaushik" },
  { name: "Aman K Bhardwaj", role: "Business Development Manager", slug: "aman-k-bhardwaj" },
  { name: "Adityaveer Singh", role: "Digital Strategist & Operations", slug: "adityaveer-singh" },
  { name: "Naman Chhabra", role: "Marketing Head", slug: "naman-chhabra" },
  { name: "Nidhi Gogna", role: "Marketing Head", slug: "nidhi-gogna" },
  { name: "Shammi Ahmad", role: "Senior HR", slug: "shammi-ahmad" },
];

/** Grid spots for the CEO and the two people beside them; everyone else flows into the row below. */
const PLACE = [
  "col-start-2 sm:col-start-3 lg:col-start-4 lg:row-start-1",
  "sm:col-start-1 lg:col-start-2 lg:row-start-1",
  "lg:col-start-6 lg:row-start-1",
];

function Portrait({ slug, name }: { slug: string; name: string }) {
  return (
    <div className="nyx-portrait">
      <div className="overflow-hidden rounded-[calc(var(--radius-xl)-3px)] bg-white/5">
        <img
          src={`/team/${slug}-280.webp`}
          srcSet={`/team/${slug}-280.webp 280w, /team/${slug}.webp 840w`}
          sizes="(min-width: 1024px) 23vw, (min-width: 640px) 30vw, 46vw"
          width={280}
          height={280}
          loading="lazy"
          decoding="async"
          alt={`Portrait of ${name}`}
          className="block aspect-square h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

/** 07, Team (#team, the nav's "Our Team" target). Photos are square crops with the eyes at 42% height and heads the same size; a border lights up on hover. */
export function Team() {
  return (
    <section id="team" className="nyx-section relative scroll-mt-24 bg-[#0b0b0f] text-[#faf7f2]" aria-labelledby="team-title">
      <div className="nyx-wrap">
        <SectionHead n="06" label="Our team" id="team-title" lines={["The people", { text: "behind NyxGen.", className: "text-white/60" }]} />

        {/* Same-size cards, two columns each, mirrored around the CEO: 1+2+2+2 on phones, 1+3+3 on tablets, 3+4 on desktop. */}
        <ul className="mt-14 grid grid-cols-4 gap-x-5 gap-y-8 text-center sm:grid-cols-6 md:mt-20 lg:grid-cols-8 lg:gap-x-6 lg:gap-y-12" data-reveal="stagger">
          {[CEO, ...TEAM].map((m, i) => (
            <li key={m.slug} className={`group col-span-2 ${PLACE[i] ?? ""}`}>
              <Portrait slug={m.slug} name={m.name} />
              <h3 className="mt-4 font-display text-[clamp(0.875rem,1.15vw,1.0625rem)] font-extrabold uppercase leading-tight">{m.name}</h3>
              <p className={`mt-1 text-[0.875rem] ${m === CEO ? "text-[var(--orange)]" : "text-white/70"}`}>{m.role}</p>
            </li>
          ))}
        </ul>

        <figure className="mt-12 border-t border-white/15 pt-8" data-reveal="up">
          <blockquote>
            <p className="font-display text-[clamp(1.375rem,2.4vw,2.25rem)] font-extrabold uppercase leading-[1.05]">
              <span className="nyx-grad-text">“</span>NyxGen Transitions was founded on the principle of keeping people first.<span className="nyx-grad-text">”</span>
            </p>
          </blockquote>
          <figcaption className="mt-4 text-[0.875rem] text-white/70">
            {CEO.name}, {CEO.role}, NyxGen Transitions
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
