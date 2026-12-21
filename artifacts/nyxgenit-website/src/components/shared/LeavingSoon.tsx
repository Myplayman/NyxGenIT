import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { openBooking } from "@/lib/popups";
import { useLocation } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { Dialog } from "@/components/shared/Dialog";
import { ContactForm } from "@/components/shared/ContactForm";
import { CONTACT } from "@/lib/brand";
const STORAGE_KEY = "nyx-leaving-soon-shown";
// Random moment, 25–70 seconds after the page opens.
const MIN_DELAY = 25_000;
const MAX_DELAY = 70_000;
// Once per visit (sessionStorage), so a returning visitor can see it again on a later visit.
function alreadyShown(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}
function markShown() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* private mode: the ref below still stops repeats */
  }
}
/**
 * "Interested in working together?" overlay (exit intent or timer).
 *
 * Appears at most once per visit, at a random moment 25 to 70 seconds after the
 * site opens, or sooner if a mouse leaves through the top of the window (exit
 * intent). Phones get the timer only. Never on the contact page, never after the
 * visitor opened the booking or SEO-audit popup in this visit, and if another
 * dialog or menu is open when it is due, it waits and tries again.
 */
export function LeavingSoon() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const shownThisSession = useRef(false);
  const onContact = location.startsWith("/contact");
  const show = useCallback((): boolean => {
    if (shownThisSession.current || alreadyShown()) return true;
    try { if (sessionStorage.getItem("nyx-engaged") === "1") return true; } catch { /* ignore */ }
    // Busy with another dialog, the reel viewer or a menu: not now, the caller may retry.
    if (document.querySelector("[role='dialog'], dialog[open]") || document.body.style.overflow === "hidden") return false;
    shownThisSession.current = true;
    markShown();
    setOpen(true);
    track("work_together_popup_shown");
    return true;
  }, []);
  useEffect(() => {
    if (alreadyShown() || onContact) return;
    // Someone who opens the booking or SEO-audit popup is already engaged:
    // never interrupt them, and never show this later.
    const engaged = () => {
      shownThisSession.current = true;
      markShown();
      setOpen(false);
    };
    window.addEventListener("nyx:open-booking", engaged);
    window.addEventListener("nyx:open-seo-audit", engaged);
    const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
    let timer = 0;
    const attempt = () => {
      if (!show()) timer = window.setTimeout(attempt, 10_000);
    };
    timer = window.setTimeout(attempt, delay);
    // Exit intent: pointer leaves through the top edge of the window.
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) show();
    };
    document.addEventListener("mouseout", onLeave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("nyx:open-booking", engaged);
      window.removeEventListener("nyx:open-seo-audit", engaged);
    };
  }, [show, onContact]);
  const close = useCallback(() => setOpen(false), []);

  return (
    <Dialog open={open} onClose={close} labelledBy="leaving-title" className="max-w-[40rem] lg:max-w-6xl">
      {/* PC: pitch left, form right, spacing follows the screen height so nothing needs scrolling. */}
      <div className="grid p-6 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12 lg:px-12 lg:py-[clamp(1.5rem,5dvh,3.5rem)]">
        <div className="lg:col-start-1 lg:row-start-1">
          <div className="nyx-label nyx-muted flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 bg-[var(--orange)]" aria-hidden="true" />
            Let's collaborate
          </div>
          <h2 id="leaving-title" className="mt-6 nyx-display-md pr-10 lg:pr-0 lg:text-[clamp(1.75rem,2.7vw,2.25rem)]">
            Interested in working together?
          </h2>
        </div>
        <div className="mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <ContactForm
            dark
            compact
            title="Tell us what you have in mind"
            subtitle="A senior strategist will reply within one business day, with ideas, not a sales pitch."
          />
        </div>
        <div className="lg:col-start-1 lg:row-start-2 lg:self-end">
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button
              type="button"
              onClick={() => {
                close();
                openBooking();
              }}
              className="nyx-ulink font-medium inline-flex items-center gap-1.5"
            >
              Or book a free strategy call <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={close} className="nyx-ulink font-medium">
              Keep browsing
            </button>
          </div>
          <p className="mt-6 text-[0.9375rem] nyx-muted">
            Or email{" "}
            <a href={`mailto:${CONTACT.email}`} className="nyx-link font-medium text-foreground">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </div>
    </Dialog>
  );
}
