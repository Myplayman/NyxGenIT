/**
 * Visitor analytics: Google (GA4 and Ads) and the Meta Pixel, both loaded in index.html, and Microsoft Clarity
 * (recordings and heatmaps, loaded here). Event values must never carry personal details.
 */
type Consent = "granted" | "denied";
type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    /** Defined in index.html, before Tag Manager. */
    gtag?: (...args: unknown[]) => void;
    /** Set in index.html: this visitor's choice, or the default for where they are. */
    nyxConsent?: Consent;
    clarity?: ClarityFn;
    /** Meta Pixel, defined in index.html. It counts page views, including in-site page changes, by itself. */
    fbq?: (...args: unknown[]) => void;
  }
}

/** GA4 properties: ours (loaded in index.html) and the one Tag Manager loads. Events that don't name them never arrive. */
const GA4_IDS = ["G-6SDKB2CSSN", "G-9SZBRXL9R0"];
/** From clarity.microsoft.com: the project's Settings > Overview. Empty = Clarity is off. */
const CLARITY_ID = "zwpacretxe";
const CONSENT_KEY = "nyx-consent";
const LIVE = /(^|\.)nyxgenit\.com$/.test(window.location.hostname);

/** Sends one event to GA4 and Clarity. Names are GA4 style: lower case with underscores. */
export function track(event: string, params: Record<string, string | number> = {}) {
  window.gtag?.("event", event, { ...params, send_to: GA4_IDS });
  window.clarity?.("event", event);
}

/** True until the visitor has picked an answer in the cookie banner. */
export function needsConsentChoice(): boolean {
  try {
    return !localStorage.getItem(CONSENT_KEY);
  } catch {
    return false; // storage blocked: the answer could never be kept, so don't ask on every page
  }
}

/** Loads Clarity once, on the live site only, and only for visitors who allow it. */
export function startClarity() {
  if (!CLARITY_ID || !LIVE || window.clarity || window.nyxConsent !== "granted") return;
  const queue: ClarityFn = (...args) => { (queue.q ??= []).push(args); };
  window.clarity = queue;
  const { perf = "full", safari } = document.documentElement.dataset;
  queue("consentv2", { ad_Storage: "granted", analytics_Storage: "granted" });
  queue("set", "site_version", perf);
  queue("set", "safari", safari === undefined ? "no" : "yes");
  document.head.append(Object.assign(document.createElement("script"), { async: true, src: `https://www.clarity.ms/tag/${CLARITY_ID}` }));
}

export function setConsent(choice: Consent) {
  window.nyxConsent = choice;
  try { localStorage.setItem(CONSENT_KEY, choice); } catch { /* applies to this page only */ }
  window.gtag?.("consent", "update", { ad_storage: choice, ad_user_data: choice, ad_personalization: choice, analytics_storage: choice });
  window.clarity?.("consentv2", { ad_Storage: choice, analytics_Storage: choice });
  window.fbq?.("consent", choice === "granted" ? "grant" : "revoke");
  if (choice === "granted") return startClarity();
  // Declined: also remove what Google, Clarity and Meta already stored.
  for (const name of document.cookie.split("; ").map((c) => c.split("=")[0])) {
    if (!/^(_ga|_gid|_gat|_gcl|_cl|_fbp|_fbc)/.test(name)) continue;
    for (const domain of ["", "; domain=.nyxgenit.com"]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}
