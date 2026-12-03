import { Link, useLocation } from "wouter";
import { openBooking, openSeoAudit } from "@/lib/popups";
import { ArrowUpRight } from "lucide-react";
import React, { useState, useEffect, useRef, type ReactNode } from "react";
import { BrandLockup } from "@/components/shared/BrandLockup";
import { Button } from "@/components/ui/button";
import { SERVICES, CONTACT } from "@/lib/brand";
import { CATEGORIES, INDUSTRIES } from "@/lib/catalog";
import { scrollToId } from "@/lib/motion";

type MenuKey = "services" | "about" | null;

const aboutLinks = [
  { href: "/about", label: "About Nyxgen IT", desc: "Story, values, certifications" },
  { href: "/tech-stack", label: "Tech stack", desc: "The platforms and tools we use" },
];

const MEGA_GROUPS = [
  ...CATEGORIES.map((c) => ({ key: c.key, label: c.label, hub: c.hub, base: "/services", items: c.items })),
  { key: "industries", label: "Industries", hub: { href: "/industries", label: "All industries" }, base: "/industries", items: INDUSTRIES },
];
const MEGA_MAX = 21;

/**
 * Floating pill nav. Transparent over the hero, liquid glass once the page
 * scrolls, and always on screen. Desktop
 * menus open on hover or click and close on Escape / outside click; on small
 * screens a full-screen index replaces them. "Our Team" scrolls to #team on
 * the home page (or opens /#team) and is active while that section is in view.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [teamInView, setTeamInView] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location]);

  // Glass after the first bit of scroll; the bar itself never hides.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // "Our Team" is active while the team section is on screen (home page only).
  useEffect(() => {
    setTeamInView(false);
    if (location !== "/") return;
    let io: IntersectionObserver | undefined;
    const t = window.setTimeout(() => {
      const el = document.getElementById("team");
      if (!el) return;
      io = new IntersectionObserver(([e]) => setTeamInView(e.isIntersecting), { rootMargin: "-40% 0px -45% 0px" });
      io.observe(el);
    }, 300);
    return () => {
      window.clearTimeout(t);
      io?.disconnect();
    };
  }, [location]);

  const goTeam = (e: React.MouseEvent) => {
    setMobileOpen(false);
    if (location === "/" && scrollToId("team")) {
      e.preventDefault();
      window.history.replaceState(null, "", "/#team");
    }
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const openWithIntent = (key: MenuKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const closeWithIntent = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const isActive = (key: string) => {
    if (key === "services")
      return location === "/services" || location.startsWith("/services/") || location.startsWith("/industries") || SERVICES.some((s) => location.startsWith(s.href));
    if (key === "about") return location.startsWith("/about") || location.startsWith("/tech-stack");
    if (key === "team") return teamInView;
    return location.startsWith(`/${key}`);
  };

  const items: { key: string; label: string; menu?: MenuKey; href?: string; action?: () => void }[] = [
    { key: "services", label: "Services", menu: "services" },
    { key: "about", label: "About", menu: "about" },
    { key: "blog", label: "Blog", href: "/blog" },
    { key: "seo-audit", label: "Free SEO audit", action: openSeoAudit },
    { key: "team", label: "Our Team", href: "/#team" },
    { key: "contact", label: "Contact", href: "/contact" },
  ];

  const linkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1.5 h-11 px-3 text-[0.875rem] font-medium transition-colors ${
      active ? "text-foreground" : "text-foreground/70 hover:text-foreground"
    } after:absolute after:left-3 after:right-3 after:bottom-[10px] after:h-px after:bg-[var(--orange)] after:origin-left after:transition-transform after:duration-500 after:ease-[var(--ease-nyx)] ${
      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <>
      <header
        className="fixed inset-x-0 top-3 z-50 px-3 pointer-events-none"
      >
        <div ref={navRef} className="relative mx-auto w-full lg:w-fit max-w-[1100px] pointer-events-auto">
          <nav
            aria-label="Primary"
            className={`nyx-pill nyx-pill-nav flex items-center justify-between gap-2 lg:gap-4 h-[52px] pl-4 pr-1.5 ${scrolled || openMenu || mobileOpen ? "" : "is-clear"}`}
          >
            <Link href="/" className="flex items-center shrink-0 -ml-1 p-1" aria-label="Nyxgen IT | home" data-testid="img-logo">
              <BrandLockup size={24} />
            </Link>

            <ul className="hidden lg:flex items-center">
              {items.map((item) => {
                const active = isActive(item.key);
                return (
                  <li key={item.key}>
                    {item.menu ? (
                      <button
                        type="button"
                        className={linkCls(active || openMenu === item.menu)}
                        aria-expanded={openMenu === item.menu}
                        aria-controls={`menu-${item.menu}`}
                        onMouseEnter={() => openWithIntent(item.menu!)}
                        onMouseLeave={closeWithIntent}
                        onClick={() => setOpenMenu((m) => (m === item.menu ? null : item.menu!))}
                      >
                        {item.label}
                        <span className={`text-[0.8em] transition-transform duration-500 ${openMenu === item.menu ? "rotate-45" : ""}`} aria-hidden="true">
                          +
                        </span>
                      </button>
                    ) : item.action ? (
                      <button type="button" className={linkCls(false)} onClick={item.action}>
                        {item.label}
                      </button>
                    ) : item.key === "team" ? (
                      <a href="/#team" className={linkCls(active)} aria-current={active ? "location" : undefined} onClick={goTeam}>
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href!} className={linkCls(active)} aria-current={active ? "page" : undefined}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Button variant="primary" size="sm" className="hidden sm:inline-flex min-h-10 h-10 px-4 rounded-full" onClick={openBooking}>
                Book a call
                <ArrowUpRight />
              </Button>
              <button
                ref={menuBtnRef}
                type="button"
                className="lg:hidden h-10 px-3 flex items-center gap-2.5 text-[0.9375rem] font-medium"
                onClick={() => setMobileOpen((o) => !o)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? "Close" : "Menu"}
                <span className="relative block h-2.5 w-5" aria-hidden="true">
                  <span className={`absolute inset-x-0 h-px bg-current transition-transform duration-500 ${mobileOpen ? "top-1 rotate-45" : "top-0"}`} />
                  <span className={`absolute inset-x-0 h-px bg-current transition-transform duration-500 ${mobileOpen ? "top-1 -rotate-45" : "top-2"}`} />
                </span>
              </button>
            </div>
          </nav>

          {openMenu && (
            <div
              id={`menu-${openMenu}`}
              className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[min(1100px,calc(100vw-2rem))] nyx-dialog"
              style={{ animationDuration: "0.35s" }}
              onMouseEnter={() => openWithIntent(openMenu)}
              onMouseLeave={closeWithIntent}
            >
              {openMenu === "services" ? <ServicesMega onNavigate={() => setOpenMenu(null)} /> : <AboutPanel onNavigate={() => setOpenMenu(null)} />}
            </div>
          )}
        </div>
      </header>

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 bg-[#0b0b0f] lg:hidden overflow-y-auto nyx-menu" data-lenis-prevent>
          <div className="min-h-full flex flex-col nyx-wrap pt-24 pb-10">
            <MobileGroup label="Services">
              {[{ href: "/services", label: "All services" }, ...SERVICES.map((s) => ({ href: s.href, label: s.label })), { href: "/industries", label: "Industries" }].map((l) => (
                <MobileLink key={l.href} href={l.href} active={location === l.href}>
                  {l.label}
                </MobileLink>
              ))}
            </MobileGroup>
            <MobileGroup label="Studio">
              {[...aboutLinks, { href: "/blog", label: "Blog" }, { href: "/contact", label: "Contact" }].map((l) => (
                <MobileLink key={l.href} href={l.href} active={location === l.href}>
                  {l.label}
                </MobileLink>
              ))}
              <li className="border-b border-white/10">
                <a
                  href="/#team"
                  onClick={goTeam}
                  className="flex w-full items-center justify-between py-3.5 text-left font-display font-semibold text-[1.5rem] tracking-[-0.03em]"
                >
                  Our Team
                  <ArrowUpRight className="h-5 w-5 text-[var(--orange)]" aria-hidden="true" />
                </a>
              </li>
              <li className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openSeoAudit();
                  }}
                  className="flex w-full items-center justify-between py-3.5 text-left font-display font-semibold text-[1.5rem] tracking-[-0.03em]"
                >
                  Free SEO audit
                  <ArrowUpRight className="h-5 w-5 text-[var(--orange)]" aria-hidden="true" />
                </button>
              </li>
            </MobileGroup>

            <div className="mt-auto pt-8">
              <Button
                variant="primary"
                size="xl"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking();
                }}
              >
                Book a free strategy call
                <ArrowUpRight />
              </Button>
              <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm nyx-muted">
                <a href={`mailto:${CONTACT.email}`} className="nyx-link">{CONTACT.email}</a>
                <a href={CONTACT.phoneIndia.href} className="nyx-link">{CONTACT.phoneIndia.display}</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** Services mega menu: categories on the left, their services on the right. */
function ServicesMega({ onNavigate }: { onNavigate: () => void }) {
  const [active, setActive] = useState(0);
  const g = MEGA_GROUPS[active];
  const shown = g.items.slice(0, MEGA_MAX);
  return (
    <div className="nyx-pill-panel">
      <div className="grid grid-cols-12">
        <ul className="col-span-3 py-3 border-r border-white/10">
          {MEGA_GROUPS.map((x, i) => (
            <li key={x.key}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`flex w-full items-center gap-3 px-5 py-2.5 text-left text-[0.9375rem] font-medium transition-colors ${
                  i === active ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                <span className={`h-px transition-all duration-500 ${i === active ? "w-4 bg-[var(--orange)]" : "w-0 bg-transparent"}`} aria-hidden="true" />
                {x.label}
                <span className="ml-auto nyx-label tabular-nums text-foreground/40">{x.items.length}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="col-span-9 p-6 flex flex-col">
          <div key={g.key} className="nyx-page">
            <div className="flex items-baseline justify-between gap-4 mb-4">
              <div className="nyx-label nyx-muted">{g.label}</div>
              <Link href={g.hub.href} onClick={onNavigate} className="inline-flex items-center gap-1 text-sm font-medium hover:text-[var(--orange)]">
                {g.hub.label} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <ul className="grid grid-cols-3 gap-x-6">
              {shown.map((it) => (
                <li key={it.slug}>
                  <Link href={`${g.base}/${it.slug}`} onClick={onNavigate} className="block py-1.5 text-sm leading-snug text-foreground/75 hover:text-foreground">
                    {it.name}
                  </Link>
                </li>
              ))}
              {g.items.length > MEGA_MAX && (
                <li>
                  <Link href="/services#directory" onClick={onNavigate} className="inline-flex items-center gap-1 py-1.5 text-sm font-medium text-[var(--orange)]">
                    View all {g.items.length} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              )}
            </ul>
          </div>
          <div className="mt-auto pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link href="/services" onClick={onNavigate} className="font-medium text-foreground hover:text-[var(--orange)]">
              All services
            </Link>
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} onClick={onNavigate} className="text-foreground/65 hover:text-foreground">
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="ml-auto max-w-xl nyx-pill-panel py-2">
      <ul>
        {aboutLinks.map((l) => (
          <li key={l.href}>
            <Link href={l.href} onClick={onNavigate} className="group flex items-baseline gap-6 px-6 py-4 hover:bg-white/[0.03]">
              <span className="font-display font-semibold text-[1.375rem] tracking-[-0.03em]">{l.label}</span>
              <span className="text-sm nyx-muted">{l.desc}</span>
              <ArrowUpRight className="ml-auto h-4 w-4 self-center opacity-0 group-hover:opacity-100 transition-opacity text-[var(--orange)]" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-8">
      <div className="nyx-label nyx-muted mb-2">{label}</div>
      <ul className="border-t border-white/10">{children}</ul>
    </div>
  );
}

function MobileLink({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  return (
    <li className="border-b border-white/10">
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className="flex items-center justify-between py-3.5 font-display font-semibold text-[1.5rem] leading-tight tracking-[-0.03em]"
      >
        {children}
        {active && <span className="h-2 w-2 bg-[var(--orange)]" aria-hidden="true" />}
      </Link>
    </li>
  );
}
