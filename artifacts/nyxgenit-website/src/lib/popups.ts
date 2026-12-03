const engage = () => {
  try { sessionStorage.setItem("nyx-engaged", "1"); } catch { /* ignore */ }
};

/** Open the booking (Calendly + message) popup from anywhere. */
export const openBooking = () => {
  engage();
  window.dispatchEvent(new Event("nyx:open-booking"));
};
/** Open the free SEO audit popup from anywhere. */
export const openSeoAudit = () => {
  engage();
  window.dispatchEvent(new Event("nyx:open-seo-audit"));
};
