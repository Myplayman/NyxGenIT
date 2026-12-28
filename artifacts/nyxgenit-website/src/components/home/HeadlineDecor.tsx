import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { motionAllowed } from "@/lib/motion";


export function inSeason(d = new Date()) {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

/**
 * Seasonal dressing on the hero headline. Instead of scattering items,
 * each load picks one of a few art-directed sets, and every piece is fitted to
 * a real letterform measured from the font (cap line, baseline, glyph centre):
 *   1. A Santa hat worn by the W of WE, holly tucked on the full stop of WORK.
 *   2. The A of MAKE becomes a tree with a star on top; a bauble hangs from the full stop of WORK.
 *   3. The hat on the corner of the last E of the second MAKE, holly on the full stop of WORK.
 * All sizes are in cap heights, so the set scales with the headline. Visual only:
 * click-through and hidden from screen readers. Shown 1 December to 6 January.
 */

/** `line` counts the headline's words from 0 ("We make it. Then we make it work."). */
type Anchor = { line: number; char: "first" | "last-letter" | "period" | RegExp };
type Piece = {
  name: "hat" | "star" | "holly" | "bauble";
  ratio: number; // width / height of the image
  at: Anchor;
  /** Width in cap heights. */
  w: number;
  /** How the piece meets the glyph. */
  fit: "wear" | "top" | "dot" | "hang";
  tilt: number;
  dx?: number; // nudge in cap heights
};

const HAT = 200 / 165;
const STAR = 195 / 200;
const HOLLY = 200 / 189;
const BAUBLE = 149 / 200;

const SETS: Piece[][] = [
  [
    { name: "hat", ratio: HAT, at: { line: 0, char: "first" }, w: 1.05, fit: "wear", tilt: -12, dx: 0.12 },
    { name: "holly", ratio: HOLLY, at: { line: 7, char: "period" }, w: 0.5, fit: "dot", tilt: -6 },
  ],
  [
    { name: "star", ratio: STAR, at: { line: 1, char: /a/i }, w: 0.64, fit: "top", tilt: 0 },
    { name: "bauble", ratio: BAUBLE, at: { line: 7, char: "period" }, w: 0.36, fit: "hang", tilt: 0 },
  ],
  [
    { name: "hat", ratio: HAT, at: { line: 5, char: "last-letter" }, w: 0.85, fit: "wear", tilt: 14, dx: 0.6 },
    { name: "holly", ratio: HOLLY, at: { line: 7, char: "period" }, w: 0.5, fit: "dot", tilt: 8 },
  ],
];

interface Placed {
  key: string;
  name: Piece["name"];
  x: number;
  y: number;
  w: number;
  h: number;
  tilt: number;
  fit: Piece["fit"];
  string?: number; // length of the bauble's string, px
  i: number;
}

function findChar(word: string, c: Anchor["char"]) {
  if (c === "first") return 0;
  if (c === "period") return word.lastIndexOf(".");
  if (c === "last-letter") {
    for (let i = word.length - 1; i >= 0; i--) if (/[a-z]/i.test(word[i])) return i;
    return -1;
  }
  return word.search(c);
}

export function HeadlineDecor({ titleId }: { titleId: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<Placed[]>([]);
  const set = useRef<number>(-1);

  useLayoutEffect(() => {
    if (!inSeason()) return;
    const el = host.current;
    const title = document.getElementById(titleId);
    if (!el || !title) return;
    if (set.current < 0) {
      // ?deco=1..3 shows a specific set (for review); otherwise one at random.
      const pick = Number(new URLSearchParams(location.search).get("deco")) - 1;
      set.current = pick >= 0 && pick < SETS.length ? pick : Math.floor(Math.random() * SETS.length);
    }
    const canvas = document.createElement("canvas").getContext("2d");

    const measure = () => {
      const origin = el.getBoundingClientRect();
      const masks = Array.from(title.querySelectorAll<HTMLElement>(".nyx-mask"));
      if (masks.length < 8 || !origin.width || !canvas) return;

      const out: Placed[] = [];
      for (const p of SETS[set.current]) {
        const node = masks[p.at.line].firstElementChild?.firstChild;
        if (!(node instanceof Text)) continue;
        const ci = findChar(node.data, p.at.char);
        if (ci < 0) continue;
        const cs = getComputedStyle(masks[p.at.line]); // each line has its own size
        canvas.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const m = canvas.measureText("I");
        const cap = m.actualBoundingBoxAscent; // cap height in px
        const asc = m.fontBoundingBoxAscent; // content-area top to baseline
        const desc = m.fontBoundingBoxDescent;
        if (!cap || !asc) continue;
        const r = document.createRange();
        r.setStart(node, ci);
        r.setEnd(node, ci + 1);
        const b = r.getBoundingClientRect();
        const cx = (b.left + b.right) / 2 - origin.left + (p.dx ?? 0) * cap;
        // Vertical metrics come from the line's mask box, which never moves; the glyphs inside slide up while the headline reveals.
        const line = masks[p.at.line].getBoundingClientRect();
        const base = line.top - origin.top + (line.height - (asc + desc)) / 2 + asc;
        const capTop = base - cap;
        const w = p.w * cap;
        const h = w / p.ratio;
        const dot = base - cap * 0.13; // centre of a full stop in Syne ExtraBold

        let x = cx - w / 2;
        let y = 0;
        let string: number | undefined;
        if (p.fit === "wear") y = capTop - h * 0.62; // brim sits over the top of the letter
        else if (p.fit === "top") y = capTop - h * 0.86; // star's spike rests on the apex
        else if (p.fit === "dot") y = dot - h * 0.55; // berries land on the dot
        else {
          string = cap * 0.2;
          y = base + 2; // the wrapper starts at the dot's underside; the string and bauble hang from it
          x = cx - w / 2;
        }
        out.push({ key: `${set.current}-${p.name}-${p.at.line}`, name: p.name, x, y, w, h, tilt: p.tilt, fit: p.fit, string, i: out.length });
      }
      setPlaced(out);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(title);
    void document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [titleId]);

  const motion = motionAllowed();
  return (
    <div ref={host} className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
      {placed.map((p) => {
        const img = (
          <img
            src={`/seasonal/items/${p.name}.webp`}
            alt=""
            width={Math.round(p.w)}
            height={Math.round(p.h)}
            decoding="async"
            draggable={false}
            className="block h-full w-full max-w-none select-none"
            style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.4))" }}
          />
        );
        const delay = 1.15 + p.i * 0.35; // after the headline has risen in
        if (p.fit === "hang") {
          return (
            <div
              key={p.key}
              className={`absolute origin-top ${motion ? "nyx-deco-swing" : "nyx-deco-fade"}`}
              style={{ left: p.x, top: p.y, width: p.w, ["--d" as string]: `${delay}s` } as CSSProperties}
            >
              <span className="mx-auto block w-px bg-[#faf7f2]/60" style={{ height: p.string }} />
              <div style={{ width: p.w, height: p.h, marginTop: -p.h * 0.04 }}>{img}</div>
            </div>
          );
        }
        return (
          <div
            key={p.key}
            className={`absolute ${motion ? `nyx-deco-${p.fit}` : "nyx-deco-fade"}`}
            style={{ left: p.x, top: p.y, width: p.w, height: p.h, ["--r" as string]: `${p.tilt}deg`, ["--d" as string]: `${delay}s` } as CSSProperties}
          >
            {img}
          </div>
        );
      })}
    </div>
  );
}
