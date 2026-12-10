import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { ResultsBand, WorkGrid } from "@/components/work/Work";
import { SectionHead } from "./SectionHead";
import { ReportCover } from "@/components/caseStudies/ReportCover";
import { CASE_STUDY_LIST } from "@/lib/caseStudies";

/** 05, Our work: filterable case-study grid plus the results band. */
export function WorkSection() {
  return (
    <section id="work" className="surface-lime relative py-[clamp(3.5rem,7vw,6rem)]" aria-labelledby="work-title">
      <div className="nyx-wrap">
        <SectionHead
          n="04"
          label="Our work"
          id="work-title"
          lines={["Results we're", { text: "proud of.", className: "text-black/60" }]}
          lede="NyxGen's own projects and numbers. Client names stay private; the work and the results are real."
        />
        <div className="mt-8 md:mt-10">
          <WorkGrid />
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {CASE_STUDY_LIST.slice(0, 3).map((c) => (
            <Link key={c.slug} href={`/case-studies/${c.slug}`} className="group block">
              <ReportCover cs={c} className="mx-auto max-w-[240px] transition-transform duration-500 group-hover:-translate-y-2 sm:max-w-none" />
              <p className="mt-5 font-bold">{c.name}</p>
              <p className="mt-1 text-[0.9375rem] text-black/65">{c.headline}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 md:mt-14" data-reveal="up">
          <ResultsBand />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-8">
          <Link href="/work" className="group flex min-h-11 items-center gap-1.5 font-bold">
            <span className="nyx-ulink">All projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/case-studies" className="group flex min-h-11 items-center gap-1.5 font-bold">
            <span className="nyx-ulink">All case study reports</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
