interface BrandLockupProps {
  className?: string;
  /** "paper" = light-on-dark logo (default, for black surfaces); "ink" = dark-on-light logo for paper surfaces. */
  tone?: "ink" | "paper";
  size?: number;
}

/**
 * NyxGen Transitions — original logo files, used unmodified.
 * logo-dark.png is the light version for dark surfaces; logo-full.png is the
 * dark version for light surfaces.
 */
export function BrandLockup({ className = "", tone = "paper", size = 44 }: BrandLockupProps) {
  // Small sizes (nav, footer) use a 480px WebP copy of the same artwork; large
  // sizes use the original PNG.
  const base = tone === "ink" ? "/logo-full" : "/logo-dark";
  const src = size <= 90 ? `${base}.webp` : `${base}.png`;
  const ratio = tone === "ink" ? 1024 / 326 : 1024 / 381;
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img decoding="async"
        src={src}
        alt="Nyxgen IT"
        width={Math.round(size * ratio)}
        height={size}
        style={{ height: size, width: "auto" }}
        className="object-contain block"
        draggable={false}
      />
    </span>
  );
}
