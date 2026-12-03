import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { motionAllowed } from "@/lib/motion";
import { inSeason } from "./SantaFlyby";

/**
 * Seasonal decorations on "Idea. Innovate. Grow.": a random handful of the
 * supplied Christmas items (public/seasonal/items) placed on the letters each
 * load. Caps wear the hat, antlers and star; Rudolph's nose sits in the O of
 * GROW; gifts and treats stand beside the short lines. Same season window as
 * the Santa flyby. Click-through and hidden from screen readers; the headline
 * stays live text. Positions are measured from the real glyphs and re-measured
 * on resize; the random choice is kept for the visit.
 */

type Kind = "top" | "side" | "nose";
interface Item {
  name: string;
  /** Height in em of the headline font size. */
  h: number;
  /** Width / height of the image. */
  ratio: number;
  kinds: Kind[];
  tilt: number;
}

const ITEMS: Item[] = [
  { name: "hat", h: 0.7, ratio: 200 / 165, kinds: ["top"], tilt: -14 },
  { name: "antlers", h: 0.66, ratio: 200 / 171, kinds: ["top"], tilt: 0 },
  { name: "star", h: 0.58, ratio: 195 / 200, kinds: ["top"], tilt: 8 },
  { name: "nose", h: 0.3, ratio: 181 / 174, kinds: ["nose"], tilt: 0 },
  { name: "gift", h: 0.78, ratio: 190 / 200, kinds: ["side"], tilt: -4 },
  { name: "gingerbread", h: 0.84, ratio: 158 / 200, kinds: ["side"], tilt: 9 },
  { name: "holly", h: 0.62, ratio: 200 / 189, kinds: ["side", "top"], tilt: -10 },
  { name: "candy-cane", h: 0.92, ratio: 102 / 200, kinds: ["side"], tilt: 12 },
  { name: "bauble", h: 0.72, ratio: 149 / 200, kinds: ["side"], tilt: 0 },
  { name: "stocking", h: 0.84, ratio: 141 / 200, kinds: ["side"], tilt: -8 },
];

/** Cap height of Syne ExtraBold, as a share of the font size, and where the caps start inside the 0.88 line box. */
const CAP = 0.7;
const CAP_TOP = 0.1;

interface Placed {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tilt: number;
  i: number;
}

const shuffle = <T,>(xs: T[]) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Box of one character of a text node, relative to `origin`. */
function charBox(node: Text, index: number, origin: DOMRect) {
  const r = document.createRange();
  r.setStart(node, index);
  r.setEnd(node, index + 1);
  const b = r.getBoundingClientRect();
  return { left: b.left - origin.left, right: b.right - origin.left, cx: (b.left + b.right) / 2 - origin.left };
}

export function HeadlineDecor({ titleId }: { titleId: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<Placed[]>([]);
  // The random draw is made once per mount; layout is re-measured on resize.
  const draw = useRef<Item[] | null>(null);

  useLayoutEffect(() => {
    if (!inSeason()) return;
    const el = host.current;
    const title = document.getElementById(titleId);
    if (!el || !title) return;

    const measure = () => {
      const origin = el.getBoundingClientRect();
      const masks = Array.from(title.querySelectorAll<HTMLElement>(".nyx-mask"));
      if (masks.length < 3 || !origin.width) return;
      const fs = parseFloat(getComputedStyle(title).fontSize);
      const lines = masks.map((m) => {
        const r = m.getBoundingClientRect();
        const text = m.firstElementChild?.firstChild;
        return {
          left: r.left - origin.left,
          right: r.right - origin.left,
          capTop: r.top - origin.top + fs * CAP_TOP,
          base: r.top - origin.top + fs * (CAP_TOP + CAP),
          text: text instanceof Text ? text : null,
        };
      });
      const [idea, innovate, grow] = lines;
      const narrow = origin.width < 640;

      // Letters whose top edge is free: every letter of IDEA, and letters of INNOVATE past the end of IDEA.
      const tops: { cx: number; y: number }[] = [];
      for (const [li, ln] of [idea, innovate].entries()) {
        if (!ln.text) continue;
        const word = ln.text.data;
        for (let c = 0; c < word.length; c++) {
          if (!/[a-z]/i.test(word[c])) continue;
          const b = charBox(ln.text, c, origin);
          if (li === 1 && b.left < idea.right + fs * 0.15) continue;
          tops.push({ cx: b.cx, y: ln.capTop });
        }
      }
      // Free space to the right of the short lines.
      const sides = shuffle([idea, grow]).map((ln) => ({ x: ln.right + fs * 0.14, max: origin.width - fs * 0.05, base: ln.base, n: 0 }));
      // The O of GROW.
      const o = grow.text ? grow.text.data.search(/o/i) : -1;
      const nose = o >= 0 && grow.text ? { cx: charBox(grow.text, o, origin).cx, cy: (grow.capTop + grow.base) / 2 } : null;

      if (!draw.current) draw.current = shuffle(ITEMS);
      const want = narrow ? 4 : 5;
      const out: Placed[] = [];
      const usedTop: number[] = [];
      for (const it of draw.current) {
        if (out.length >= want) break;
        const h = it.h * fs;
        const w = h * it.ratio;
        for (const kind of it.kinds) {
          if (kind === "nose" && nose) {
            out.push({ name: it.name, x: nose.cx - w / 2, y: nose.cy - h / 2, w, h, tilt: it.tilt, i: out.length });
            break;
          }
          if (kind === "top") {
            const free = tops.filter((t) => usedTop.every((u) => Math.abs(u - t.cx) > fs * 0.75));
            if (!free.length) continue;
            const t = free[Math.floor(Math.random() * free.length)];
            usedTop.push(t.cx);
            // Sits on the cap line, overlapping the letter a little.
            out.push({ name: it.name, x: t.cx - w / 2, y: t.y - h * 0.78, w, h, tilt: it.tilt, i: out.length });
            break;
          }
          if (kind === "side") {
            // At most two beside a line, so they read as placed, not lined up on a shelf.
            const s = sides.filter((sd) => sd.n < 2 && sd.max - sd.x >= w).sort((p, q) => p.n - q.n)[0];
            if (!s) continue;
            out.push({ name: it.name, x: s.x, y: s.base - h, w, h, tilt: it.tilt, i: out.length });
            s.x += w + fs * 0.22;
            s.n++;
            break;
          }
        }
      }
      setPlaced(out);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(title);
    void document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [titleId]);

  // Pop in after the headline has risen in (it starts 0.1s after load and takes about a second).
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!placed.length) return;
    const t = window.setTimeout(() => setShown(true), 1100);
    return () => clearTimeout(t);
  }, [placed.length]);

  const motion = motionAllowed();
  return (
    <div ref={host} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {placed.map((p) => (
        <img
          key={p.name}
          src={`/seasonal/items/${p.name}.webp`}
          alt=""
          width={Math.round(p.w)}
          height={Math.round(p.h)}
          decoding="async"
          className="absolute max-w-none select-none"
          style={
            {
              left: p.x,
              top: p.y,
              width: p.w,
              height: p.h,
              opacity: shown ? 1 : 0,
              transform: shown || !motion ? `rotate(${p.tilt}deg)` : `translateY(10px) scale(0.6) rotate(${p.tilt - 10}deg)`,
              transition: motion
                ? `opacity 0.35s ease-out ${p.i * 0.09}s, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${p.i * 0.09}s`
                : "opacity 0.4s ease-out",
              filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
