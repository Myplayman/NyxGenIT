import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/brand";

/** Calendly scheduler, shown in its native white theme. */
export function calendlyUrl(): string {
  const host = typeof window !== "undefined" ? window.location.hostname : "nyxgenit.com";
  const params = new URLSearchParams({
    embed_domain: host,
    embed_type: "Inline",
    hide_gdpr_banner: "1",
  });
  return `${CONTACT.calendly}?${params.toString()}`;
}

export function CalendlyEmbed({ height = 720, className = "" }: { height?: number; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="relative" style={{ minHeight: height }}>
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="nyx-label nyx-muted">Loading calendar…</span>
          </div>
        )}
        <iframe
          title="Book a 30-minute strategy call with Nyxgen IT"
          src={calendlyUrl()}
          width="100%"
          height={height}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="relative block w-full border-0 bg-white"
          style={{ height, opacity: loaded ? 1 : 0, transition: "opacity .5s ease" }}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-white/10 text-[0.9375rem]">
        <span className="nyx-muted">30 minutes · free · no obligation</span>
        <a
          href={CONTACT.calendly}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-11 items-center gap-1.5 font-medium"
        >
          <span className="nyx-link">Open in a new tab</span> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
