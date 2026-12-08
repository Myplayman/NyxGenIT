import { SplitReveal, SectionIndex } from "@/components/nyx/Type";

/** Black editorial header shared by the four legal pages. */
export function LegalHero({ title, updated, note }: { title: string; updated: string; note?: string }) {
  return (
    <section className="relative bg-black text-foreground pt-28 md:pt-40 pb-10 md:pb-14">
      <div className="nyx-wrap">
        <SectionIndex>Legal</SectionIndex>
        <SplitReveal as="h1" className="mt-6 md:mt-8 nyx-display-lg max-w-[18ch]" lines={[title]} />
        <p className="mt-8 nyx-label nyx-muted">
          Last updated: {updated}
          {note ? ` · ${note}` : ""}
        </p>
        <span className="mt-10 block h-px w-full bg-[var(--orange)]" aria-hidden="true" />
      </div>
    </section>
  );
}
