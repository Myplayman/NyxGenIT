import { Marquee } from "@/components/shared/Marquee";
import { SplitReveal } from "@/components/nyx/Type";

/** NyxGen brand mockups (public/mockups, 640 and 1280 wide). */
const IMAGES = [
  { src: "/mockups/building-wall", alt: "NyxGen Media mockup: a building wall painted with Built for results, priced for growth" },
  { src: "/mockups/construction-banner", alt: "NyxGen Media mockup: a site banner reading Idea. Innovate. Grow." },
  { src: "/mockups/holographic-pouch", alt: "NyxGen Media mockup: holographic pouches printed with One partner, every need" },
  { src: "/mockups/ipad-pro", alt: "NyxGen Media mockup: a tablet showing One partner, every need" },
  { src: "/mockups/iphone-duo", alt: "NyxGen mockup: two phones in pink and yellow NyxGen branding" },
];

/** Infinite strip of NyxGen brand mockups: a CSS marquee that pauses on hover and with its button. */
export function Gallery() {
  return (
    <section className="relative overflow-hidden bg-black py-16 text-[#faf7f2] md:py-24" aria-labelledby="gallery-title">
      <div className="nyx-wrap">
        <SplitReveal id="gallery-title" className="nyx-display-md" lines={["A look inside", { text: "the studio.", className: "text-white/60" }]} />
      </div>
      <Marquee label="NyxGen brand mockups" controls duration={70} gap="gap-4 md:gap-5" className="mt-10 md:mt-14 [--mq-gap:1rem] md:[--mq-gap:1.25rem]">
        {/* Two passes so one copy is wider than a large screen; the second pass is hidden from screen readers. */}
        {[0, 1].flatMap((pass) =>
          IMAGES.map((img) => (
            <img
              key={`${img.src}-${pass}`}
              src={`${img.src}-640.webp`}
              srcSet={`${img.src}-640.webp 640w, ${img.src}.webp 1280w`}
              sizes="(min-width: 768px) 430px, 295px"
              alt={pass ? "" : img.alt}
              aria-hidden={pass ? true : undefined}
              data-repeat={pass ? true : undefined}
              width={640}
              height={478}
              loading="lazy"
              decoding="async"
              className="h-[220px] w-auto shrink-0 rounded-[var(--radius-lg)] object-cover md:h-[320px]"
            />
          )),
        )}
      </Marquee>
    </section>
  );
}
