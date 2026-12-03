import { useEffect, useState } from "react";
import { CalendlyEmbed } from "@/components/shared/CalendlyEmbed";
import { ContactForm } from "@/components/shared/ContactForm";
import { Dialog } from "@/components/shared/Dialog";

/** Mounted once in App. Calendly scheduler beside a short message form. */
export function BookingPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<"book" | "write">("book");
  useEffect(() => {
    if (open) setTab("book");
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} label="Book a strategy call" className="max-w-6xl">
      <div className="flex lg:hidden border-b border-white/10 pr-14" role="tablist" aria-label="Booking options">
        {([["book", "Book a time"], ["write", "Send a message"]] as const).map(([k, label]) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`px-5 py-4 text-[0.9375rem] font-medium border-b-2 -mb-px ${tab === k ? "border-[var(--orange)] text-foreground" : "border-transparent text-foreground/60"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className={tab === "book" ? "block" : "hidden lg:block"}>
          <CalendlyEmbed height={640} />
        </div>
        <aside className={`p-6 lg:p-8 lg:border-l border-white/10 ${tab === "write" ? "block" : "hidden lg:block"}`}>
          <div className="nyx-label nyx-muted mb-6 lg:pr-12">Or write to us</div>
          <ContactForm dark title="Send a message" subtitle="A senior strategist will reply within one business day." />
        </aside>
      </div>
    </Dialog>
  );
}
