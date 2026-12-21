import { Link } from "wouter";
import type { ReactNode } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { BrandLockup } from "@/components/shared/BrandLockup";
import { openCookieSettings } from "@/components/shared/CookieBanner";
import { SERVICES, CONTACT } from "@/lib/brand";
import { ALL_SERVICES, INDUSTRIES, IMPORTANT_SLUGS, findService } from "@/lib/catalog";
import { LOCATION_PAGES, TARGET_LOCATIONS, US_LOCATIONS } from "@/lib/locations";
import { SplitReveal } from "@/components/nyx/Type";

const important = IMPORTANT_SLUGS.map(findService).filter((x): x is NonNullable<typeof x> => Boolean(x));
const allServices = [...ALL_SERVICES].sort((a, b) => a.name.localeCompare(b.name));

const studio = [
  { href: "/about", label: "About Nyxgen IT" },
  { href: "/tech-stack", label: "Tech stack" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-of-service", label: "Terms of service" },
  { href: "/refund-policy", label: "Refund policy" },
  { href: "/cookie-policy", label: "Cookie policy" },
];

function Col({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="nyx-label nyx-muted mb-4">{title}</p>
      {children}
    </div>
  );
}

/** A long link list folded into a native dropdown (keyboard and screen-reader friendly, no JS). */
function Drop({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  return (
    <details className="group border-b border-white/10">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
        <span className="nyx-label">
          {title} <span className="nyx-muted">({count})</span>
        </span>
        <ChevronDown className="h-5 w-5 text-foreground/60 transition-transform duration-300 group-open:rotate-180 group-hover:text-[var(--orange)]" aria-hidden="true" />
      </summary>
      <nav aria-label={title} className="nyx-drop pb-8 pt-1">
        {children}
      </nav>
    </details>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-black text-foreground border-t border-white/10">
      <div className="nyx-wrap pt-20 md:pt-28 pb-24 md:pb-28">
        {/* Closing statement */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
          <div className="col-span-12 lg:col-span-8">
            <p className="nyx-label nyx-muted mb-6">Start a project</p>
            <SplitReveal
              as="p"
              className="nyx-display-lg max-w-[13ch]"
              lines={["Have a problem", { text: "worth solving?", className: "text-foreground/60" }]}
            />
            <a
              href={`mailto:${CONTACT.email}`}
              className="group mt-8 inline-flex items-center gap-3 font-display font-medium text-[clamp(1.25rem,2.4vw,2rem)] tracking-[-0.03em]"
            >
              <span className="nyx-ulink">{CONTACT.email}</span>
              <ArrowUpRight className="h-[0.9em] w-[0.9em] text-[var(--orange)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
            </a>
          </div>
          <dl className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-x-6 gap-y-6 text-[0.9375rem]">
            {[
              { k: "India", v: CONTACT.phoneIndia.display, href: CONTACT.phoneIndia.href },
              { k: "United States", v: CONTACT.phoneUS.display, href: CONTACT.phoneUS.href },
              { k: "Sales", v: CONTACT.salesEmail, href: `mailto:${CONTACT.salesEmail}` },
              { k: "Direct", v: CONTACT.directEmail, href: `mailto:${CONTACT.directEmail}` },
            ].map((d) => (
              <div key={d.k} className={`min-w-0 ${d.href.startsWith("mailto:") ? "max-sm:col-span-2" : ""}`}>
                <dt className="nyx-label nyx-muted mb-1.5">{d.k}</dt>
                <dd className="break-words">
                  <a href={d.href} className="nyx-link">
                    {d.v}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="nyx-rule my-14 md:my-20" />

        {/* Primary columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-12">
          <div className="col-span-2 md:col-span-4">
            <Link href="/" aria-label="Nyxgen IT | home" className="inline-block">
              <BrandLockup size={36} />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed nyx-muted">
              NyxGen Transitions, trading as Nyxgen IT | digital marketing, software, CRM and AI for growing businesses.
            </p>
          </div>
          <Col title="Services" className="col-span-2 sm:col-span-1 md:col-span-4">
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="nyx-link text-foreground/80 hover:text-foreground">
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="inline-flex items-center gap-1 font-medium hover:text-[var(--orange)]">
                  All services <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </Col>
          <Col title="Studio" className="md:col-span-2">
            <ul className="space-y-2">
              {studio.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="nyx-link text-foreground/80 hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>
          <Col title="Follow" className="md:col-span-2">
            <ul className="space-y-2">
              {CONTACT.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground">
                    <span className="nyx-link">{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        </div>

        {/* Directory: important links, industries, every service and the locations we serve, folded into dropdowns (links stay in the HTML for crawlers). */}
        <div className="nyx-rule mt-16" />
        <div className="text-sm">
          <Drop title="Important links" count={important.length}>
            <ul className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-1.5">
              {important.map((it) => (
                <li key={it.slug} className="break-inside-avoid">
                  <Link href={`/services/${it.slug}`} className="nyx-link text-foreground/65 hover:text-foreground">
                    {it.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Drop>
          <Drop title="Industries" count={INDUSTRIES.length}>
            <ul className="columns-2 lg:columns-4 gap-6 space-y-1.5">
              {INDUSTRIES.map((it) => (
                <li key={it.slug} className="break-inside-avoid">
                  <Link href={`/industries/${it.slug}`} className="nyx-link text-foreground/65 hover:text-foreground">
                    {it.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Drop>
          <Drop title="Locations we serve" count={LOCATION_PAGES.length}>
            {[
              { country: "India", groups: TARGET_LOCATIONS },
              { country: "United States", groups: US_LOCATIONS.map(([state]) => state) },
            ].map(({ country, groups }) => (
            <Drop key={country} title={country} count={LOCATION_PAGES.filter((pg) => pg.country === country).length}>
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-3 lg:grid-cols-5">
              {groups.map((loc) => (
                <div key={loc}>
                  <p className="nyx-label text-foreground/80">{loc}</p>
                  <ul className="mt-2 space-y-1.5">
                    {LOCATION_PAGES.filter((pg) => pg.country === country && pg.group === loc).map((pg) => (
                      <li key={pg.slug}>
                        <Link href={`/${pg.slug}`} className="nyx-link text-foreground/60 hover:text-foreground">
                          {pg.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            </Drop>
            ))}
          </Drop>
          <Drop title="All services" count={allServices.length}>
            <ul className="columns-2 lg:columns-4 gap-6 space-y-1.5">
              {allServices.map((it) => (
                <li key={it.slug} className="break-inside-avoid">
                  <Link href={`/services/${it.slug}`} className="nyx-link text-foreground/60 hover:text-foreground">
                    {it.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Drop>
        </div>

        {/* Signature + legal */}
        <p className="mt-20 font-display font-extrabold leading-[0.8] tracking-[-0.04em] text-[clamp(2.5rem,12.5vw,12rem)] whitespace-nowrap nyx-grad-text select-none text-center" aria-hidden="true" data-reveal="up">
          NYXGEN
        </p>
        <div className="mt-8 pt-6 pb-20 border-t border-white/10 flex flex-col lg:flex-row lg:items-start justify-between gap-4 text-xs nyx-muted">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} NyxGen Transitions (trading as Nyxgen IT). All rights reserved.</p>
            <address className="not-italic">HQ: {CONTACT.address}, India · Remote worldwide.</address>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="nyx-link hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={openCookieSettings} className="nyx-link hover:text-foreground">Cookie settings</button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
