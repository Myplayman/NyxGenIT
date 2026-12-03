import "./lib/perf";
import { createRoot } from "react-dom/client";
import App from "./App";
import { startReveals } from "./lib/reveal";
import "./index.css";

startReveals();
createRoot(document.getElementById("root")!).render(<App />);

// Hide the boot screen once fonts are ready (at most 1.5s, never shorter than 0.3s).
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
  Promise.race([
    fonts ? fonts.ready : Promise.resolve(),
    new Promise((r) => window.setTimeout(r, 1500)),
  ]).then(() => requestAnimationFrame(hide));
}
