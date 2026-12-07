/**
 * Device performance tier.
 *
 * index.html sets <html data-perf="lite|full"> before first paint. "lite" is
 * picked for low-end devices (laptops and desktops with ≤4 GB RAM or ≤4 CPU
 * threads; phones and tablets with ≤2 GB or old Android), for Save-Data users
 * and for anyone who prefers reduced motion.
 * Override for testing: add ?perf=lite, ?perf=full or ?perf=auto to any URL.
 *
 * In lite mode we make the browser report "prefers-reduced-motion" to our
 * animation libraries, so GSAP / Framer Motion skip every heavy effect and
 * content simply appears.
 */
export const isLite = (): boolean =>
  typeof document !== "undefined" && document.documentElement.dataset.perf === "lite";

if (isLite() && typeof window !== "undefined" && window.matchMedia) {
  const orig = window.matchMedia.bind(window);
  window.matchMedia = (q: string) =>
    /prefers-reduced-motion/.test(q)
      ? ({
          matches: true,
          media: q,
          onchange: null,
          addEventListener() {},
          removeEventListener() {},
          addListener() {},
          removeListener() {},
          dispatchEvent: () => false,
        } as unknown as MediaQueryList)
      : orig(q);
}

/** True when a fine pointer (mouse / trackpad) is the primary input. */
export const hasFinePointer = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
