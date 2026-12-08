import { useEffect, useRef, useState } from "react";
import { SplitReveal } from "@/components/nyx/Type";
import { REELS } from "./WorkReel";

/** Client videos: the Money Skills Washington testimonial (supplied, captions burned in) and the short story from nyxgenit.com. */
const VIDEOS = [
  {
    src: "/videos/money-skills-washington.mp4",
    poster: "/videos/money-skills-washington.jpg",
    name: "Bryan Knutson, CFP®",
    role: "Founder, Money Skills Washington",
  },
  { src: "/videos/testimonial.mp4", poster: "/videos/testimonial.jpg", name: "Client story", role: "9 seconds" },
];

/**
 * Client videos with native controls; nothing downloads until play, and the
 * preview images only once the grid is near the screen. All of them share one
 * frame size in an even grid.
 */
export function ClientStory() {
  const list = useRef<HTMLUListElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "800px 0px" });
    io.observe(list.current!);
    return () => io.disconnect();
  }, []);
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

        {/* Every video in one even grid, all in the same 9:16 frame (the landscape testimonial is letterboxed, never cropped). */}
        <ul ref={list} className="mx-auto mt-12 grid max-w-[24rem] grid-cols-2 gap-x-4 gap-y-8 sm:max-w-none sm:grid-cols-4 md:mt-16 xl:grid-cols-8">
          {[
            ...VIDEOS.map((v) => ({ key: v.src, src: v.src, poster: v.poster, name: v.name, role: v.role })),
            ...REELS.map((r) => ({
              key: r.slug,
              src: `/videos/work/${r.slug}.mp4`,
              poster: `/videos/work/${r.slug}.jpg`,
              name: r.name,
              role: r.tags.join(" · "),
            })),
          ].map((v) => (
            <li key={v.key} data-reveal="up">
              <video
                src={v.src}
                poster={near ? v.poster : undefined}
                controls
                playsInline
                preload="none"
                aria-label={`${v.name}, ${v.role}`}
                className="block aspect-[9/16] w-full rounded-[var(--radius-xl)] bg-black object-contain"
              />
              <p className="mt-3 text-[0.9375rem] font-bold leading-snug">{v.name}</p>
              <p className="mt-1 text-[0.8125rem] text-white/60">{v.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
