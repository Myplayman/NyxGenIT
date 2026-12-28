import { useEffect, useRef, useState } from "react";
import { openBooking } from "@/lib/popups";

type Act = "wave" | "stretch" | "look" | "wink" | "shrug" | "nod" | "slap" | "hair" | "hat" | "tickle" | "five" | "hop" | "fall" | null;
type Face = "neutral" | "angry" | "wink" | "shout";
type Zone = "face" | "hair" | "hat" | "torso" | "arm" | "legs" | "knee";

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
const DARK = ["Hey! Who killed the lights?", "Very funny. Switch it back on.", "It worked a second ago. Classic."];
const roomy = () => window.innerWidth >= 1024; // on phones his bubble covers the intro text, so there he only talks when tapped

/** What each touch does: the move, the face he pulls, what he says, and for how long. */
const REACT: Record<Zone, { act: Act; face: Face; say: string[]; ms: number }> = {
  face: { act: "slap", face: "shout", say: ["OW. Did you just slap me?", "Rude. I'm telling HR.", "Not the face. I'm the face of the brand."], ms: 1100 },
  hair: { act: "hair", face: "angry", say: ["Not the hair. That took an hour.", "Hands off, fresh cut.", "Do you know how much gel this is?"], ms: 800 },
  hat: { act: "hat", face: "angry", say: ["Careful, that's my festive hat.", "Santa lent me this. Behave.", "The hat stays on. It's Christmas."], ms: 1000 },
  torso: { act: "tickle", face: "wink", say: ["Hehe, stop, that tickles.", "Hey, eyes up here.", "Limited edition tee. Hands off."], ms: 900 },
  arm: { act: "five", face: "wink", say: ["Up top!", "Nice. Now book the call.", "Firm handshake. Respect."], ms: 1300 },
  legs: { act: "hop", face: "shout", say: ["Whoa, easy!", "Don't touch the drip.", "These cargos have feelings."], ms: 800 },
  knee: { act: "fall", face: "shout", say: ["MY KNEE. Man down.", "I've fallen and I can't get up. Kidding.", "That's a foul. Where's the ref?"], ms: 2800 },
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
 * The NyxGen guy, cut from the character sheet into layers (public/mascot/v2: body, two
 * forearms, and the sheet's four expression heads) with a Santa hat drawn on top. He
 * idles like a Sim (shifts his weight, breathes, swings his arms, and waves, stretches,
 * shrugs, nods, looks around or winks) and reacts to
 * where you touch him: slap his face, mess his hair, grab his hat, tickle him, high five,
 * poke his legs. Hover says "don't touch me" with a call button; idling at the top and
 * coming back get their own lines. Motion is CSS, so reduced-motion users see him still.
 */
export function Mascot({ lit }: { lit: boolean }) {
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
  const done = useRef<ReturnType<typeof setTimeout>>(undefined);
  const play = (a: Act, f: Face, ms: number) => {
    busy.current = true;
    setAct(a);
    setFace(f);
    clearTimeout(done.current); // an earlier move's timer must not cut this one short
    done.current = setTimeout(() => {
      busy.current = false;
      setAct(null);
      setFace("neutral");
    }, ms);
  };

  // The hero's light switch: he hops when the lights come on, and complains when someone turns them off.
  const wasLit = useRef(lit);
  useEffect(() => {
    if (wasLit.current === lit) return;
    wasLit.current = lit;
    if (lit) play("hop", "wink", 800);
    else {
      play("look", "angry", 2600);
      if (roomy()) say(pick(DARK), 3500, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lit]);

  useEffect(() => {
    let back: ReturnType<typeof setTimeout> | undefined;
    try {
      if (roomy() && localStorage.getItem("nyx-guy")) back = setTimeout(() => say(pick(BACK), 4000), 1400);
      localStorage.setItem("nyx-guy", "1");
    } catch {
      /* storage blocked: skip the greeting */
    }
    let idle: ReturnType<typeof setTimeout>;
    const nudge = () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (roomy() && window.scrollY < 80) say(pick(IDLE), 5000);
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
      clearTimeout(done.current);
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
  // The art has 30 px of room on every side (360x920 around the 300x860 figure) for its soft shadow, which is part of the image: a CSS shadow would be redrawn on every frame he moves.
  const art = "absolute -left-[10%] -top-[3.488%] h-[106.977%] w-[120%] max-w-none";
  const guy = (
    <div
      className="guy relative aspect-[300/860] select-none"
      data-act={act ?? undefined}
      onClick={touch}
      onPointerEnter={enter}
      role="img"
      aria-label="The NyxGen mascot in a Santa hat"
    >
      {line && (
        <div
          role="status"
          className={`guy-glass reel-in absolute z-10 w-max max-w-[15rem] rounded-[1.25rem] px-4 py-3 text-[0.875rem] font-semibold leading-snug text-[#faf7f2] bottom-full right-0 mb-3 lg:-right-6 lg:mb-9`}
          onPointerEnter={() => clearTimeout(hide.current)}
          onPointerLeave={() => cta && (hide.current = setTimeout(() => setLine(null), 1500))}
        >
          {line}
          {cta && (
            <button type="button" onClick={openBooking} className="mt-2 block rounded-full bg-[var(--orange)] px-3 py-1.5 text-[0.8125rem] font-bold text-black transition-colors hover:bg-white">
              Book a call ↗
            </button>
          )}
        </div>
      )}
      <span aria-hidden="true" className="pointer-events-none absolute -inset-x-1/4 inset-y-[5%] rounded-full max-lg:hidden bg-[radial-gradient(closest-side,rgb(255_103_30/0.2),transparent)]" />
      <div className="guy-all absolute inset-0">
        <img src="/mascot/v2/body.webp" alt="" draggable={false} className={`pointer-events-none ${art}`} />
        <span data-zone="torso" className={`${zone} left-[23%] top-[20%] h-[26%] w-[54%]`} />
        <span data-zone="legs" className={`${zone} left-[8%] top-[46%] h-[54%] w-[84%]`} />
        <span data-zone="knee" className={`${zone} left-[16%] top-[63%] h-[12%] w-[32%]`} />
        <span data-zone="knee" className={`${zone} left-[52%] top-[63%] h-[12%] w-[32%]`} />
        <div className="guy-arm-l absolute inset-0 pointer-events-none">
          <img src="/mascot/v2/arm-l.webp" alt="" draggable={false} className={art} />
          <span data-zone="arm" className={`${zone} pointer-events-auto left-[7%] top-[36%] h-[20%] w-[20%]`} />
        </div>
        <div className="guy-arm-r absolute inset-0 pointer-events-none">
          <img src="/mascot/v2/arm-r.webp" alt="" draggable={false} className={art} />
          <span data-zone="arm" className={`${zone} pointer-events-auto left-[73%] top-[36%] h-[20%] w-[20%]`} />
        </div>
        <div className="guy-head absolute inset-0 pointer-events-none">
          {/* opacity, not visibility: Chrome counts every face shown by visibility as a new largest paint (LCP) */}
          {(["neutral", "angry", "wink", "shout"] as Face[]).map((f) => (
            <img key={f} src={`/mascot/v2/head-${f}.webp`} alt="" draggable={false} className={`${art} ${f === face ? "" : "opacity-0"}`} />
          ))}
          <span className="guy-cheek absolute left-[56%] top-[13.2%] h-[2.2%] w-[11%] rounded-full bg-[#ff4d5a] blur-[3px]" />
          <span data-zone="hair" className={`${zone} pointer-events-auto left-[28%] top-[3%] h-[6%] w-[44%]`} />
          <span data-zone="face" className={`${zone} pointer-events-auto left-[33%] top-[9%] h-[11%] w-[34%]`} />
          {/* Santa hat, drawn flat to match the sheet */}
          <svg viewBox="0 0 300 860" className="guy-hat absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <image href="/mascot/v2/hat-shadow.webp" x="70" y="-29" width="200" height="150" />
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
  );
  // Stands on the stats strip under the hero stage (sized in index.css, .guy-slot).
  return <div className="guy-slot">{guy}</div>;
}
