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

const mq = (q: string) => typeof window !== "undefined" && window.matchMedia(q).matches;

/** Motion allowed at all (full tier, no reduced-motion preference). */
export const motionAllowed = (): boolean =>
  typeof window !== "undefined" && !isLite() && !mq("(prefers-reduced-motion: reduce)");

/** Native smooth scrolling for buttons and links: cheap, so every tier gets it unless the visitor asked for less motion. */
export const scrollBehavior = (): ScrollBehavior => (wantsLessMotion() ? "auto" : "smooth");

/** Desktop scroll scenes: large screen with a mouse or trackpad. Matches the CSS gate in index.css. */
export const desktopMotion = (): boolean =>
  motionAllowed() && mq("(min-width: 1024px) and (hover: hover) and (pointer: fine)");

let kit: Promise<MotionKit> | null = null;
let lenisRef: LenisInstance | null = null;

export function loadMotion(): Promise<MotionKit> {
  if (!kit) {
    kit = Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]).then(
      ([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
        gsap.registerPlugin(ScrollTrigger);
        gsap.defaults({ ease: "power3.out", duration: 0.8 });
        let lenis: LenisInstance | null = null;
        // Not on Macs: the trackpad already has native momentum, and Lenis on top of it (Safari most of all) feels floaty and stutters.
        const mac = /Mac/i.test((navigator as Navigator & { userAgentData?: { platform: string } }).userAgentData?.platform ?? navigator.platform);
        if (desktopMotion() && !mac) {
          lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: { offset: -88 } });
          lenis.on("scroll", ScrollTrigger.update);
          gsap.ticker.add((t) => lenis!.raf(t * 1000));
          gsap.ticker.lagSmoothing(0);
          // Stop smooth scrolling while a dialog or menu locks the page.
          new MutationObserver(() => {
            if (document.body.style.overflow === "hidden") lenis!.stop();
            else lenis!.start();
          }).observe(document.body, { attributes: true, attributeFilter: ["style"] });
          lenisRef = lenis;
        }
        return { gsap, ScrollTrigger, lenis };
      },
    );
  }
  return kit;
}

/** Start smooth scrolling once the browser is idle (desktop only). */
export function startSmoothScroll(): void {
  if (!desktopMotion()) return;
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
  if (idle) idle(() => void loadMotion());
  else window.setTimeout(() => void loadMotion(), 1200);
}

/** Smooth-scroll to an element id. Returns false when the element is not on this page. */
export function scrollToId(id: string, immediate = false): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  if (lenisRef) lenisRef.scrollTo(el, { offset: -88, immediate });
  else el.scrollIntoView({ behavior: immediate ? "auto" : scrollBehavior(), block: "start" });
  return true;
}

/** Smooth-scroll to a page offset (through Lenis when it runs). */
export function scrollToY(y: number): void {
  if (lenisRef) lenisRef.scrollTo(y);
  else window.scrollTo({ top: y, behavior: scrollBehavior() });
}

/** Jump to the top of the page (route changes). */
export function scrollToTop(): void {
  if (lenisRef) lenisRef.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

/** Re-measure ScrollTrigger after content that changes height (filters, accordions). */
export function refreshScroll(): void {
  if (kit) void kit.then(({ ScrollTrigger }) => ScrollTrigger.refresh());
}

/**
 * Lazily build a GSAP scene for one section. The kit is fetched and the scene
 * created only when the section comes within 1.5 viewports, and everything is
 * reverted on unmount. Desktop-only; elsewhere the section keeps its static,
 * fully visible layout.
 */
export function useScene<T extends HTMLElement>(
  ref: RefObject<T | null>,
  setup: (kit: MotionKit, el: T) => void,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || !desktopMotion() || !("IntersectionObserver" in window)) return;
    let dead = false;
    let ctx: ReturnType<MotionKit["gsap"]["context"]> | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void loadMotion().then((k) => {
          if (dead) return;
          ctx = k.gsap.context(() => setup(k, el), el);
          k.ScrollTrigger.refresh();
        });
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    return () => {
      dead = true;
      io.disconnect();
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
