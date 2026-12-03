import { useCallback, useEffect, useRef, useState } from "react";
import { openBooking } from "@/lib/popups";
import { useLocation } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { Dialog } from "@/components/shared/Dialog";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/brand";
const STORAGE_KEY = "nyx-leaving-soon-shown";
// Random moment, 25–70 seconds after the page opens.
const MIN_DELAY = 25_000;
const MAX_DELAY = 70_000;
function alreadyShown(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}
function markShown() {
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* private mode — session flag below still stops repeats */
  }
}
/**
 * "Leaving so soon?" overlay.
 *
 * Appears at most ONCE per visitor (remembered in localStorage), at a random
 * moment 25–70 seconds after the site opens — or sooner if the pointer leaves
 * through the top of the window (exit intent). Never shown on the contact
 * page, and never while the visitor is already in another dialog.
 */
export function LeavingSoon() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const shownThisSession = useRef(false);
  const onContact = location.startsWith("/contact");
  const show = useCallback(() => {
    if (shownThisSession.current || alreadyShown()) return;
    try { if (sessionStorage.getItem("nyx-engaged") === "1") return; } catch { /* ignore */ }
    if (document.querySelector("[role='dialog']")) return; // another dialog is open
    if (document.body.style.overflow === "hidden") return; // a popup / menu is locking the page
    shownThisSession.current = true;
    markShown();
    setOpen(true);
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
    const timer = window.setTimeout(show, delay);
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
    <Dialog open={open} onClose={close} labelledBy="leaving-title" className="max-w-[40rem]">
      <div className="p-8 md:p-12">
        <div className="nyx-label nyx-muted flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-[var(--orange)]" aria-hidden="true" />
          Before you go
        </div>
        <h2 id="leaving-title" className="mt-6 nyx-display-md">
          Leaving so soon?
        </h2>
        <p className="mt-6 nyx-lede nyx-muted max-w-md">
          Tell us what you're trying to achieve and a senior strategist will reply within one business day, with ideas, not a sales pitch.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button
            variant="primary"
            size="xl"
            data-autofocus
            onClick={() => {
              close();
              openBooking();
            }}
          >
            Book a free strategy call
            <ArrowUpRight />
          </Button>
          <button type="button" onClick={close} className="nyx-ulink font-medium">
            Keep browsing
          </button>
        </div>
        <p className="mt-8 text-[0.9375rem] nyx-muted">
          Or email{" "}
          <a href={`mailto:${CONTACT.email}`} className="nyx-link font-medium text-foreground">
            {CONTACT.email}
          </a>
        </p>
      </div>
    </Dialog>
  );
}
