import { Marquee } from "@/components/shared/Marquee";

const services = [
  "Custom Web Development",
  "SEO & Paid Ads",
  "CRM Implementation",
  "AI & Automations",
  "UI/UX Design",
  "Content Strategy",
  "Email Marketing",
  "Brand & Reputation",
];

/** Orange band of the services we deliver, drifting sideways (CSS only). */
export function ServiceMarquee() {
  return (
    <section className="relative bg-[var(--orange)] text-black py-5 md:py-7" aria-label="What we deliver">
      <h2 className="sr-only">Services we deliver</h2>
      <ul className="sr-only">
        {services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div aria-hidden="true">
        <Marquee duration={38} edgeFade={false} gap="gap-[0.45em]" className="font-display font-semibold text-[clamp(2rem,5.4vw,5.5rem)] tracking-[-0.03em] leading-none [--mq-gap:0.45em]">
          {services.map((s) => (
            <span key={s} className="flex items-center gap-[0.45em] whitespace-nowrap">
              <span>{s}</span>
              <span className="inline-block h-[0.22em] w-[0.22em] bg-black" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
