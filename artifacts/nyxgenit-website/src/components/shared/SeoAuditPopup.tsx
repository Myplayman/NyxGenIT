import { useRef } from "react";
import { AuditForm, AuditProgress, Report, useSeoAudit } from "@/components/shared/SeoAuditTool";
import { Dialog } from "@/components/shared/Dialog";
import { ContactForm } from "@/components/shared/ContactForm";

/** Mounted once in App. */
export function SeoAuditPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const audit = useSeoAudit(() => setTimeout(() => wrap.current?.parentElement?.scrollTo({ top: 0, behavior: "smooth" }), 100));

  return (
    <Dialog open={open} onClose={onClose} labelledBy="seo-popup-title" className="max-w-5xl">
      <div ref={wrap} className="p-6 sm:p-10">
        {!audit.result && (
          <div className="pr-10">
            <div className="nyx-label nyx-muted flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 bg-[var(--orange)]" aria-hidden="true" />
              Free tool · No signup · About 20 seconds
            </div>
            <h2 id="seo-popup-title" className="mt-5 nyx-display-md max-w-[18ch]">
              Is your website <span className="nyx-serif nyx-muted">costing you leads?</span>
            </h2>
            <p className="mt-4 nyx-lede nyx-muted max-w-2xl">A graded SEO report, 38 checks, with the fixes ranked by impact.</p>
            <div className="mt-8">
              <AuditForm audit={audit} autoFocus />
            </div>
            {audit.busy && (
              <div className="mt-8">
                <AuditProgress step={audit.step} />
              </div>
            )}
          </div>
        )}
        {audit.result && <Report r={audit.result} onReset={audit.reset} />}
        <div className="mt-12 border-t border-white/12 pt-10">
          <ContactForm dark title="Want us to fix it?" subtitle="Send your details and we'll walk you through the results." />
        </div>
      </div>
    </Dialog>
  );
}
