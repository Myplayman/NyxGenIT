import { useEffect } from "react";
import { startClarity, track } from "@/lib/analytics";

/** Which contact route a link opens, or null for every other link. */
function contactMethod(href: string): string | null {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href.startsWith("https://calendly.com/")) return "calendly";
  return null;
}

/** Site-wide events: contact links, popups and Calendly bookings. Forms report their own. Page views come from GA4. */
export function Analytics() {
  useEffect(() => {
    startClarity();
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      const method = link && contactMethod(link.href);
      if (method) track("contact_click", { method });
    };
    const onBooking = () => track("booking_opened");
    const onAudit = () => track("seo_audit_opened");
    // Calendly tells the page that embeds it when a time is picked and when the booking is made.
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      if (e.data?.event === "calendly.date_and_time_selected") track("booking_time_selected");
      if (e.data?.event === "calendly.event_scheduled") track("generate_lead", { lead_source: "calendly" });
    };
    // Capture: still counted when a component stops the click from bubbling.
    document.addEventListener("click", onClick, true);
    window.addEventListener("nyx:open-booking", onBooking);
    window.addEventListener("nyx:open-seo-audit", onAudit);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("nyx:open-booking", onBooking);
      window.removeEventListener("nyx:open-seo-audit", onAudit);
      window.removeEventListener("message", onMessage);
    };
  }, []);
  return null;
}
