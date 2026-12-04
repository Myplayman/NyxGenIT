import { useEffect, useRef, useState } from "react";
import { openBooking } from "@/lib/popups";

type Act = "wave" | "stretch" | "look" | "wink" | "shrug" | "nod" | "slap" | "hair" | "hat" | "tickle" | "five" | "hop" | null;
type Face = "neutral" | "angry" | "wink" | "shout";
type Zone = "face" | "hair" | "hat" | "torso" | "arm" | "legs";

const IDLE = [
  "Why are you just standing there looking? Scroll down, don't be shy.",
  "This page isn't going to scroll itself.",
  "Still here? Bold strategy.",
  "I'm not a screensaver, you know.",
  "POV: you found the right agency and you're just staring.",
  "The good stuff is down there. Trust me.",
  "Main character energy. Now scroll.",
  "It's giving... undecided.",
  "Plot twist: the call is free.",
  "Merry Christmas. Now scroll.",
];
const BACK = ["Oh, you're back again.", "Look who couldn't stay away.", "Missed me? Thought so.", "Back for round two?"];
const pick = (lines: string[]) => lines[Math.floor(Math.random() * lines.length)];
const TOUCH = "OII, DON'T TOUCH ME.";
const ENOUGH = "Okay, enough poking. Book a call instead?";

/** What each touch does: the move, the face he pulls, what he says, and for how long. */
const REACT: Record<Zone, { act: Act; face: Face; say: string[]; ms: number }> = {
  face: { act: "slap", face: "shout", say: ["OW. Did you just slap me?", "Rude. I'm telling HR.", "Not the face. I'm the face of the brand."], ms: 1100 },
  hair: { act: "hair", face: "angry", say: ["Not the hair. That took an hour.", "Hands off, fresh cut.", "Do you know how much gel this is?"], ms: 800 },
  hat: { act: "hat", face: "angry", say: ["Careful, that's my festive hat.", "Santa lent me this. Behave.", "The hat stays on. It's Christmas."], ms: 1000 },
  torso: { act: "tickle", face: "wink", say: ["Hehe, stop, that tickles.", "Hey, eyes up here.", "Limited edition tee. Hands off."], ms: 900 },
  arm: { act: "five", face: "wink", say: ["Up top!", "Nice. Now book the call.", "Firm handshake. Respect."], ms: 1300 },
  legs: { act: "hop", face: "shout", say: ["Whoa, easy!", "Don't touch the drip.", "These cargos have feelings."], ms: 800 },
};
/** Things he does on his own, like a Sim killing time. */
const IDLE_ACTS: { act: Act; face: Face; ms: number }[] = [
  { act: "wave", face: "wink", ms: 1800 },
  { act: "stretch", face: "neutral", ms: 2000 },
  { act: "look", face: "neutral", ms: 2600 },
  { act: "wink", face: "wink", ms: 1400 },
  { act: "shrug", face: "angry", ms: 1600 },
  { act: "nod", face: "neutral", ms: 1400 },
];


/**
 * The NyxGen guy, cut from the character sheet into layers (public/mascot: body, two
 * forearms, and the sheet's four expression heads) with a Santa hat drawn on top. He
 * idles like a Sim (shifts his weight, breathes, swings his arms, and waves, stretches,
 * shrugs, nods, looks around or winks) and reacts to
 * where you touch him: slap his face, mess his hair, grab his hat, tickle him, high five,
 * poke his legs. Hover says "don't touch me" with a call button; idling at the top and
 * coming back get their own lines. Motion is CSS, so reduced-motion users see him still.
 */
export function Mascot() {
  const [act, setAct] = useState<Act>(null);
  const [face, setFace] = useState<Face>("neutral");
  const [line, setLine] = useState<string | null>(null);
  const busy = useRef(false);
  const said = useRef(line);
  said.current = line;
  const hide = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pokes = useRef<number[]>([]);
  const hovered = useRef(false);

  const say = (text: string, ms: number, force = false) => {
    if (said.current && !force) return; // never talk over another line
    clearTimeout(hide.current);
    setLine(text);
    hide.current = setTimeout(() => setLine((l) => (l === text ? null : l)), ms);
  };
  const play = (a: Act, f: Face, ms: number) => {
    busy.current = true;
    setAct(a);
    setFace(f);
    setTimeout(() => {
      busy.current = false;
      setAct(null);
      setFace("neutral");
    }, ms);
  };

  useEffect(() => {
    let back: ReturnType<typeof setTimeout> | undefined;
    try {
      if (localStorage.getItem("nyx-guy")) back = setTimeout(() => say(pick(BACK), 4000), 1400);
      localStorage.setItem("nyx-guy", "1");
    } catch {
      /* storage blocked: skip the greeting */
    }
    let idle: ReturnType<typeof setTimeout>;
    const nudge = () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (window.scrollY < 80) say(pick(IDLE), 5000);
        nudge();
      }, 9000);
    };
    nudge();
    window.addEventListener("scroll", nudge, { passive: true });
    // Autonomous little actions every 3 to 6 seconds.
    let auto: ReturnType<typeof setTimeout>;
    const next = () => {
      auto = setTimeout(() => {
        if (!busy.current && !document.hidden) {
          const a = IDLE_ACTS[Math.floor(Math.random() * IDLE_ACTS.length)];
          play(a.act, a.face, a.ms);
        }
        next();
      }, 3000 + Math.random() * 3000);
    };
    next();
    return () => {
      clearTimeout(back);
      clearTimeout(idle);
      clearTimeout(auto);
      clearTimeout(hide.current);
      window.removeEventListener("scroll", nudge);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const touch = (e: React.MouseEvent<HTMLDivElement>) => {
    const zone = (e.target as Element).closest("[data-zone]")?.getAttribute("data-zone") as Zone | null;
    if (!zone) return;
    const now = Date.now();
    pokes.current = [...pokes.current.filter((t) => now - t < 10000), now];
    const r = REACT[zone];
    play(r.act, r.face, r.ms);
    if (pokes.current.length >= 5) {
      pokes.current = [];
      say(ENOUGH, 6000, true);
    } else say(pick(r.say), 2600, true);
  };
  const enter = () => {
    if (hovered.current) return;
    hovered.current = true; // once per visit, so clicks get their own lines
    say(TOUCH, 3500, true);
  };

  const cta = line === TOUCH || line === ENOUGH;
  const zone = "absolute cursor-pointer";
  return (
    // He stands centred in the free space between the end of the headline (8.7em wide at the
    // hero's font size) and the content's right edge, feet just above the call to action, and
    // shrinks to fit that space so he never covers the headline.
    <div
      className="absolute top-20 z-[1] hidden items-end justify-center [container-type:size] xl:flex"
      style={{
        left: "calc(max(var(--gutter), (100vw - 1440px) / 2 + var(--gutter)) + 8.75 * min(10.2vw, 12.5svh, 9.5rem) + 1.5rem)",
        right: "max(var(--gutter), (100vw - 1440px) / 2 + var(--gutter))",
        bottom: "max(31%, 16.5rem)",
      }}
    >
      <div
        className="guy relative aspect-[300/860] select-none"
        style={{ width: "min(100cqw, 100cqh * 300 / 860)" }}
        data-act={act ?? undefined}
        onClick={touch}
        onPointerEnter={enter}
        role="img"
        aria-label="The NyxGen mascot in a Santa hat"
      >
      {line && (
        <div
          role="status"
          className="guy-glass reel-in absolute right-[82%] top-[1%] z-10 w-max max-w-[15rem] rounded-[1.25rem] px-4 py-3 text-[0.875rem] font-semibold leading-snug text-[#faf7f2]"
          onPointerEnter={() => clearTimeout(hide.current)}
          onPointerLeave={() => cta && (hide.current = setTimeout(() => setLine(null), 1500))}
        >
          {line}
          {cta && (
            <button type="button" onClick={openBooking} className="mt-2 block rounded-full bg-[var(--orange)] px-3 py-1.5 text-[0.8125rem] font-bold text-black">
              Book a call ↗
            </button>
          )}
        </div>
      )}
        <span aria-hidden="true" className="absolute -inset-x-1/2 inset-y-[5%] rounded-full bg-[radial-gradient(closest-side,rgb(255_106_26/0.2),transparent)]" />
        <span aria-hidden="true" className="guy-shadow absolute bottom-[-1%] left-[8%] h-[2%] w-[84%] rounded-[50%] bg-black/70 blur-[3px]" />
        <div className="guy-all absolute inset-0">
          <img src="/mascot/body.webp" alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full" />
          <span data-zone="torso" className={`${zone} left-[23%] top-[20%] h-[26%] w-[54%]`} />
          <span data-zone="legs" className={`${zone} left-[8%] top-[46%] h-[54%] w-[84%]`} />
          <div className="guy-arm-l absolute inset-0 pointer-events-none">
            <img src="/mascot/arm-l.webp" alt="" draggable={false} className="absolute inset-0 h-full w-full" />
            <span data-zone="arm" className={`${zone} pointer-events-auto left-[7%] top-[36%] h-[20%] w-[20%]`} />
          </div>
          <div className="guy-arm-r absolute inset-0 pointer-events-none">
            <img src="/mascot/arm-r.webp" alt="" draggable={false} className="absolute inset-0 h-full w-full" />
            <span data-zone="arm" className={`${zone} pointer-events-auto left-[73%] top-[36%] h-[20%] w-[20%]`} />
          </div>
          <div className="guy-head absolute inset-0 pointer-events-none">
            {(["neutral", "angry", "wink", "shout"] as Face[]).map((f) => (
              <img key={f} src={`/mascot/head-${f}.webp`} alt="" draggable={false} className={`absolute inset-0 h-full w-full ${f === face ? "" : "invisible"}`} />
            ))}
            <span className="guy-cheek absolute left-[56%] top-[13.2%] h-[2.2%] w-[11%] rounded-full bg-[#ff4d5a] blur-[3px]" />
            <span data-zone="hair" className={`${zone} pointer-events-auto left-[28%] top-[3%] h-[6%] w-[44%]`} />
            <span data-zone="face" className={`${zone} pointer-events-auto left-[33%] top-[9%] h-[11%] w-[34%]`} />
            {/* Santa hat, drawn flat to match the sheet */}
            <svg viewBox="0 0 300 860" className="guy-hat absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              <g transform="translate(150 48) rotate(-8) scale(1.1) translate(-150 -40)" data-zone="hat" className="pointer-events-auto cursor-pointer">
                <path d="M96 40 C102 6 142 -14 178 -6 C200 0 216 22 220 52 L206 50 C203 32 194 21 182 17 C184 27 186 33 188 40 Z" fill="#d93a30" />
                <path d="M182 17 C194 21 203 32 206 50 L213 51 C210 32 200 18 188 12 Z" fill="#b3261e" />
                <path d="M120 2 C134 -6 152 -10 166 -8 C150 -2 136 6 126 16 Z" fill="#ef5a4c" opacity="0.7" />
                <rect x="86" y="30" width="134" height="22" rx="11" fill="#f2eee6" />
                <rect x="86" y="42" width="134" height="10" rx="5" fill="#ddd7cb" />
                <circle cx="216" cy="58" r="12" fill="#f2eee6" />
                <circle cx="219" cy="62" r="7" fill="#ddd7cb" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
