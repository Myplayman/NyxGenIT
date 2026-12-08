import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { SectionIndex, SplitReveal } from "@/components/nyx/Type";

export type RelatedLink = {
  label: string;
  href: string;
  desc: string;
};

interface RelatedLinksProps {
  eyebrow?: string;
  heading: string;
  items: RelatedLink[];
  className?: string;
}

/** "Continue exploring" index of internal links. */
export function RelatedLinks({ eyebrow = "Related", heading, items, className = "" }: RelatedLinksProps) {
  const line = "hsl(var(--foreground) / 0.2)";
  return (
    <div className={`grid grid-cols-12 gap-x-6 gap-y-10 ${className}`}>
      <div className="col-span-12 lg:col-span-4">
        <SectionIndex>{eyebrow}</SectionIndex>
        <SplitReveal as="h2" className="mt-6 md:mt-8 nyx-display-md" lines={[heading]} />
      </div>
      <ul className="col-span-12 lg:col-span-8 border-t" style={{ borderColor: line }} data-reveal="stagger">
        {items.map((item) => (
          <li key={item.href} className="border-b" style={{ borderColor: line }}>
            <Link href={item.href} className="group grid grid-cols-12 gap-x-6 gap-y-1 py-5 items-baseline">
              <span className="col-span-11 md:col-span-5 font-display font-semibold text-[1.1875rem] tracking-[-0.025em] transition-transform duration-700 ease-[var(--ease-nyx)] group-hover:translate-x-1.5">
                {item.label}
              </span>
              <ArrowUpRight className="col-span-1 md:order-last justify-self-end h-4 w-4 transition-transform duration-500 group-hover:rotate-45 group-hover:text-[var(--orange)]" aria-hidden="true" />
              <span className="col-span-12 md:col-span-6 nyx-body nyx-muted">{item.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
