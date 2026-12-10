import type { CaseStudyCard } from "@/lib/caseStudies";

/**
 * The printed report as an object: the same cover as page 1 of the PDF (ivory stock, Syne title,
 * printed band, line motif), with two sheets stacked behind it. Size comes from the parent's width.
 */
export function ReportCover({ cs, stack = true, className = "" }: { cs: CaseStudyCard; stack?: boolean; className?: string }) {
  return (
    <div className={`cs-cover relative aspect-[8.5/11] ${className}`} aria-hidden="true">
      {stack && (
        <>
          <span className="cs-sheet absolute inset-0 translate-x-[5%] translate-y-[3%] rotate-[3deg] bg-[#ddd6c8]" />
          <span className="cs-sheet absolute inset-0 translate-x-[2.5%] translate-y-[1.5%] rotate-[1.5deg] bg-[#e8e2d5]" />
        </>
      )}
      <div className="cs-face absolute inset-0 overflow-hidden bg-[#f3eee4] text-[#0b0b0f] [container-type:inline-size]">
        <div className="absolute inset-x-[8%] top-[5.5%] flex items-center justify-between text-[3.2cqw] font-semibold tracking-[0.04em]">
          <img src="/logo-full.webp" alt="" className="h-[4.2cqw] w-auto" draggable={false} />
          <span className="flex items-center gap-[1.5cqw]">
            <span className="block h-[1.8cqw] w-[1.8cqw] bg-[var(--orange)]" />
            {cs.period}
          </span>
        </div>
        <p className="absolute inset-x-[8%] top-[15%] font-display text-[7.6cqw] [overflow-wrap:normal] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]">{cs.name}</p>
        <span className="absolute inset-x-0 top-[56%] h-[14%]" style={{ background: cs.cover.band }} />
        {cs.cover.shots ? (
          <div className="absolute inset-x-[8%] top-[40%] grid gap-[2.5cqw]">
            {(["before", "after"] as const).map((k) => (
              <figure key={k} className="relative overflow-hidden rounded-[1.2cqw] bg-white shadow-[0_1cqw_3cqw_rgba(0,0,0,0.18)]">
                <img src={cs.cover.shots![k]} alt="" className="block w-full" draggable={false} loading="lazy" />
                <figcaption className="absolute right-[2cqw] top-[2cqw] rounded-full bg-[#0b0b0f] px-[2cqw] py-[0.6cqw] text-[2.6cqw] font-bold uppercase tracking-[0.06em] text-white">{k}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
        <svg viewBox="0 0 120 120" className="absolute right-[6%] top-[42%] w-[42%] fill-none stroke-[#0b0b0f] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.6]" dangerouslySetInnerHTML={{ __html: cs.cover.motif }} />
        )}
        <p className="absolute inset-x-[8%] bottom-[7%] text-[3.6cqw] font-medium leading-tight">{cs.headline}</p>
      </div>
    </div>
  );
}
