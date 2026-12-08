import { useId, type CSSProperties } from "react";
import { CHART, type StudyChart } from "@/lib/work";

/**
 * Inline SVG charts, no chart library. Each one draws in once when its
 * [data-reveal="chart"] wrapper scrolls into view (CSS in index.css).
 *
 * Colour: series take the brand order (magenta, red-pink, orange, yellow,
 * lime); single-series marks (rings, dots, lines) are solid orange. That palette
 * fails colour-blind separation for some neighbours (yellow / lime, orange /
 * red-pink), so every mark also carries a direct text label: colour is never
 * the only way to tell values apart. Text always uses the text colour.
 */

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Bar with 4px rounded top corners, anchored to the baseline. */
const barPath = (x: number, y: number, w: number, base: number, r = 4) => {
  const rr = Math.min(r, (base - y) / 2, w / 2);
  return `M${x},${base}V${y + rr}Q${x},${y} ${x + rr},${y}H${x + w - rr}Q${x + w},${y} ${x + w},${y + rr}V${base}Z`;
};

/** Vertical bars with value + name labels on each bar (e.g. before / after). */
export function Bars({
  bars,
  caption,
  max,
  className = "",
  height = 120,
}: {
  bars: { label: string; value: number; display: string }[];
  caption: string;
  max?: number;
  className?: string;
  height?: number;
}) {
  const top = max ?? Math.max(...bars.map((b) => b.value));
  const W = 200;
  const base = height - 22;
  const bw = 44;
  const gap = (W - bars.length * bw) / (bars.length + 1);
  const desc = bars.map((b) => `${b.label} ${b.display}`).join(", ");
  return (
    <figure className={className} data-reveal="chart">
      <svg viewBox={`0 0 ${W} ${height}`} width="100%" role="img" aria-label={`${caption}: ${desc}`} className="block overflow-visible">
        <line x1="0" x2={W} y1={base} y2={base} stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        {bars.map((b, i) => {
          const x = gap + i * (bw + gap);
          const y = 18 + (1 - b.value / top) * (base - 18);
          return (
            <g key={b.label}>
              <title>{`${b.label}: ${b.display}`}</title>
              <path d={barPath(x, y, bw, base)} fill={CHART[i % CHART.length]} className="nyx-bar-v" style={v({ "--i": i })} />
              <text x={x + bw / 2} y={y - 6} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="800" className="nyx-chart-fade tabular-nums">
                {b.display}
              </text>
              <text x={x + bw / 2} y={base + 15} textAnchor="middle" fill="currentColor" fillOpacity="0.7" fontSize="10" fontWeight="700">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-[0.75rem] leading-snug opacity-70">{caption}</figcaption>
    </figure>
  );
}

/** Concentric progress rings (percentages), each named in a legend beside it. */
export function Rings({
  rings,
  caption,
  size = 112,
  className = "",
  showLegend = true,
}: {
  rings: { label: string; value: number }[];
  caption?: string;
  size?: number;
  className?: string;
  showLegend?: boolean;
}) {
  const S = 100;
  const stroke = 9;
  const desc = rings.map((r) => `${r.label} ${r.value}%`).join(", ");
  return (
    <figure className={`flex items-center gap-5 ${className}`} data-reveal="chart">
      <svg viewBox={`0 0 ${S} ${S}`} width={size} height={size} role="img" aria-label={caption ? `${caption}: ${desc}` : desc} className="shrink-0">
        {rings.map((r, i) => {
          const rad = S / 2 - stroke / 2 - i * (stroke + 4);
          return (
            <g key={r.label}>
              <title>{`${r.label}: ${r.value}%`}</title>
              <circle cx={S / 2} cy={S / 2} r={rad} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth={stroke} />
              <circle
                cx={S / 2}
                cy={S / 2}
                r={rad}
                fill="none"
                stroke={CHART[i % CHART.length]}
                strokeWidth={stroke}
                strokeLinecap="round"
                pathLength={100}
                transform={`rotate(-90 ${S / 2} ${S / 2})`}
                className="nyx-arc"
                style={v({ "--v": r.value, "--i": i })}
              />
            </g>
          );
        })}
      </svg>
      {(showLegend || caption) && (
        <figcaption className="min-w-0 text-[0.8125rem] leading-snug">
          {showLegend && (
            <ul className="space-y-1.5">
              {rings.map((r, i) => (
                <li key={r.label} className="flex items-baseline gap-2">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: CHART[i % CHART.length] }} aria-hidden="true" />
                  <span>
                    <strong className="tabular-nums">{r.value}%</strong> <span className="opacity-75">{r.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {caption && <p className="mt-2 text-[0.75rem] opacity-70">{caption}</p>}
        </figcaption>
      )}
    </figure>
  );
}

/** One ring for a single headline share (e.g. a 4.8 / 5 rating), in solid orange. */
export function Ring({ value, label, size = 64 }: { value: number; label: string; size?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label={label} data-reveal="chart" className="shrink-0">
      <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="7" />
      <circle cx="32" cy="32" r="26" fill="none" stroke={CHART[4]} strokeWidth="7" strokeLinecap="round" pathLength={100} transform="rotate(-90 32 32)" className="nyx-arc" style={v({ "--v": value })} />
    </svg>
  );
}

/** Unit chart: one dot per item (e.g. one per country), in solid orange. */
export function DotGrid({ count, cols = 15, label }: { count: number; cols?: number; label: string }) {
  const id = useId().replace(/:/g, "");
  const rows = Math.ceil(count / cols);
  const step = 8;
  return (
    <svg viewBox={`0 0 ${cols * step} ${rows * step}`} width={cols * step} height={rows * step} role="img" aria-label={label} data-reveal="chart" className="max-w-full h-auto">
      <g fill={CHART[4]} className="nyx-chart-fade">
        {Array.from({ length: count }, (_, i) => (
          <circle key={i} cx={(i % cols) * step + 4} cy={Math.floor(i / cols) * step + 4} r="2.6" />
        ))}
      </g>
    </svg>
  );
}

/** Line chart of values over time, in solid orange. Points get a hover title. */
export function LineChart({
  points,
  caption,
  className = "",
}: {
  points: { label: string; value: number }[];
  caption: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const W = 320;
  const H = 140;
  const pad = 18;
  const max = Math.max(...points.map((p) => p.value)) || 1;
  const xy = points.map((p, i) => [pad + (i / Math.max(1, points.length - 1)) * (W - pad * 2), H - pad - (p.value / max) * (H - pad * 2)] as const);
  const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join("");
  return (
    <figure className={className} data-reveal="chart">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${caption}: ${points.map((p) => `${p.label} ${p.value}`).join(", ")}`}>
        <line x1={pad} x2={W - pad} y1={H - pad} y2={H - pad} stroke="currentColor" strokeOpacity="0.2" />
        <path d={d} fill="none" stroke={CHART[4]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" pathLength={1} className="nyx-draw" />
        {xy.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill={CHART[4]} stroke="#0b0b0f" strokeWidth="2" className="nyx-chart-fade">
            <title>{`${points[i].label}: ${points[i].value}`}</title>
          </circle>
        ))}
      </svg>
      <figcaption className="mt-2 text-[0.75rem] opacity-70">{caption}</figcaption>
    </figure>
  );
}

/**
 * Chart frame for data that is still to come. Shows the axis and a clearly
 * marked placeholder instead of a made-up line.
 */
export function ChartPlaceholder({ title, note = "[REAL DATA]", kind = "line" }: { title: string; note?: string; kind?: "line" | "bars" }) {
  return (
    <figure className="rounded-[var(--radius-lg)] border border-dashed border-current/25 p-5">
      <figcaption className="nyx-label opacity-80">{title}</figcaption>
      <div className="relative mt-4 h-28" aria-hidden="true">
        <div className="absolute inset-x-0 bottom-0 h-px bg-current opacity-20" />
        <div className="absolute inset-y-0 left-0 w-px bg-current opacity-20" />
        {kind === "bars" && (
          <div className="absolute inset-x-6 bottom-px flex items-end justify-around gap-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="w-6 rounded-t-[4px] border border-dashed border-current/30" style={{ height: `${30 + i * 12}%` }} />
            ))}
          </div>
        )}
      </div>
      <p className="mt-3 text-[0.8125rem]">
        <span className="font-bold text-[var(--orange)]">{note}</span> <span className="opacity-70">Figures will be added once the client confirms them.</span>
      </p>
    </figure>
  );
}

/** One chart of a graph-led case study: the real chart once points exist, a "[REAL DATA]" placeholder until then. */
export function StudyChartView({ chart }: { chart: StudyChart }) {
  const pts = chart.points;
  if (!pts?.length) return <ChartPlaceholder title={chart.title} kind={chart.kind} />;
  return chart.kind === "line" ? (
    <LineChart points={pts} caption={chart.title} />
  ) : (
    <Bars caption={chart.title} bars={pts.map((p) => ({ ...p, display: String(p.value) }))} height={150} className="max-w-sm" />
  );
}
