/**
 * Scrolling helpers. The page scrolls natively; scroll-driven scenes live in lib/pin.ts.
 */
import { isLite, wantsLessMotion } from "./perf";

/** Decorative motion allowed at all (full tier, no reduced-motion preference). */
export const motionAllowed = (): boolean => typeof window !== "undefined" && !isLite() && !wantsLessMotion();

/** Desktop scroll scenes: large screen with a mouse or trackpad. */
export const desktopMotion = (): boolean =>
  motionAllowed() && window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;

/** Native smooth scrolling for buttons and links: cheap, so every tier gets it unless the visitor asked for less motion. */
export const scrollBehavior = (): ScrollBehavior => (wantsLessMotion() ? "auto" : "smooth");

/** Smooth-scroll to an element id. Returns false when the element is not on this page. */
export function scrollToId(id: string, immediate = false): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: immediate ? "auto" : scrollBehavior(), block: "start" });
  return true;
}

/** Smooth-scroll to a page offset. */
export function scrollToY(y: number): void {
  window.scrollTo({ top: y, behavior: scrollBehavior() });
}

/** Jump to the top of the page (route changes). */
export function scrollToTop(): void {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}
