import "./lib/perf";
import { createRoot } from "react-dom/client";
import App from "./App";
import { startReveals } from "./lib/reveal";
import "./index.css";

startReveals();
createRoot(document.getElementById("root")!).render(<App />);

// Keep the boot screen up until the page's assets (images, fonts, styles) have loaded, so nothing shows
// half-loaded. Never shorter than 0.3s; capped at 10s so one stuck file can't keep the site hidden.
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
  const loaded = new Promise((r) => (document.readyState === "complete" ? r(null) : window.addEventListener("load", r, { once: true })));
  Promise.race([
    Promise.all([loaded, fonts ? fonts.ready : null]),
    new Promise((r) => window.setTimeout(r, 10000)),
  ]).then(() => requestAnimationFrame(hide));
}
