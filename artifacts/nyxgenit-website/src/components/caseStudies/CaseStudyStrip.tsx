import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { ReportCover } from "./ReportCover";
import { CASE_STUDY_LIST, caseStudiesFor } from "@/lib/caseStudies";

/** Three report covers and a link to the archive. With `path`, only studies tied to that page; renders nothing if none. */
export function CaseStudyStrip({ path, title = "The work behind the results." }: { path?: string; title?: string }) {
  const list = path ? caseStudiesFor(path) : CASE_STUDY_LIST.slice(0, 3);
  if (!list.length) return null;
  return (
    <section className="bg-[#0b0b0f] py-24 text-white md:py-32" aria-labelledby="cs-strip">
      <div className="nyx-wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="cs-strip" className="nyx-display-lg max-w-[14ch]">{title}</h2>
          <Link href="/case-studies" className="nyx-link inline-flex items-center gap-2 font-semibold">
            View all case studies <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-14 grid gap-10 sm:grid-cols-3">
          {list.map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`} className="group block">
              <ReportCover cs={c} className="transition-transform duration-500 group-hover:-translate-y-2" />
              <p className="mt-6 font-semibold group-hover:text-[var(--orange)]">{c.name}</p>
              <p className="mt-1 text-[0.9375rem] text-white/65">{c.headline}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
