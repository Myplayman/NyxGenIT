import "./lib/perf";
import { createRoot } from "react-dom/client";
import App from "./App";
import { startReveals } from "./lib/reveal";
import "./index.css";

// Before render: React may announce the page as soon as it is drawn.
const drawn = new Promise((r) => window.addEventListener("nyx:drawn", r, { once: true }));
startReveals();
createRoot(document.getElementById("root")!).render(<App />);
// Hidden speed meter for testing on real devices (src/lib/fpsMeter.ts); a separate file, so nobody else downloads it.
if (/[?&]fps\b/.test(location.search)) void import("./lib/fpsMeter").then((m) => m.start());

// Safari redraws the screen for every frame of an endless animation, which makes scrolling stutter: they pause until the scroll ends (index.css).
if (document.documentElement.dataset.safari !== undefined) {
  let rest = 0;
  window.addEventListener(
    "scroll",
    () => {
      document.documentElement.dataset.scrolling = "";
      window.clearTimeout(rest);
      rest = window.setTimeout(() => delete document.documentElement.dataset.scrolling, 200);
    },
    { passive: true },
  );
}

/** Safari loads and decodes lazy pictures mid-scroll, which stutters: fetch them all behind the boot screen instead (about 2 MB on the home page). */
const pictures = async () => {
  await drawn;
  await Promise.allSettled(
    [...document.images].map((img) => {
      img.loading = "eager";
      return img.decode();
    }),
  );
};

// Hide the boot screen once fonts are ready (at most 1.5s, never shorter than 0.3s); in Safari once the pictures are too (at most 5s).
const boot = document.getElementById("nyx-boot");
if (boot) {
  const started = performance.now();
  const hide = () => {
    const wait = Math.max(0, 300 - (performance.now() - started));
    window.setTimeout(() => {
      boot.classList.add("done");
      window.setTimeout(() => boot.remove(), 400);
    }, wait);
  };
  const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts;
  const safari = document.documentElement.dataset.safari !== undefined;
  const ready = fonts ? fonts.ready : Promise.resolve();
  Promise.race([
    // Pictures start alongside the fonts, not after them: Safari is sometimes slow to call fonts ready.
    safari ? Promise.all([ready, pictures()]) : ready,
    new Promise((r) => window.setTimeout(r, safari ? 5000 : 1500)),
  ]).then(() => requestAnimationFrame(hide));
}
