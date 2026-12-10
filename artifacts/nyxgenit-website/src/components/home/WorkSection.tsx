import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { ResultsBand } from "@/components/work/Work";
import { ReportCover } from "@/components/caseStudies/ReportCover";
import { CASE_STUDY_LIST, DISCIPLINES, type Discipline } from "@/lib/caseStudies";
import { SectionHead } from "./SectionHead";

const TABS = DISCIPLINES.filter((d) => CASE_STUDY_LIST.some((c) => c.disciplines.includes(d.key)));

/** Our work: every project as a printed report, one tab per service, on black. */
export function WorkSection() {
  const [tab, setTab] = useState<Discipline>(TABS[0]!.key);
  const list = CASE_STUDY_LIST.filter((c) => c.disciplines.includes(tab));
  return (
    <section id="work" className="relative bg-[#0b0b0f] py-[clamp(3.5rem,7vw,6rem)] text-white" aria-labelledby="work-title">
      <div className="nyx-wrap">
        <SectionHead
          n="04"
          label="Our work"
          id="work-title"
          lines={["Results we're", { text: "proud of.", className: "text-white/55" }]}
          lede="Every project written up as a report. Pick a service, open a report, download the PDF."
        />
        <div role="tablist" aria-label="Service" className="mt-10 flex flex-wrap gap-2">
          {TABS.map((d) => (
            <button key={d.key} role="tab" type="button" aria-selected={tab === d.key} onClick={() => setTab(d.key)} className={`nyx-pill border-transparent! px-5! py-2.5! h-auto! min-h-11 whitespace-nowrap rounded-full font-semibold ${tab === d.key ? "bg-white! text-[#0b0b0f]!" : "bg-[var(--orange)]! text-[#0b0b0f]! hover:brightness-110"}`}>
              {d.long}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {list.map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`} className="group block">
              <ReportCover cs={c} className="transition-transform duration-500 group-hover:-translate-y-2" />
              <p className="mt-5 font-bold leading-snug group-hover:text-[var(--orange)]">{c.name}</p>
              <p className="mt-1 text-[0.875rem] leading-snug text-white/60">{c.headline}</p>
            </Link>
          ))}
        </div>
        <div className="mt-14 md:mt-20" data-reveal="up">
          <ResultsBand />
        </div>
        <Link href="/case-studies" className="group mx-auto mt-8 flex w-fit min-h-11 items-center gap-1.5 font-bold">
          <span className="nyx-ulink">All case studies</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
