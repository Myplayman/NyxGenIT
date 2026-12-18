import { SectionHead } from "./SectionHead";

const CEO = { name: "Shubham Sharma", role: "Chief Executive Officer", slug: "shubham-sharma" };
const TEAM = [
  { name: "Abhishek Kaushik", role: "Business Head - Client projects & Client Communications", slug: "abhishek-kaushik" },
  { name: "Aman K Bhardwaj", role: "Business Development Manager", slug: "aman-k-bhardwaj" },
  { name: "Adityaveer Singh", role: "Digital Strategist & Operations", slug: "adityaveer-singh" },
  { name: "Naman Chhabra", role: "Marketing Head", slug: "naman-chhabra" },
  { name: "Nidhi Gogna", role: "Social Media Manager", slug: "nidhi-gogna" },
];

function Portrait({ slug, name, sizes }: { slug: string; name: string; sizes: string }) {
  return (
    <div className="nyx-portrait">
      <div className="overflow-hidden rounded-[calc(var(--radius-xl)-3px)] bg-white/5">
        <img
          src={`/team/${slug}-280.webp`}
          srcSet={`/team/${slug}-280.webp 280w, /team/${slug}.webp 840w`}
          sizes={sizes}
          width={280}
          height={360}
          loading="lazy"
          decoding="async"
          alt={`Portrait of ${name}`}
          className="block aspect-[7/9] h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

/** 07, Team (#team, the nav's "Our Team" target). Photos share one natural colour grade; a border lights up on hover. */
export function Team() {
  return (
    <section id="team" className="nyx-section relative scroll-mt-24 bg-[#0b0b0f] text-[#faf7f2]" aria-labelledby="team-title">
      <div className="nyx-wrap">
        <SectionHead n="06" label="Our team" id="team-title" lines={["The people", { text: "behind NyxGen.", className: "text-white/60" }]} />

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-20">
          {/* Featured: the CEO, larger and first. */}
          <div className="group col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-5 lg:col-start-1" data-reveal="up">
            <Portrait slug={CEO.slug} name={CEO.name} sizes="(min-width: 1024px) 38vw, (min-width: 640px) 64vw, 92vw" />
            <span className="nyx-label mt-6 block text-[var(--orange)]">Featured</span>
            <h3 className="nyx-h3 mt-2 text-[clamp(1.375rem,2.2vw,2rem)]">{CEO.name}</h3>
            <p className="mt-1 text-white/70">{CEO.role}</p>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3" data-reveal="stagger">
              {TEAM.map((m) => (
                <li key={m.slug} className="group">
                  <Portrait slug={m.slug} name={m.name} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw" />
                  <h3 className="mt-4 font-display text-[clamp(0.875rem,1.15vw,1.0625rem)] font-extrabold uppercase leading-tight">{m.name}</h3>
                  <p className="mt-1 text-[0.875rem] text-white/70">{m.role}</p>
                </li>
              ))}
            </ul>
          </div>

          <figure className="col-span-12 border-t border-white/15 pt-8" data-reveal="up">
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
      </div>
    </section>
  );
}
