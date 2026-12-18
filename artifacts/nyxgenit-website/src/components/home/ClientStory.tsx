import { useState } from "react";
import { Play } from "lucide-react";
import { Dialog } from "@/components/shared/Dialog";
import { SplitReveal } from "@/components/nyx/Type";
import { REELS } from "./WorkReel";

/** The short story from nyxgenit.com, then the client reels. */
const VIDEOS = [
  { src: "/videos/testimonial.mp4", poster: "/videos/testimonial.jpg", name: "Client story", role: "9 seconds", wide: false },
  ...REELS.map((r) => ({
    src: `/videos/work/${r.slug}.mp4`,
    poster: `/videos/work/${r.slug}.jpg`,
    name: r.name,
    role: r.tags.join(" · "),
    wide: !!r.wide,
  })),
];

/**
 * Client videos as an Instagram-style grid of posters. Hovering pops a tile up;
 * clicking opens the whole video with sound, and only then does it download.
 */
export function ClientStory() {
  const [playing, setPlaying] = useState<(typeof VIDEOS)[number] | null>(null);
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

        {/* The landscape video takes two cells, so seven videos fill the grid with no gaps (4 x 2, or 2 x 4 on phones). */}
        <ul className="mt-12 grid grid-flow-dense grid-cols-2 gap-1 sm:grid-cols-4 md:mt-16">
          {VIDEOS.map((v) => (
            <li key={v.src} data-reveal="up" className={v.wide ? "col-span-2 aspect-[8/5] sm:aspect-auto" : "aspect-[4/5]"}>
              <button type="button" onClick={() => setPlaying(v)} aria-label={`Play ${v.name}, ${v.role}`} className="pop-tile">
                <img src={v.poster} alt="" loading="lazy" decoding="async" className="h-full w-full rounded-[inherit] object-cover" />
                <Play className="absolute right-3 top-3 h-5 w-5 fill-white text-white drop-shadow-[0_1px_3px_rgb(0_0_0/0.6)]" aria-hidden="true" />
                <span className="pop-tile-label">
                  <span className="block text-[0.9375rem] font-bold leading-snug">{v.name}</span>
                  <span className="mt-0.5 block text-[0.8125rem] text-white/80">{v.role}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={!!playing} onClose={() => setPlaying(null)} label={playing?.name} className={playing?.wide ? "max-w-5xl" : "max-w-[calc(88dvh*9/16)]"}>
        {playing && (
          <video
            data-autofocus
            src={playing.src}
            poster={playing.poster}
            autoPlay
            controls
            playsInline
            aria-label={`${playing.name}, ${playing.role}`}
            className={`block w-full bg-black object-contain ${playing.wide ? "aspect-video" : "aspect-[9/16]"}`}
          />
        )}
      </Dialog>
    </section>
  );
}
