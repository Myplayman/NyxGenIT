import { useEffect, useRef, useState } from "react";
import { openBooking } from "@/lib/popups";

type Act = "wave" | "stretch" | "look" | "tap" | "slap" | "hair" | "hat" | "tickle" | "five" | "hop" | null;
type Face = "neutral" | "smile" | "shock" | "wince";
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
  face: { act: "slap", face: "wince", say: ["OW. Did you just slap me?", "Rude. I'm telling HR.", "Not the face. I'm the face of the brand."], ms: 1100 },
  hair: { act: "hair", face: "shock", say: ["Not the hair. That took an hour.", "Hands off, fresh cut.", "Do you know how much gel this is?"], ms: 800 },
  hat: { act: "hat", face: "shock", say: ["Careful, that's my festive hat.", "Santa lent me this. Behave.", "The hat stays on. It's Christmas."], ms: 1000 },
  torso: { act: "tickle", face: "smile", say: ["Hehe, stop, that tickles.", "Hey, eyes up here.", "Limited edition tee. Hands off."], ms: 900 },
  arm: { act: "five", face: "smile", say: ["Up top!", "Nice. Now book the call.", "Firm handshake. Respect."], ms: 1300 },
  legs: { act: "hop", face: "shock", say: ["Whoa, easy!", "Don't touch the drip.", "These cargos have feelings."], ms: 800 },
};
/** Things he does on his own, like a Sim killing time. */
const IDLE_ACTS: { act: Act; face: Face; ms: number }[] = [
  { act: "wave", face: "smile", ms: 1800 },
  { act: "stretch", face: "wince", ms: 2000 },
  { act: "look", face: "neutral", ms: 2600 },
  { act: "tap", face: "neutral", ms: 1800 },
];

const C = {
  skin: "#b8794f",
  skinShade: "#9c6240",
  hair: "#e8d6ab",
  hairShade: "#c7ad7a",
  ink: "#20160f",
  tee: "#1d1d22",
  pants: "#202026",
  pantsShade: "#18181d",
  rim: "rgb(255 255 255 / 0.14)",
  red: "#d6322b",
  redShade: "#b0231e",
  trim: "#f4f1ea",
};

/**
 * The NyxGen guy: a flat illustrated character in the hero (desktop). He idles like a
 * Sim (breathes, blinks, waves, stretches, looks around, taps his foot) and reacts to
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
    // Autonomous little actions every 5 to 9 seconds.
    let auto: ReturnType<typeof setTimeout>;
    const next = () => {
      auto = setTimeout(() => {
        if (!busy.current && !document.hidden) {
          const a = IDLE_ACTS[Math.floor(Math.random() * IDLE_ACTS.length)];
          play(a.act, a.face, a.ms);
        }
        next();
      }, 5000 + Math.random() * 4000);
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

  const touch = (e: React.MouseEvent<SVGSVGElement>) => {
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
  return (
    <div className="absolute bottom-[31%] right-[3vw] top-20 z-[1] hidden w-[min(22vw,19rem)] lg:block">
      {line && (
        <div
          role="status"
          className="reel-in absolute right-[62%] top-[2%] z-10 w-max max-w-[15rem] rounded-2xl bg-[#faf7f2] px-4 py-3 text-[0.875rem] font-semibold leading-snug text-[#0b0b0f] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)]"
          onPointerEnter={() => clearTimeout(hide.current)}
          onPointerLeave={() => cta && (hide.current = setTimeout(() => setLine(null), 1500))}
        >
          {line}
          {cta && (
            <button type="button" onClick={openBooking} className="mt-2 block rounded-full bg-[var(--orange)] px-3 py-1.5 text-[0.8125rem] font-bold text-black">
              Book a call ↗
            </button>
          )}
          <span aria-hidden="true" className="absolute -right-1.5 top-5 h-3 w-3 rotate-45 bg-[#faf7f2]" />
        </div>
      )}

      <svg
        viewBox="0 0 240 420"
        className="guy h-full w-full cursor-pointer select-none overflow-visible"
        data-act={act ?? undefined}
        data-face={face}
        onClick={touch}
        onPointerEnter={enter}
        role="img"
        aria-label="The NyxGen mascot in a Santa hat"
      >
        <defs>
          <radialGradient id="guy-glow" cx="50%" cy="45%" r="50%">
            <stop offset="0" stopColor="#ff6a1a" stopOpacity="0.22" />
            <stop offset="1" stopColor="#ff6a1a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="120" cy="200" r="150" fill="url(#guy-glow)" />
        <ellipse className="guy-shadow" cx="120" cy="410" rx="68" ry="7" fill="#000" opacity="0.55" />

        <g className="guy-all">
          {/* legs and shoes */}
          <g className="guy-legs" data-zone="legs">
            <path d="M76 254 L118 254 L116 386 L70 386 Q68 320 76 254 Z" fill={C.pants} stroke={C.rim} strokeWidth="1.2" />
            <path d="M122 254 L164 254 Q172 320 170 386 L124 386 Z" fill={C.pants} stroke={C.rim} strokeWidth="1.2" />
            <rect x="64" y="300" width="15" height="24" rx="3" fill={C.pantsShade} />
            <rect x="161" y="300" width="15" height="24" rx="3" fill={C.pantsShade} />
            <path d="M86 330 Q96 340 92 360 M150 326 Q142 342 148 362 M100 280 Q104 300 100 316" stroke="#2a2a31" strokeWidth="2" fill="none" strokeLinecap="round" />
            <g className="guy-shoe-l">
              <path d="M62 382 L118 382 L120 398 L62 398 Q58 390 62 382 Z" fill="#141417" />
              <rect x="58" y="396" width="64" height="9" rx="4.5" fill={C.trim} />
              <path d="M76 386 L92 390" stroke={C.trim} strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <g>
              <path d="M122 382 L178 382 Q182 390 178 398 L120 398 Z" fill="#141417" />
              <rect x="118" y="396" width="64" height="9" rx="4.5" fill={C.trim} />
              <path d="M148 390 L164 386" stroke={C.trim} strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>

          {/* torso: tee, logo, waistband, drawstring */}
          <g className="guy-torso" data-zone="torso">
            <rect x="74" y="244" width="92" height="14" rx="3" fill={C.pantsShade} />
            <path d="M70 152 Q120 138 170 152 L192 198 L170 206 L166 194 L166 250 L74 250 L74 194 L70 206 L48 198 Z" fill={C.tee} stroke={C.rim} strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M104 147 Q120 160 136 147" stroke="#2c2c33" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M120 162 L124 178 L140 182 L124 186 L120 204 L116 186 L100 182 L116 178 Z" fill="#4a4a52" />
            <text x="120" y="188" textAnchor="middle" fontSize="15" fontWeight="800" fill={C.trim} letterSpacing="0.5" style={{ fontFamily: "var(--app-font-display)" }}>
              NYXGEN
            </text>
            <path d="M84 226 Q96 232 110 228 M132 230 Q146 234 156 226" stroke="#26262c" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M112 256 Q110 280 104 304" stroke="#dcd8cf" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M118 256 Q119 270 116 284" stroke="#dcd8cf" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>

          {/* arms: they hang from the sleeve ends */}
          <g className="guy-arm-l" data-zone="arm">
            <rect x="52" y="196" width="18" height="56" rx="9" fill={C.skin} />
            <rect x="52" y="196" width="7" height="56" rx="3.5" fill={C.skinShade} opacity="0.5" />
            <circle cx="61" cy="258" r="11" fill={C.skin} />
            <path d="M54 262 Q61 266 68 262" stroke={C.skinShade} strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
          <g className="guy-arm-r" data-zone="arm">
            <rect x="170" y="196" width="18" height="56" rx="9" fill={C.skin} />
            <rect x="181" y="196" width="7" height="56" rx="3.5" fill={C.skinShade} opacity="0.5" />
            <circle cx="179" cy="258" r="11" fill={C.skin} />
            <path d="M172 262 Q179 266 186 262" stroke={C.skinShade} strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>

          {/* head */}
          <g className="guy-head">
            <rect x="108" y="126" width="24" height="26" rx="6" fill={C.skinShade} />
            <ellipse cx="86" cy="100" rx="7" ry="10" fill={C.skinShade} />
            <ellipse cx="154" cy="100" rx="7" ry="10" fill={C.skinShade} />
            <rect x="82" y="108" width="4" height="4" rx="1" fill={C.trim} />
            <rect x="154" y="108" width="4" height="4" rx="1" fill={C.trim} />
            <path data-zone="face" d="M87 80 Q87 60 120 58 Q153 60 153 80 L153 106 Q151 127 133 135 Q120 140 107 135 Q89 127 87 106 Z" fill={C.skin} />
            <path d="M153 94 L153 106 Q151 127 133 135 Q143 122 147 104 Z" fill={C.skinShade} opacity="0.55" pointerEvents="none" />
            <ellipse className="guy-cheek" cx="140" cy="114" rx="9" ry="6" fill="#e5484d" pointerEvents="none" />
            <g pointerEvents="none">
              <path d="M99 85 L114 88" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
              <path d="M126 88 L141 85" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
              <g className="guy-eyes">
                <ellipse cx="107" cy="98" rx="3.6" ry="4.4" fill={C.ink} />
                <ellipse cx="133" cy="98" rx="3.6" ry="4.4" fill={C.ink} />
                <circle cx="108.3" cy="96.6" r="1.1" fill="#fff" />
                <circle cx="134.3" cy="96.6" r="1.1" fill="#fff" />
              </g>
              <g className="guy-eyes-shut">
                <path d="M102 99 Q107 102 112 99 M128 99 Q133 102 138 99" stroke={C.ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </g>
              <path d="M120 101 L117 112 Q120 114 124 112" stroke={C.skinShade} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path className="guy-mouth-neutral" d="M112 122 Q120 124 128 122" stroke="#5e3324" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path className="guy-mouth-smile" d="M110 119 Q120 130 130 119 Z" fill="#5e3324" />
              <ellipse className="guy-mouth-shock" cx="120" cy="123" rx="4.5" ry="5.5" fill="#5e3324" />
              <path className="guy-mouth-wince" d="M110 124 L115 121 L120 124 L125 121 L130 124" stroke="#5e3324" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <path
              data-zone="hair"
              d="M84 88 L82 64 Q120 40 158 64 L156 88 L151 74 L146 84 L140 70 L132 80 L125 68 L117 80 L109 68 L101 82 L94 70 L89 84 Z"
              fill={C.hair}
            />
            <path d="M101 82 L104 72 L109 68 Z M125 68 L128 76 L132 80 Z M146 84 L147 74 L151 74 Z" fill={C.hairShade} pointerEvents="none" />
            <g className="guy-hat" data-zone="hat">
              <path d="M84 58 C92 24 128 6 158 14 C176 20 190 42 192 70 L178 68 C176 52 168 40 156 36 C158 46 158 52 158 58 Z" fill={C.red} />
              <path d="M156 36 C168 40 176 52 178 68 L186 69 C184 52 176 38 162 31 Z" fill={C.redShade} />
              <rect x="78" y="50" width="86" height="17" rx="8.5" fill={C.trim} />
              <circle cx="186" cy="74" r="10" fill={C.trim} />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
