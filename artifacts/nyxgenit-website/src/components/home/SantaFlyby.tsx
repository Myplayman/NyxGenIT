import { useEffect } from "react";
import { motionAllowed } from "@/lib/motion";

/**
 * Seasonal easter egg on the home hero: as soon as the loading screen fades, Santa's
 * sleigh crosses the viewport once (left to right, about 4s) through the middle
 * of the screen, trailing a little snow and synthesized sleigh bells that pan
 * with him (or start on the first click/key press if the browser blocks sound). It runs once per page load (not again when
 * the visitor navigates back to home inside the site), 1 December to 6 January.
 * With reduced motion (or on low-power devices) Santa does not fly: he fades in
 * and out in place, with no snow.
 * Everything is a transform/opacity animation on a fixed, click-through layer;
 * the image is only fetched when the flight starts, and every node, timer and
 * the audio context are removed when it ends or the page unmounts.
 */

let flownThisLoad = false;
const START_DELAY = 250; // after the loading screen has gone

export function inSeason(d = new Date()) {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

/** Audio context, or null when the browser has not allowed sound yet (no click or key press on the page so far). */
async function openAudio(): Promise<AudioContext | null> {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  try {
    await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 200))]);
  } catch {
    /* blocked */
  }
  if (ctx.state !== "running") {
    void ctx.close();
    return null;
  }
  return ctx;
}

/**
 * Recorded jingle at public/seasonal/jingle.mp3: "Sleigh bells.wav" by The Midnite Wolf,
 * Wikimedia Commons, CC0 (public domain, no attribution needed), trimmed to the bell
 * section, layered with a 330ms offset copy and normalised. Replace the file to change
 * the sound; if it is missing, the built-in synthesized bells play instead.
 */
const sleighWidth = (vw: number) => Math.round(Math.min(250, Math.max(120, vw * 0.16)));
/** The smaller cutout whenever it covers the drawn size at this screen density. */
const sleighSrc = (w: number) => `/seasonal/santa-sleigh-${w * devicePixelRatio <= 520 ? 520 : 960}.webp`;

const JINGLE_URL = "/seasonal/jingle.mp3";
let jingleBytes: Promise<ArrayBuffer | null> | null = null;
let jingleBuffer: AudioBuffer | null = null;
function prefetchJingle() {
  jingleBytes ??= fetch(JINGLE_URL)
    .then((r) => (r.ok && (r.headers.get("content-type") ?? "").startsWith("audio") ? r.arrayBuffer() : null))
    .catch(() => null);
}
async function loadJingle(ctx: AudioContext): Promise<AudioBuffer | null> {
  if (jingleBuffer) return jingleBuffer;
  prefetchJingle();
  const bytes = await jingleBytes;
  if (!bytes) return null;
  try {
    jingleBuffer = await ctx.decodeAudioData(bytes.slice(0));
  } catch {
    jingleBytes = Promise.resolve(null);
  }
  return jingleBuffer;
}

/**
 * Sleigh bells for the whole pass, panned left to right with the sleigh, plus the
 * "Jingle Bells" opening (public domain, 1857) as he crosses the middle.
 * `left` is how much of the pass is still to come (0..1), so a late start stays in sync.
 */
function playJingle(ctx: AudioContext, dur: number, left = 1, recorded: AudioBuffer | null = null) {
  const out = ctx.createGain();
  out.gain.value = 0.11;
  const pan = ctx.createStereoPanner?.();
  const t0 = ctx.currentTime + 0.03;
  const secs = (dur / 1000) * left;
  if (pan) {
    pan.pan.setValueAtTime(-0.9 + 1.8 * (1 - left), t0);
    pan.pan.linearRampToValueAtTime(0.9, t0 + secs);
    out.connect(pan).connect(ctx.destination);
  } else out.connect(ctx.destination);
  // Volume swells as he passes the middle and fades as he leaves.
  if (recorded) {
    // The supplied recording: plays from its start for the pass, fading out as Santa leaves.
    const src = ctx.createBufferSource();
    src.buffer = recorded;
    src.connect(out);
    out.gain.setValueAtTime(0.6, t0);
    out.gain.linearRampToValueAtTime(0.9, t0 + secs * 0.45);
    out.gain.setValueAtTime(0.9, t0 + secs * 0.75);
    out.gain.linearRampToValueAtTime(0.0001, t0 + secs + 0.6);
    src.start(t0);
    src.stop(t0 + secs + 0.7);
    return;
  }
  out.gain.setValueAtTime(0.08, t0);
  out.gain.linearRampToValueAtTime(0.22, t0 + secs * 0.45);
  out.gain.linearRampToValueAtTime(0.0001, t0 + secs);

  const tone = (f: number, at: number, len: number, vol: number, type: OscillatorType) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0, t0 + at);
    g.gain.linearRampToValueAtTime(vol, t0 + at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
    o.connect(g).connect(out);
    o.start(t0 + at);
    o.stop(t0 + at + len + 0.05);
  };
  // Bells shaken in pairs, about eight times a second, for the whole pass.
  for (let at = 0; at < secs - 0.1; at += 0.12 + Math.random() * 0.05) {
    tone(3200 + Math.random() * 1600, at, 0.11, 0.35 + Math.random() * 0.25, "triangle");
    tone(4600 + Math.random() * 1400, at + 0.02, 0.08, 0.2, "sine");
  }
  // Melody: E E E, E E E, E G C D E (bell-like: sine plus a quiet octave), centred on the pass.
  const E5 = 659.25, G5 = 783.99, C5 = 523.25, D5 = 587.33;
  const notes: [number, number][] = [
    [E5, 0], [E5, 0.15], [E5, 0.3], [E5, 0.6], [E5, 0.75], [E5, 0.9],
    [E5, 1.2], [G5, 1.35], [C5, 1.5], [D5, 1.65], [E5, 1.8],
  ];
  const start = Math.max(0, secs * 0.5 - 1.2);
  for (const [f, at] of notes) {
    if (start + at > secs - 0.2) break;
    const len = at === 1.8 ? 0.7 : 0.3;
    tone(f, start + at, len, 1, "sine");
    tone(f * 2, start + at, len, 0.18, "sine");
  }
}

export function SantaFlyby() {
  useEffect(() => {
    // Not on phones and tablets: saves the sleigh image, the jingle and the snow on small devices.
    if (!inSeason() || flownThisLoad || window.matchMedia("(max-width: 767px), (pointer: coarse)").matches) return;
    const still = !motionAllowed();

    let cancelled = false;
    let timer = 0;
    let spawn = 0;
    let layer: HTMLDivElement | null = null;
    let audio: AudioContext | null = null;
    let anims: Animation[] = [];
    let unlisten = () => {};
    /** Share of the current pass already flown (0..1), or null between passes. */
    let progress: (() => number) | null = null;
    let encoreUsed = false;

    /**
     * Browsers keep a page silent until the visitor clicks, taps or presses a key.
     * If the jingle was blocked: a gesture during the pass starts the bells for the
     * rest of it; a gesture after the pass brings Santa back once, with sound.
     */
    const waitForGesture = (dur: number) => {
      unlisten();
      const evs = ["pointerdown", "keydown", "touchstart"] as const;
      const onGesture = async () => {
        unlisten();
        if (cancelled) return;
        const c = audio ?? (await openAudio());
        if (!c || cancelled) return void c?.close();
        audio = c;
        const p = progress?.();
        if (p !== undefined && p < 0.85) playJingle(c, dur, 1 - p, await loadJingle(c));
        else if (p === undefined && !encoreUsed) {
          encoreUsed = true;
          clearTimeout(timer);
          endPass();
          timer = window.setTimeout(() => void fly(), 600);
        }
      };
      evs.forEach((e) => window.addEventListener(e, onGesture, { passive: true }));
      unlisten = () => evs.forEach((e) => window.removeEventListener(e, onGesture));
    };

    const sound = async (dur: number) => {
      if (!audio) audio = await openAudio();
      if (cancelled) return;
      if (audio) {
        const rec = await loadJingle(audio);
        if (!cancelled) playJingle(audio, dur, 1 - (progress?.() ?? 0), rec);
      }
      else waitForGesture(dur);
    };

    /** Remove this pass (sleigh, snow, animations); keep listening for an encore. */
    const endPass = () => {
      progress = null;
      clearInterval(spawn);
      anims.forEach((a) => a.cancel());
      anims = [];
      layer?.remove();
      layer = null;
    };

    const cleanup = () => {
      cancelled = true;
      unlisten();
      clearTimeout(timer);
      endPass();
      if (audio && audio.state !== "closed") void audio.close();
    };

    const fly = async () => {
      if (cancelled || document.hidden || layer) return;
      const vw = window.innerWidth;
      const title = document.getElementById("hero-title");
      if (!title) return;
      const tr = title.getBoundingClientRect();
      if (tr.bottom < 0) return; // visitor already scrolled past the hero

      // Across the middle of the screen, at a slightly different height each load.
      const vh = window.innerHeight;
      const w = sleighWidth(vw);
      const h = Math.round(w * 0.4); // cutout is 1602 x 642
      const y = Math.round(vh * (0.36 + Math.random() * 0.14) - h / 2);

      const img = new Image();
      img.src = sleighSrc(w);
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

      flownThisLoad = true;

      if (still) {
        // Reduced motion: appear in place, hold, fade away. Opacity only.
        ship.style.transform = `translate3d(${Math.round(vw * 0.6 - w / 2)}px, 0, 0)`;
        const fade = ship.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 4500, fill: "forwards" });
        anims.push(fade);
        progress = () => Number(fade.currentTime ?? 0) / 4500;
        void sound(4500);
        await fade.finished.catch(() => undefined);
        endPass();
        return;
      }

      const dur = Math.round(Math.min(4800, Math.max(3200, 2400 + vw * 1.2)));
      // Slight climb across the screen; a soft ease so it glides in and out rather than sliding at constant speed.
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

      progress = () => Number(flight.currentTime ?? 0) / dur;
      void sound(dur);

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
      progress = null;
      clearInterval(spawn);
      // Let the last flakes settle, then remove this pass.
      timer = window.setTimeout(endPass, 3200);
    };

    // The jingle is fetched only once sound can play (loadJingle): most first visits stay muted until a click.
    // Fetch the sleigh now so it is decoded by the time the loading screen fades.
    const pre = new Image();
    pre.src = sleighSrc(sleighWidth(window.innerWidth));

    // Start as soon as the boot screen (index.html #nyx-boot, removed in main.tsx) is fading or gone.
    let poll = 0;
    const booted = () => {
      const boot = document.getElementById("nyx-boot");
      return !boot || boot.classList.contains("done");
    };
    const arm = () => {
      if (cancelled) return;
      if (!booted()) {
        poll = window.setTimeout(arm, 100);
        return;
      }
      timer = window.setTimeout(() => void fly(), START_DELAY);
    };
    arm();

    return () => {
      clearTimeout(poll);
      cleanup();
    };
  }, []);

  return null;
}
