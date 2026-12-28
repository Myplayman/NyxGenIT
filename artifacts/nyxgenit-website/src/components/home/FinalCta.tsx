import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SplitReveal } from "@/components/nyx/Type";
import { openBooking } from "@/lib/popups";
import { CONTACT } from "@/lib/brand";

const STEPS = [
  { title: "Discovery Call", text: "Free and no obligation" },
  { title: "Tailored Proposal", text: "Scope, team and best rates" },
  { title: "Pilot or Kickoff", text: "Start small or go all in" },
  { title: "Grow Together", text: "Regular reviews and reports" },
];

/** Final call to action (home section 10): a flat dark panel on orange. */
export function FinalCta({ n }: { n?: string }) {
  return (
    <section id="contact" className="surface-orange relative py-[clamp(3rem,7vw,6rem)]" aria-labelledby="cta-title">
      <div className="nyx-wrap">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-3xl)] bg-[#0b0b0f] px-6 py-14 text-[#faf7f2] md:px-14 md:py-20">
          <div className="grid grid-cols-12 items-end gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-8">
              {n && (
                <p className="nyx-label mb-5 tabular-nums text-white/60">({n}) Contact</p>
              )}
              <SplitReveal id="cta-title" className="nyx-display-lg" lines={["Let's build", { text: "something great.", className: "nyx-grad-words" }]} />
              <p className="nyx-lede mt-6 max-w-xl text-white/80" data-reveal="up">
                Book a free discovery call and get a tailored plan and quote.
              </p>
            </div>
            <div className="col-span-12 flex flex-col items-start gap-4 lg:col-span-4 lg:items-end" data-reveal="up">
              <Button variant="primary" size="xl" onClick={openBooking}>
                Book a free discovery call
                <ArrowUpRight />
              </Button>
              <a href={`mailto:${CONTACT.email}`} className="group inline-flex min-h-11 items-center gap-1.5 font-bold">
                <span className="nyx-ulink">{CONTACT.email}</span>
              </a>
            </div>
          </div>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-xl)] bg-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0" data-reveal="stagger">
            {STEPS.map((s, i) => (
              <li key={s.title} className="bg-[#0b0b0f]/80 p-6 lg:row-span-3 lg:grid lg:grid-rows-subgrid">
                <span className="nyx-label tabular-nums text-white/55">
                  Step {i + 1}
                </span>
                <h3 className="mt-3 font-display text-[1.125rem] font-extrabold uppercase">{s.title}</h3>
                <p className="mt-1 text-[0.9375rem] text-white/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
