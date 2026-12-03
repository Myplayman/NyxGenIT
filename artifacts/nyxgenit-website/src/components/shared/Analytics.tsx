import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Helmet } from "react-helmet-async";

type PlausibleFn = ((event: string, options?: Record<string, unknown>) => void) & {
  q?: unknown[];
};

declare global {
  interface Window {
    plausible?: PlausibleFn;
  }
}

const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN as
  | string
  | undefined;
const PLAUSIBLE_SRC =
  (import.meta.env.VITE_PLAUSIBLE_SRC as string | undefined) ??
  "https://plausible.io/js/script.manual.js";
const enabled = import.meta.env.PROD && Boolean(PLAUSIBLE_DOMAIN);

// Official Plausible queue snippet: any calls made before script load
// are stored on plausible.q and flushed once script.manual.js initialises.
const QUEUE_SNIPPET =
  "window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }";

export function Analytics() {
  const [location] = useLocation();
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === "undefined") return;
    if (lastTracked.current === location) return;
    lastTracked.current = location;
    // Queue snippet ensures plausible() is always defined; pre-load calls
    // are flushed once the script finishes initialising.
    window.plausible?.("pageview");
  }, [location]);

  if (!enabled) return null;

  return (
    <Helmet>
      <script>{QUEUE_SNIPPET}</script>
      <script defer data-domain={PLAUSIBLE_DOMAIN} src={PLAUSIBLE_SRC} />
    </Helmet>
  );
}
