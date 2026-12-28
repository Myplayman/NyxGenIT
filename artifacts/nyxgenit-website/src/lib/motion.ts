/**
 * Scroll motion kit: GSAP + ScrollTrigger + Lenis, loaded lazily.
 *
 * Nothing here ships in the main bundle. The kit is only downloaded on
 * full-tier desktop devices with a fine pointer and no reduced-motion
 * preference; phones, lite devices and reduced-motion users get native
 * scrolling and static (fully visible) content.
 */
import { useEffect, type RefObject } from "react";
import { isLite, wantsLessMotion } from "./perf";

type GsapModule = typeof import("gsap");
type ScrollTriggerModule = typeof import("gsap/ScrollTrigger");
type LenisInstance = InstanceType<(typeof import("lenis"))["default"]>;

export interface MotionKit {
  gsap: GsapModule["gsap"];
  ScrollTrigger: ScrollTriggerModule["ScrollTrigger"];
  lenis: LenisInstance | null;
}

const DESKTOP_MOTION_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const mq = (q: string) => typeof window !== "undefined" && window.matchMedia(q).matches;

/** Motion allowed at all (full tier, no reduced-motion preference). */
export const motionAllowed = (): boolean =>
  typeof window !== "undefined" && !isLite() && !mq(REDUCED_MOTION_QUERY);

/** Native smooth scrolling for buttons and links: cheap, so every tier gets it unless the visitor asked for less motion. */
export const scrollBehavior = (): ScrollBehavior => (wantsLessMotion() ? "auto" : "smooth");

/** Desktop scroll scenes: large screen with a mouse or trackpad. Matches the CSS gate in index.css. */
export const desktopMotion = (): boolean => motionAllowed() && mq(DESKTOP_MOTION_QUERY);

/**
 * Macs (macOS trackpads / Magic Mouse / Safari) already have OS-level momentum
 * scrolling; layering Lenis wheel smoothing on top feels floaty and can stutter
 * in Safari, so Lenis stays off on Mac platforms until verified on real Mac hardware.
 */
const isMacPlatform = (): boolean => {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return /Mac/i.test(nav.userAgentData?.platform ?? navigator.platform ?? navigator.userAgent);
};

const shouldUseLenis = (): boolean => desktopMotion() && !isMacPlatform();

let kit: Promise<MotionKit> | null = null;
let loadedGsap: GsapModule["gsap"] | null = null;
let loadedScrollTrigger: ScrollTriggerModule["ScrollTrigger"] | null = null;
let lenisCtor: (typeof import("lenis"))["default"] | null = null;
let lenisRef: LenisInstance | null = null;
let lenisTickerCb: ((time: number) => void) | null = null;
let lenisScrollUnsub: (() => void) | null = null;
let bodyOverflowObserver: MutationObserver | null = null;
let mediaCleanup: (() => void) | null = null;
let fontsRefreshBound = false;

function teardownLenis(): void {
  lenisScrollUnsub?.();
  lenisScrollUnsub = null;
  if (lenisTickerCb && loadedGsap) {
    loadedGsap.ticker.remove(lenisTickerCb);
    // Restore GSAP defaults when Lenis is no longer driving the ticker.
    loadedGsap.ticker.lagSmoothing(500, 33);
  }
  lenisTickerCb = null;
  bodyOverflowObserver?.disconnect();
  bodyOverflowObserver = null;
  lenisRef?.destroy();
  lenisRef = null;
}

function attachLenis(
  gsap: GsapModule["gsap"],
  ScrollTrigger: ScrollTriggerModule["ScrollTrigger"],
  Lenis: (typeof import("lenis"))["default"],
): LenisInstance {
  if (lenisRef) return lenisRef;

  const lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    // Keep native touch scrolling completely untouched on touch/hybrid devices.
    syncTouch: false,
    // `html` already defines `scroll-padding-top: 6rem`; avoid double-offsetting anchors.
    anchors: true,
    stopInertiaOnNavigate: true,
  });

  lenisScrollUnsub = lenis.on("scroll", ScrollTrigger.update);
  lenisTickerCb = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(lenisTickerCb);
  gsap.ticker.lagSmoothing(0);

  const syncBodyLock = () => {
    if (document.body.style.overflow === "hidden") lenis.stop();
    else lenis.start();
  };
  syncBodyLock();

  bodyOverflowObserver = new MutationObserver(syncBodyLock);
  bodyOverflowObserver.observe(document.body, { attributes: true, attributeFilter: ["style"] });

  lenisRef = lenis;
  return lenis;
}

function bindEnvironmentWatchers(gsap: GsapModule["gsap"], ScrollTrigger: ScrollTriggerModule["ScrollTrigger"]): void {
  if (mediaCleanup || typeof window === "undefined") return;
  const desktopMq = window.matchMedia(DESKTOP_MOTION_QUERY);
  const reducedMq = window.matchMedia(REDUCED_MOTION_QUERY);

  const syncEnv = () => {
    if (shouldUseLenis()) {
      if (!lenisRef) {
        if (lenisCtor) {
          const lenis = attachLenis(gsap, ScrollTrigger, lenisCtor);
          lenis.resize();
          ScrollTrigger.refresh();
          return;
        }
        void import("lenis")
          .then(({ default: Lenis }) => {
            lenisCtor = Lenis;
            if (shouldUseLenis()) {
              const lenis = attachLenis(gsap, ScrollTrigger, Lenis);
              lenis.resize();
              ScrollTrigger.refresh();
            }
          })
          .catch(() => {});
      }
    } else if (lenisRef) {
      teardownLenis();
      ScrollTrigger.refresh();
    }
  };

  desktopMq.addEventListener("change", syncEnv);
  reducedMq.addEventListener("change", syncEnv);
  mediaCleanup = () => {
    desktopMq.removeEventListener("change", syncEnv);
    reducedMq.removeEventListener("change", syncEnv);
  };
}

export function loadMotion(): Promise<MotionKit> {
  if (!kit) {
    const loadLenis = shouldUseLenis() ? import("lenis") : Promise.resolve(null);
    kit = Promise.all([import("gsap"), import("gsap/ScrollTrigger"), loadLenis])
      .then(([{ gsap }, { ScrollTrigger }, lenisMod]) => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.defaults({ ease: "power3.out", duration: 0.8 });
        ScrollTrigger.config({ ignoreMobileResize: true });

        loadedGsap = gsap;
        loadedScrollTrigger = ScrollTrigger;

        let lenis: LenisInstance | null = null;
        if (lenisMod) {
          lenisCtor = lenisMod.default;
          if (shouldUseLenis()) {
            lenis = attachLenis(gsap, ScrollTrigger, lenisCtor);
          }
        }

        bindEnvironmentWatchers(gsap, ScrollTrigger);

        if (!fontsRefreshBound && typeof document !== "undefined") {
          fontsRefreshBound = true;
          void document.fonts?.ready.then(() => {
            if (loadedScrollTrigger) loadedScrollTrigger.refresh();
          });
        }

        return { gsap, ScrollTrigger, lenis };
      })
      .catch((err) => {
        kit = null;
        throw err;
      });
  }
  return kit.then((resolved) => ({ ...resolved, lenis: lenisRef }));
}

/** Tear down Lenis, ticker hooks, and environment listeners (safe to call multiple times). */
export function destroyMotion(): void {
  teardownLenis();
  mediaCleanup?.();
  mediaCleanup = null;
  loadedScrollTrigger = null;
  loadedGsap = null;
  fontsRefreshBound = false;
  kit = null;
}

/** Start smooth scrolling once the browser is idle (desktop only). Returns a cleanup callback. */
export function startSmoothScroll(): () => void {
  if (typeof window === "undefined" || isLite() || isMacPlatform()) return () => {};
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  let cancelled = false;
  let idleId: number | null = null;
  let timerId: number | null = null;
  let unwatch: (() => void) | null = null;

  const scheduleBoot = () => {
    if (cancelled || kit) return;
    const boot = () => {
      if (!cancelled && shouldUseLenis()) void loadMotion().catch(() => {});
    };
    if (win.requestIdleCallback) idleId = win.requestIdleCallback(boot);
    else timerId = window.setTimeout(boot, 1200);
  };

  if (shouldUseLenis()) {
    scheduleBoot();
  } else if (mq("(hover: hover) and (pointer: fine)")) {
    // Desktop window started narrow or with reduced motion: boot once desktop conditions match.
    const desktopMq = window.matchMedia(DESKTOP_MOTION_QUERY);
    const reducedMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => {
      if (shouldUseLenis()) {
        unwatch?.();
        unwatch = null;
        scheduleBoot();
      }
    };
    desktopMq.addEventListener("change", onChange);
    reducedMq.addEventListener("change", onChange);
    unwatch = () => {
      desktopMq.removeEventListener("change", onChange);
      reducedMq.removeEventListener("change", onChange);
    };
  }

  return () => {
    cancelled = true;
    unwatch?.();
    if (idleId !== null && win.cancelIdleCallback) win.cancelIdleCallback(idleId);
    if (timerId !== null) window.clearTimeout(timerId);
  };
}

/** Smooth-scroll to an element (through Lenis when active). */
export function scrollToEl(el: Element | null, immediate = false): boolean {
  if (!el) return false;
  const instant = immediate || wantsLessMotion();
  if (lenisRef) {
    // `html` scroll-padding-top + element scroll-margin-top are already read by Lenis; avoid subtracting an extra offset.
    lenisRef.scrollTo(el, { offset: 0, immediate: instant });
  } else {
    el.scrollIntoView({ behavior: instant ? "auto" : scrollBehavior(), block: "start" });
  }
  return true;
}

/** Smooth-scroll to an element id. Returns false when the element is not on this page. */
export function scrollToId(id: string, immediate = false): boolean {
  return scrollToEl(document.getElementById(id), immediate);
}

/** Smooth-scroll to a page offset (through Lenis when it runs). */
export function scrollToY(y: number, immediate = false): void {
  const instant = immediate || wantsLessMotion();
  if (lenisRef) lenisRef.scrollTo(y, { immediate: instant });
  else window.scrollTo({ top: y, behavior: instant ? "auto" : scrollBehavior() });
}

/** Jump to the top of the page (route changes). */
export function scrollToTop(): void {
  if (lenisRef) {
    lenisRef.scrollTo(0, { immediate: true, force: true });
    // Lenis early-returns if targetScroll was already 0 during native/in-flight scroll; reset ensures parity.
    if (window.scrollY !== 0) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      lenisRef.reset();
    }
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
}

/** Re-measure ScrollTrigger after content that changes height (filters, accordions). */
export function refreshScroll(): void {
  if (kit) {
    void kit.then(({ ScrollTrigger }) => {
      lenisRef?.resize();
      ScrollTrigger.refresh();
    }).catch(() => {});
  }
}

/**
 * Lazily build a GSAP scene for one section. The kit is fetched and the scene
 * created only when the section comes within 1.5 viewports, and everything is
 * reverted on unmount or when the viewport/reduced-motion gate no longer matches.
 * Desktop-only; elsewhere the section keeps its static, fully visible layout.
 */
export function useScene<T extends HTMLElement>(
  ref: RefObject<T | null>,
  setup: (kit: MotionKit, el: T) => void,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || isLite() || !("IntersectionObserver" in window)) return;
    if (!mq("(hover: hover) and (pointer: fine)")) return;

    let dead = false;
    let mm: ReturnType<MotionKit["gsap"]["matchMedia"]> | undefined;
    let io: IntersectionObserver | undefined;
    let unwatch: (() => void) | undefined;

    const observeSection = () => {
      if (dead || io) return;
      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io?.disconnect();
          void loadMotion()
            .then((k) => {
              if (dead) return;
              mm = k.gsap.matchMedia(el);
              mm.add(
                `${DESKTOP_MOTION_QUERY} and (prefers-reduced-motion: no-preference)`,
                () => {
                  setup({ ...k, lenis: lenisRef }, el);
                  // Sync Lenis dimensions and ScrollTrigger after layout settles (e.g. resizing <1024px -> >=1024px).
                  const rafId = requestAnimationFrame(() => {
                    lenisRef?.resize();
                    k.ScrollTrigger.refresh();
                  });
                  return () => cancelAnimationFrame(rafId);
                },
              );
              k.ScrollTrigger.refresh();
            })
            .catch(() => {});
        },
        { rootMargin: "150% 0px" },
      );
      io.observe(el);
    };

    if (desktopMotion()) {
      observeSection();
    } else {
      const desktopMq = window.matchMedia(DESKTOP_MOTION_QUERY);
      const reducedMq = window.matchMedia(REDUCED_MOTION_QUERY);
      const onChange = () => {
        if (desktopMotion()) {
          unwatch?.();
          unwatch = undefined;
          observeSection();
        }
      };
      desktopMq.addEventListener("change", onChange);
      reducedMq.addEventListener("change", onChange);
      unwatch = () => {
        desktopMq.removeEventListener("change", onChange);
        reducedMq.removeEventListener("change", onChange);
      };
    }

    return () => {
      dead = true;
      unwatch?.();
      io?.disconnect();
      mm?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
