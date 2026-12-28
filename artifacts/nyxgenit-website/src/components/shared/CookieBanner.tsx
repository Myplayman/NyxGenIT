import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { needsConsentChoice, setConsent } from "@/lib/analytics";

const OPEN = "nyx:open-cookies";
/** Reopen the banner so a visitor can change their answer. */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN));

/** Cookie choice, bottom-left (above the WhatsApp button on phones). Below dialogs, and never blocks the page. */
export function CookieBanner() {
  const [open, setOpen] = useState(needsConsentChoice);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);
  if (!open) return null;
  const choose = (choice: "granted" | "denied") => {
    setConsent(choice);
    setOpen(false);
  };
  return (
    <section aria-label="Cookie choice" className="fixed inset-x-3 bottom-20 z-[45] rounded-2xl border border-white/20 bg-[var(--charcoal)] p-4 text-white shadow-[0_12px_40px_rgb(0_0_0/0.5)] sm:p-5 md:inset-x-auto md:bottom-6 md:left-6 md:w-[24rem]">
      <p className="text-[0.875rem] leading-relaxed text-white/85">
        We use cookies to see how visitors use this site and to measure our ads.{" "}
        <Link href="/cookie-policy" className="underline underline-offset-2 hover:text-[var(--orange)]">Cookie policy</Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Button size="sm" variant="secondary" className="min-h-11" onClick={() => choose("denied")}>Decline</Button>
        <Button size="sm" variant="secondary" className="min-h-11" onClick={() => choose("granted")}>Accept</Button>
      </div>
    </section>
  );
}
