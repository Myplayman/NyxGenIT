import { SplitReveal } from "@/components/nyx/Type";
import { REELS } from "./WorkReel";

/** Client videos: the Money Skills Washington testimonial (supplied, captions burned in) and the short story from nyxgenit.com. */
const VIDEOS = [
  {
    src: "/videos/money-skills-washington.mp4",
    poster: "/videos/money-skills-washington.jpg",
    w: 1280,
    h: 720,
    name: "Bryan Knutson, CFP®",
    role: "Founder, Money Skills Washington",
  },
  { src: "/videos/testimonial.mp4", poster: "/videos/testimonial.jpg", w: 608, h: 1081, name: "Client story", role: "9 seconds" },
];

/**
 * Client videos with native controls; nothing downloads until play. On wider
 * screens the columns are sized by each video's aspect ratio (16:9 and 9:16)
 * so both frames share one height.
 */
export function ClientStory() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0f] py-16 text-[#faf7f2] md:py-24" aria-labelledby="story-title">
      <div className="nyx-wrap">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="nyx-label" data-reveal="up">
              On camera
            </p>
            <SplitReveal id="story-title" className="nyx-display-md mt-5" lines={["Hear it", { text: "from them.", className: "text-white/60" }]} />
          </div>
          <p className="nyx-lede nyx-muted col-span-12 max-w-[30rem] lg:col-span-5" data-reveal="up">
            Short client stories, straight from the people we work with. Press play, sound on.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-[1.778fr_0.5624fr] md:gap-6">
          {VIDEOS.map((v, i) => (
            <figure key={v.src} className={i ? "mx-auto w-full max-w-[22rem] md:max-w-none" : ""} data-reveal="up">
              <video
                src={v.src}
                poster={v.poster}
                width={v.w}
                height={v.h}
                controls
                playsInline
                preload="none"
                aria-label={`${v.name}, ${v.role}`}
                className="block h-auto w-full rounded-[var(--radius-xl)] bg-black"
              />
              <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-bold">{v.name}</span>
                <span className="text-[0.875rem] text-white/60">{v.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Client reels we produced (same files as the work reel). */}
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-16 md:grid-cols-3 md:gap-x-6 lg:grid-cols-6">
          {REELS.map((r) => (
            <li key={r.slug} data-reveal="up">
              <video
                src={`/videos/work/${r.slug}.mp4`}
                poster={`/videos/work/${r.slug}.jpg`}
                controls
                playsInline
                preload="none"
                aria-label={`${r.name}, ${r.tags.join(", ")}`}
                className="block aspect-[9/16] w-full rounded-[var(--radius-xl)] bg-black object-contain"
              />
              <p className="mt-4 font-bold">{r.name}</p>
              <p className="mt-1 text-[0.875rem] text-white/60">{r.tags.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
