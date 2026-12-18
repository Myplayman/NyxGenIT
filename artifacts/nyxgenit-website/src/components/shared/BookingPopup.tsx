import { useEffect, useState } from "react";
import { CalendlyEmbed } from "@/components/shared/CalendlyEmbed";
import { ContactForm } from "@/components/shared/ContactForm";
import { Dialog } from "@/components/shared/Dialog";

/** Mounted once in App. Calendly scheduler beside a short message form; below lg they are tabs, form first. Sized to fit the screen without scrolling. */
export function BookingPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<"book" | "write">("write");
  useEffect(() => {
    if (open) setTab("write");
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} label="Book a strategy call" className="max-w-6xl">
      <div className="flex lg:hidden border-b border-white/10 pr-14" role="tablist" aria-label="Booking options">
        {([["write", "Send a message"], ["book", "Book a time"]] as const).map(([k, label]) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`whitespace-nowrap px-2.5 text-sm min-[360px]:px-4 min-[360px]:text-[0.9375rem] sm:px-5 py-[clamp(0.6rem,2dvh,1rem)] font-medium border-b-2 -mb-px ${tab === k ? "border-[var(--orange)] text-foreground" : "border-transparent text-foreground/60"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_400px] [--cal:clamp(20rem,100dvh-12.5rem,40rem)] sm:[--cal:clamp(20rem,100dvh-10rem,40rem)] lg:[--cal:clamp(20rem,100dvh-8rem,40rem)]">
        <div className={tab === "book" ? "block" : "hidden lg:block"}>
          <CalendlyEmbed height="var(--cal)" />
        </div>
        <aside className={`px-4 sm:px-6 py-[clamp(0.75rem,2.5dvh,2rem)] lg:border-l border-white/10 ${tab === "write" ? "block" : "hidden lg:block"}`}>
          <ContactForm dark compact title="Or write to us" subtitle="A senior strategist will reply within one business day." />
        </aside>
      </div>
    </Dialog>
  );
}
