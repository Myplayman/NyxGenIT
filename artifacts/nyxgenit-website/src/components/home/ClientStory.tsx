import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Play } from "lucide-react";
import { SplitReveal } from "@/components/nyx/Type";
import { findCaseStudy } from "@/lib/work";

const cs = findCaseStudy("money-skills-washington-website")!;
const video = cs.video!;
const quote = cs.quote!;

/**
 * The client testimonial: one large video and the client's own words beside it.
 * The poster loads lazily and the video only downloads once someone presses play.
 */
export function ClientStory() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="relative overflow-hidden py-16 text-[#faf7f2] md:py-24" aria-labelledby="story-title">
      <div className="nyx-wrap">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="nyx-label">On camera</p>
            <SplitReveal id="story-title" className="nyx-display-md mt-5" lines={["Hear it", { text: "from them.", className: "text-white/60" }]} />
          </div>
          <p className="nyx-lede nyx-muted col-span-12 max-w-[30rem] lg:col-span-5">A client in his own words. Press play, sound on.</p>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-6 md:mt-16">
          <div className="relative col-span-12 aspect-video overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-[#121218] lg:col-span-8">
            {playing ? (
              <video
                ref={(v) => v?.focus()}
                src={video.src}
                controls
                autoPlay
                playsInline
                title={video.title}
                className="absolute inset-0 h-full w-full bg-black object-contain"
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${video.title}`} className="group absolute inset-0 block focus-visible:outline-none">
                <img src={video.poster} alt="" width={video.width} height={video.height} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
                <span
                  className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--orange)] text-black shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-white md:h-24 md:w-24"
                  aria-hidden="true"
                >
                  <Play className="ml-1 h-8 w-8 fill-current md:h-9 md:w-9" />
                </span>
                <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.12em] backdrop-blur-sm" aria-hidden="true">
                  1 min · Sound on
                </span>
              </button>
            )}
          </div>

          <figure className="@container col-span-12 flex flex-col justify-between gap-10 rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.04] p-7 md:p-9 lg:col-span-4">
            <div>
              <span className="block font-display text-[4.5rem] leading-[0.6] text-[var(--orange)]" aria-hidden="true">&ldquo;</span>
              {/* Sized to the panel, not the viewport, so the longest word ("recommend") always fits. */}
              <blockquote className="mt-6 font-display text-[clamp(1.5rem,8cqi,2.6rem)] font-extrabold uppercase leading-[1.02]">{quote.text}</blockquote>
            </div>
            <div>
              <figcaption className="border-t border-white/15 pt-5">
                <span className="block font-bold">{quote.name}</span>
                <span className="mt-1 block text-[0.9375rem] text-white/65">{quote.role}</span>
              </figcaption>
              <Link href={`/work/${cs.slug}`} className="group mt-6 inline-flex min-h-11 items-center gap-1.5 font-bold text-[var(--orange)]">
                <span className="nyx-ulink">Read the case study</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
