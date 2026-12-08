import { useRef, type CSSProperties } from "react";
import { ease, easeIO, range, usePin } from "@/lib/pin";

const PILLARS = [
  { title: "Based in India", text: "Global quality, delivered from India." },
  { title: "Best Rates", text: "Premium work at the best rates." },
  { title: "Clients Worldwide", text: "Already collaborating across the globe." },
  { title: "Flexible Engagement", text: "Dedicated team, monthly, hourly or project based." },
];

const LINES = ["Marketing that never talks to the website.", "Websites that never bring in a lead.", "One team that does both."];

/** Each word is its own block, so the strike or marker sweeps across words in turn, even when a line wraps. */
const Words = ({ text }: { text: string }) => (
  <>
    {text.split(" ").map((w, i, all) => (
      <span key={i}>
        <span className="na-w">{w}</span>
        {i < all.length - 1 && " "}
      </span>
    ))}
  </>
);

/** Sweep a 0..1 value across a line's words, one after another. */
function sweep(line: HTMLElement, v: number, prop: "--s" | "--h") {
  const ws = line.querySelectorAll<HTMLElement>(".na-w");
  ws.forEach((w, j) => w.style.setProperty(prop, String(range(v, j / ws.length, (j + 1) / ws.length))));
}

/**
 * 01, Who we are. Pinned statement: the two halves most agencies sell are struck
 * through one after the other, then the third line arrives with a marker under it,
 * then the story. The four pillars follow in the normal flow.
 */
export function WhoWeAre() {
  const sec = useRef<HTMLDivElement>(null);
  const l = useRef<(HTMLParagraphElement | null)[]>([]);
  const story = useRef<HTMLDivElement>(null);

  usePin(sec, (p) => {
    const [a, b, c] = l.current as HTMLElement[];
    const s1 = easeIO(range(p, 0.14, 0.26));
    sweep(a, s1, "--s");
    a.style.opacity = String(1 - 0.6 * s1);
    const i2 = ease(range(p, 0.28, 0.36));
    const s2 = easeIO(range(p, 0.46, 0.58));
    b.style.opacity = String(i2 * (1 - 0.6 * s2));
    b.style.transform = `translate3d(0,${(1 - i2) * 40}px,0)`;
    sweep(b, s2, "--s");
    const i3 = ease(range(p, 0.6, 0.68));
    c.style.opacity = String(i3);
    c.style.transform = `translate3d(0,${(1 - i3) * 40}px,0)`;
    sweep(c, easeIO(range(p, 0.68, 0.78)), "--h");
    const ip = ease(range(p, 0.78, 0.88));
    story.current!.style.opacity = String(ip);
    story.current!.style.transform = `translate3d(0,${(1 - ip) * 20}px,0)`;
  });

  return (
    <section id="about" className="relative text-[#faf7f2]" aria-labelledby="who-title">
      <div ref={sec} className="pin-sec na-sec">
        <div className="pin">
          <div className="na-inner nyx-wrap">
            <h2 id="who-title" className="nyx-label">
              <span className="tabular-nums" aria-hidden="true">(01)</span> Who we are
            </h2>
            {LINES.map((t, i) => (
              <p key={t} ref={(el) => void (l.current[i] = el)} className={`na-line ${i === 2 ? "na-mark" : ""}`}>
                <Words text={t} />
              </p>
            ))}
            <div ref={story} className="na-story">
              <p className="nyx-lede">NyxGen Transitions began with a simple conviction: technology should be a growth partner, not a hurdle.</p>
              <p className="nyx-body nyx-muted mt-4">
                What started as a small team solving hard problems for early clients has grown into a full-service technology and digital transformation company, built
                around curiosity, craftsmanship and follow-through.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="nyx-wrap pb-24 md:pb-32">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <li
              key={p.title}
              tabIndex={0}
              className="nyx-tile group relative flex min-h-[10rem] flex-col justify-end rounded-[var(--radius-xl)] border border-white/20 bg-[#16161c] p-6 outline-none transition-[border-color,transform,background-color,color] duration-500 hover:-translate-y-1 hover:border-[var(--yellow)] hover:bg-[var(--yellow)] hover:text-[#0b0b0f] focus-visible:border-[var(--yellow)] focus-visible:bg-[var(--yellow)] focus-visible:text-[#0b0b0f] focus-visible:ring-2 focus-visible:ring-[#faf7f2] md:min-h-[13rem]"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="nyx-label absolute left-6 top-6 tabular-nums text-[var(--yellow)] transition-colors duration-500 group-hover:text-[#0b0b0f] group-focus-visible:text-[#0b0b0f]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-[1.25rem] font-extrabold uppercase">{p.title}</h3>
              <div className="nyx-tile-desc">
                <p className="pt-1.5 text-[0.9375rem] leading-relaxed opacity-80">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
