import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import type { CatalogItem } from "@/lib/catalog";

/** The four "what's included" points, as a numbered grid. */
export function IncludedGrid({ points }: { points: readonly string[] }) {
  return (
    <ol className="grid sm:grid-cols-2 gap-px bg-[hsl(var(--foreground)/0.12)] border border-[hsl(var(--foreground)/0.12)]">
      {points.map((p, i) => (
        <li key={p} className="bg-background p-6 md:p-8 flex gap-5">
          <span className="nyx-label tabular-nums" style={{ color: "var(--mark)" }}>{String(i + 1).padStart(2, "0")}</span>
          <span className="font-display font-medium text-[1.1875rem] md:text-[1.3125rem] leading-snug tracking-[-0.02em]">{p}</span>
        </li>
      ))}
    </ol>
  );
}

/** A compact grid of links to catalogue pages. */
export function LinkGrid({ items, base }: { items: CatalogItem[]; base: "/services" | "/industries" }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
      {items.map((it) => (
        <li key={it.slug} className="border-t border-[hsl(var(--foreground)/0.14)]">
          <Link href={`${base}/${it.slug}`} className="group flex items-center justify-between gap-4 py-4 font-medium">
            <span className="nyx-link">{it.name}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 opacity-50 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
