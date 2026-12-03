import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, INDUSTRIES } from "@/lib/catalog";

/** Every catalogue service, grouped by category. Used on /services. */
export function ServiceDirectory() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
      {CATEGORIES.map((c) => (
        <section key={c.key} aria-labelledby={`dir-${c.key}`}>
          <h3 id={`dir-${c.key}`} className="flex items-center gap-3 font-display font-semibold text-[1.25rem] tracking-[-0.025em]">
            <span className="h-px w-4 bg-[var(--orange)]" aria-hidden="true" />
            {c.label}
          </h3>
          <ul className="mt-5 space-y-2 text-[15px]">
            {c.items.map((it) => (
              <li key={it.slug}>
                <Link href={`/services/${it.slug}`} className="nyx-link text-foreground/72 hover:text-foreground transition-colors">{it.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="dir-industries">
        <h3 id="dir-industries" className="flex items-center gap-3 font-display font-semibold text-[1.25rem] tracking-[-0.025em]">
          <span className="h-px w-4 bg-[var(--orange)]" aria-hidden="true" />
          Industries
        </h3>
        <ul className="mt-5 space-y-2 text-[15px]">
          {INDUSTRIES.map((it) => (
            <li key={it.slug}>
              <Link href={`/industries/${it.slug}`} className="nyx-link text-foreground/72 hover:text-foreground transition-colors">{it.name}</Link>
            </li>
          ))}
          <li className="pt-2">
            <Link href="/industries" className="inline-flex items-center gap-1 font-medium hover:text-[var(--orange)]">All industries <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
