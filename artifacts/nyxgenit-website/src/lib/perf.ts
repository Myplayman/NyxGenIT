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

const realMatchMedia = typeof window !== "undefined" && window.matchMedia ? window.matchMedia.bind(window) : null;

/** The visitor's own reduced-motion setting, unaffected by the lite-mode override below. */
export const wantsLessMotion = (): boolean => !!realMatchMedia?.("(prefers-reduced-motion: reduce)").matches;

if (isLite() && realMatchMedia) {
  const orig = realMatchMedia;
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
