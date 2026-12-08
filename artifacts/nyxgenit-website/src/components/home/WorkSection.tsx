import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { ResultsBand, WorkGrid } from "@/components/work/Work";
import { SectionHead } from "./SectionHead";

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
        <div className="mt-10 md:mt-14" data-reveal="up">
          <ResultsBand />
        </div>
        <Link href="/work" className="group mx-auto mt-8 flex w-fit min-h-11 items-center gap-1.5 font-bold">
          <span className="nyx-ulink">View all case studies</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
