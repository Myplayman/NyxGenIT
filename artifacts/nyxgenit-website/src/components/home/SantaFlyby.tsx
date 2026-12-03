import { useEffect } from "react";
import { motionAllowed } from "@/lib/motion";

/**
 * Seasonal easter egg on the home hero: about 3s after the page loads, Santa's
 * sleigh crosses the viewport once (left to right) at a random height in the
 * empty band above "Idea. Innovate. Grow.", trailing a little snow and a short
 * synthesized sleigh-bell jingle. It runs once per browser session, from
 * 1 December to 6 January only, and never with reduced motion.
 * Everything is a transform/opacity animation on a fixed, click-through layer;
 * the image is only fetched when the flight starts, and every node, timer and
 * the audio context are removed when it ends or the page unmounts.
 */

const KEY = "nyx-santa-flown";
const START_DELAY = 3000;

function inSeason(d = new Date()) {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

/** Short "Jingle Bells" opening (public domain, 1857) over a sleigh-bell shimmer. Silent if the browser blocks audio. */
async function playJingle(): Promise<AudioContext | null> {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  try {
    await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 250))]);
  } catch {
    /* blocked */
  }
  if (ctx.state !== "running") {
    void ctx.close();
    return null;
  }
  const out = ctx.createGain();
  out.gain.value = 0.07;
  out.connect(ctx.destination);
  const t0 = ctx.currentTime + 0.05;

  // Melody: E E E, E E E, E G C D E  (soft bell-like tone: sine + quiet octave, fast decay).
  const E5 = 659.25, G5 = 783.99, C5 = 523.25, D5 = 587.33;
  const notes: [number, number][] = [
    [E5, 0], [E5, 0.16], [E5, 0.32], [E5, 0.64], [E5, 0.8], [E5, 0.96],
    [E5, 1.28], [G5, 1.44], [C5, 1.6], [D5, 1.76], [E5, 1.92],
  ];
  for (const [f, at] of notes) {
    const len = at === 1.92 ? 0.9 : 0.32;
    for (const [mul, vol] of [[1, 1], [2, 0.18]] as const) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f * mul;
      g.gain.setValueAtTime(0, t0 + at);
      g.gain.linearRampToValueAtTime(vol, t0 + at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
      o.connect(g).connect(out);
      o.start(t0 + at);
      o.stop(t0 + at + len + 0.05);
    }
  }
  // Sleigh bells: tiny high pings scattered through the phrase.
  for (let i = 0; i < 26; i++) {
    const at = (i / 26) * 2.6 + Math.random() * 0.05;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = 3400 + Math.random() * 1800;
    g.gain.setValueAtTime(0, t0 + at);
    g.gain.linearRampToValueAtTime(0.05 + Math.random() * 0.05, t0 + at + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + 0.12);
    o.connect(g).connect(out);
    o.start(t0 + at);
    o.stop(t0 + at + 0.15);
  }
  return ctx;
}

export function SantaFlyby() {
  useEffect(() => {
    if (!inSeason() || !motionAllowed()) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* storage blocked: still fine to show once per load */
    }

    let cancelled = false;
    let timer = 0;
    let spawn = 0;
    let layer: HTMLDivElement | null = null;
    let audio: AudioContext | null = null;
    const anims: Animation[] = [];

    const cleanup = () => {
      cancelled = true;
      clearTimeout(timer);
      clearInterval(spawn);
      anims.forEach((a) => a.cancel());
      layer?.remove();
      layer = null;
      if (audio && audio.state !== "closed") void audio.close();
    };

    const fly = async () => {
      if (cancelled || document.hidden) return;
      const vw = window.innerWidth;
      const title = document.getElementById("hero-title");
      if (!title) return;
      const tr = title.getBoundingClientRect();
      if (tr.bottom < 0) return; // visitor already scrolled past the hero

      // Empty horizontal bands above the headline: navbar -> eyebrow label, and label -> headline.
      // Fly in a random band that fits. On short screens where neither fits, use the whole strip above
      // the headline (crossing only the small eyebrow label, never the headline or buttons).
      const NAV = 68; // bottom of the floating navbar pill
      const PAD = 8;
      const ROOM = 16; // bob and climb
      const label = title.closest("section")?.querySelector(".nyx-label")?.getBoundingClientRect();
      const ideal = Math.round(Math.min(340, Math.max(170, vw * 0.22)));
      const fits = (label ? [[NAV, label.top], [label.bottom, tr.top]] : [[NAV, tr.top]])
        .map(([a, b]) => [a + PAD, b - PAD] as const)
        .filter(([a, b]) => b - a >= ideal * 0.4 + ROOM);
      const [a, b] = fits.length ? fits[Math.floor(Math.random() * fits.length)] : ([NAV + PAD, tr.top - PAD] as const);
      if (b - a < 90 * 0.4 + ROOM) return; // no room even for a small sleigh: skip rather than cover the headline
      const w = Math.min(ideal, Math.round((b - a - ROOM) / 0.4));
      const h = Math.round(w * 0.4); // cutout is 1602 x 642
      const y = a + 8 + Math.random() * Math.max(0, b - a - 16 - h);

      const img = new Image();
      img.src = vw < 640 ? "/seasonal/santa-sleigh-520.webp" : "/seasonal/santa-sleigh-960.webp";
      img.alt = "";
      img.width = w;
      img.height = h;
      img.decoding = "async";
      try {
        await img.decode();
      } catch {
        return;
      }
      if (cancelled) return;

      layer = document.createElement("div");
      layer.setAttribute("aria-hidden", "true");
      layer.style.cssText = "position:fixed;inset:0;z-index:45;pointer-events:none;overflow:hidden;contain:strict";
      const ship = document.createElement("div");
      ship.style.cssText = `position:absolute;left:0;top:${y}px;width:${w}px;height:${h}px;will-change:transform`;
      const bob = document.createElement("div");
      bob.style.cssText = "width:100%;height:100%;will-change:transform";
      img.style.cssText = "display:block;width:100%;height:100%";
      bob.appendChild(img);
      ship.appendChild(bob);
      layer.appendChild(ship);
      document.body.appendChild(layer);

      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }

      const dur = Math.round(Math.min(8200, Math.max(5600, 4200 + vw * 2.4)));
      // Slight climb across the screen (kept within the band); a soft ease so it glides in and out rather than sliding at constant speed.
      const flight = ship.animate(
        [
          { transform: `translate3d(${-w - 20}px, 6px, 0)` },
          { transform: `translate3d(${vw * 0.5 - w / 2}px, 0px, 0)`, offset: 0.5 },
          { transform: `translate3d(${vw + 20}px, -6px, 0)` },
        ],
        { duration: dur, easing: "cubic-bezier(0.33, 0.0, 0.67, 1)", fill: "forwards" },
      );
      const sway = bob.animate(
        [
          { transform: "translateY(0) rotate(-1.2deg)" },
          { transform: "translateY(-7px) rotate(0.6deg)" },
          { transform: "translateY(0) rotate(-1.2deg)" },
        ],
        { duration: 1500, iterations: Infinity, easing: "ease-in-out" },
      );
      anims.push(flight, sway);

      void playJingle().then((ctx) => {
        if (cancelled) void ctx?.close();
        else audio = ctx;
      });

      // Snow trail: a few small flakes shed from behind the sleigh while it is on screen.
      let shed = 0;
      spawn = window.setInterval(() => {
        if (!layer || shed > 110) return;
        const r = bob.getBoundingClientRect();
        if (r.right < 0 || r.left > vw) return;
        for (let i = 0; i < 2; i++) {
          shed++;
          const s = 2 + Math.random() * 3.5;
          const f = document.createElement("span");
          const flake = Math.random() < 0.3;
          f.style.cssText = flake
            ? `position:absolute;left:${r.left + r.width * (0.05 + Math.random() * 0.35)}px;top:${r.top + r.height * (0.55 + Math.random() * 0.35)}px;font-size:${s * 2.4}px;line-height:1;color:#fff;opacity:0;will-change:transform,opacity`
            : `position:absolute;left:${r.left + r.width * (0.05 + Math.random() * 0.35)}px;top:${r.top + r.height * (0.55 + Math.random() * 0.35)}px;width:${s}px;height:${s}px;border-radius:50%;background:#fff;opacity:0;will-change:transform,opacity`;
          if (flake) f.textContent = "❄︎"; // text presentation, not the colour emoji
          layer.appendChild(f);
          const drift = (Math.random() - 0.65) * 50;
          const fall = 70 + Math.random() * 110;
          const peak = 0.35 + Math.random() * 0.5;
          const a = f.animate(
            [
              { transform: "translate(0,0) rotate(0deg)", opacity: 0 },
              { transform: `translate(${drift * 0.3}px,${fall * 0.2}px) rotate(40deg)`, opacity: peak, offset: 0.15 },
              { transform: `translate(${drift}px,${fall}px) rotate(${120 + Math.random() * 160}deg)`, opacity: 0 },
            ],
            { duration: 1800 + Math.random() * 1200, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)" },
          );
          a.onfinish = () => f.remove();
        }
      }, 80);

      await flight.finished.catch(() => undefined);
      clearInterval(spawn);
      // Let the last flakes settle, then remove everything.
      timer = window.setTimeout(cleanup, 3200);
    };

    const arm = () => {
      timer = window.setTimeout(() => void fly(), START_DELAY);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });

    return () => {
      window.removeEventListener("load", arm);
      cleanup();
    };
  }, []);

  return null;
}
