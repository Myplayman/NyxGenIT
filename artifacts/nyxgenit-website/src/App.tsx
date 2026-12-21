import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { lazy, Suspense, useEffect, useState } from "react";
import { HelmetProvider } from "react-helmet-async";
import { Analytics } from "@/components/shared/Analytics";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { WhatsAppWidget } from "@/components/shared/WhatsAppWidget";
import { Cursor } from "@/components/shared/Cursor";
import { scrollToId, scrollToTop, startSmoothScroll } from "@/lib/motion";

import Home from "@/pages/Home";
const NotFound = lazy(() => import("@/pages/not-found"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const CatalogServicePage = lazy(() => import("@/pages/CatalogServicePage"));
const IndustryPage = lazy(() => import("@/pages/IndustryPage"));
const IndustriesPage = lazy(() => import("@/pages/IndustriesPage"));
const MarketPage = lazy(() => import("@/pages/MarketPage"));
const LocationPage = lazy(() => import("@/pages/LocationPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const SeoAuditPage = lazy(() => import("@/pages/SeoAuditPage"));
const DigitalMarketingPage = lazy(() => import("@/pages/services/DigitalMarketingPage"));
const WebSoftwarePage = lazy(() => import("@/pages/services/WebSoftwarePage"));
const HubspotCrmPage = lazy(() => import("@/pages/services/HubspotCrmPage"));
const AiIntegrationPage = lazy(() => import("@/pages/services/AiIntegrationPage"));
const LeadClosingPage = lazy(() => import("@/pages/services/LeadClosingPage"));
const CustomerSupportPage = lazy(() => import("@/pages/services/CustomerSupportPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));
const RefundPolicyPage = lazy(() => import("@/pages/RefundPolicyPage"));
const CookiePolicyPage = lazy(() => import("@/pages/CookiePolicyPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const TechStackPage = lazy(() => import("@/pages/TechStackPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogArticlePage = lazy(() => import("@/pages/BlogArticlePage"));
const CaseStudiesPage = lazy(() => import("@/pages/CaseStudiesPage"));
const CaseStudyReportPage = lazy(() => import("@/pages/CaseStudyReportPage"));
// Google Ads studies moved behind the case study gate; old links keep working.
const MOVED_WORK: Record<string, string> = {
  "meal-delivery-google-ads": "food-delivery",
  "hvac-contractor-google-ads": "hvac-services",
  "childcare-centre-google-ads": "early-learning",
  "chiropractic-clinic-google-ads": "chiropractic-wellness",
  "heating-cooling-google-ads": "energy-services",
  "pool-construction-google-ads": "pool-solar-services",
  "pest-control-google-ads": "pest-management",
};

/** Shown while a page chunk downloads. Same spinning favicon as the boot screen. */
function PageLoader() {
  return (
    <div className="fixed inset-0 z-[140] flex flex-col items-center justify-center gap-5 bg-[#0b0b0f]" role="status" aria-label="Loading">
      <img src="/loader-icon.webp" width={40} height={40} alt="" className="nyx-spin rounded-full" />
      <span className="nyx-label nyx-muted">Loading</span>
    </div>
  );
}

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return scrollToTop();
    // Deep link such as /#team: wait for the page to render, then jump to the section.
    let tries = 0;
    const t = window.setInterval(() => {
      if (scrollToId(decodeURIComponent(id), true) || ++tries > 20) {
        window.clearInterval(t);
        // Keep the address clean: the jump is done, so drop "#team" and the like from the URL.
        window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      }
    }, 100);
    return () => window.clearInterval(t);
  }, [location]);
  useEffect(() => startSmoothScroll(), []);
  return null;
}

/** Route switch. Each page fades in (CSS `.nyx-page`); no curtain, no transform on the wrapper. */
function AnimatedRoutes() {
  const [location] = useLocation();
  // Not the first page: the boot screen already covers it, and Chrome never counts content that
  // starts at opacity 0 for LCP, so a fade there would hide the page from its speed score.
  const [first] = useState(location);
  return (
    <div key={location} className={location === first ? undefined : "nyx-page"}>
          <Suspense fallback={<PageLoader />}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={ServicesPage} />
            <Route path="/digital-marketing" component={DigitalMarketingPage} />
            <Route path="/web-software" component={WebSoftwarePage} />
            <Route path="/hubspot-crm" component={HubspotCrmPage} />
            <Route path="/ai-integration" component={AiIntegrationPage} />
            <Route path="/lead-closing" component={LeadClosingPage} />
            <Route path="/customer-support" component={CustomerSupportPage} />
            {/* Legacy redirects — keep old URLs working for any existing backlinks */}
            <Route path="/services/digital-marketing"><Redirect to="/digital-marketing" /></Route>
            <Route path="/services/web-software"><Redirect to="/web-software" /></Route>
            <Route path="/services/hubspot-crm"><Redirect to="/hubspot-crm" /></Route>
            <Route path="/services/ai-integration"><Redirect to="/ai-integration" /></Route>
            <Route path="/services/lead-closing"><Redirect to="/lead-closing" /></Route>
            <Route path="/services/customer-support"><Redirect to="/customer-support" /></Route>
            <Route path="/services/:slug" component={CatalogServicePage} />
            <Route path="/industries" component={IndustriesPage} />
            <Route path="/industries/:slug" component={IndustryPage} />
            <Route path="/markets/:slug" component={MarketPage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/tech-stack" component={TechStackPage} />
            <Route path="/blog" component={BlogPage} />
            <Route path="/blog/:slug" component={BlogArticlePage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/work"><Redirect to="/case-studies" replace /></Route>
            {Object.entries(MOVED_WORK).map(([from, to]) => (
              <Route key={from} path={`/work/${from}`}><Redirect to={`/case-studies/${to}`} replace /></Route>
            ))}
            <Route path="/work/:slug">{(p) => <Redirect to={`/case-studies/${p.slug}`} replace />}</Route>
            <Route path="/case-studies" component={CaseStudiesPage} />
            <Route path="/case-studies/:slug" component={CaseStudyReportPage} />
            <Route path="/seo-audit" component={SeoAuditPage} />
            <Route path="/privacy-policy" component={PrivacyPolicyPage} />
            <Route path="/terms-of-service" component={TermsPage} />
            <Route path="/refund-policy" component={RefundPolicyPage} />
            <Route path="/cookie-policy" component={CookiePolicyPage} />
            {/* One page per footer location phrase, e.g. /seo-agency-in-panchkula; unknown slugs fall through to its 404. */}
            <Route path="/:slug" component={LocationPage} />
            <Route component={NotFound} />
          </Switch>
          <PageDrawn />
          </Suspense>
    </div>
  );
}

const BookingPopup = lazy(() => import("@/components/shared/BookingPopup").then((m) => ({ default: m.BookingPopup })));
const SeoAuditPopup = lazy(() => import("@/components/shared/SeoAuditPopup").then((m) => ({ default: m.SeoAuditPopup })));
const LeavingSoon = lazy(() => import("@/components/shared/LeavingSoon").then((m) => ({ default: m.LeavingSoon })));

/** Popups load on demand, so they cost nothing until someone opens one. */
function PopupHost() {
  const [booking, setBooking] = useState({ mounted: false, open: false });
  const [seo, setSeo] = useState({ mounted: false, open: false, n: 0 });
  const [, setLocation] = useLocation();
  useEffect(() => {
    // Phones get the SEO audit on its own page instead of a cramped popup.
    const phone = () => window.matchMedia("(max-width: 767px)").matches;
    const b = () => setBooking({ mounted: true, open: true });
    const s = () => {
      if (!phone()) return setSeo((x) => ({ mounted: true, open: true, n: x.n + 1 }));
      if (window.location.pathname === "/seo-audit") document.querySelector<HTMLInputElement>("main input[inputmode=url]")?.focus();
      else setLocation("/seo-audit");
    };
    window.addEventListener("nyx:open-booking", b);
    window.addEventListener("nyx:open-seo-audit", s);
    return () => {
      window.removeEventListener("nyx:open-booking", b);
      window.removeEventListener("nyx:open-seo-audit", s);
    };
  }, [setLocation]);
  return (
    <Suspense fallback={null}>
      {booking.mounted && <BookingPopup open={booking.open} onClose={() => setBooking((x) => ({ ...x, open: false }))} />}
      {/* key: each opening starts a fresh audit (closing clears the last report) */}
      {seo.mounted && <SeoAuditPopup key={seo.n} open={seo.open} onClose={() => setSeo((x) => ({ ...x, open: false }))} />}
      <LeavingSoon />
    </Suspense>
  );
}

/** Tells main.tsx the page is on screen (inside Suspense, so it waits for lazy pages too): Safari then fetches its pictures. */
function PageDrawn() {
  useEffect(() => void window.dispatchEvent(new Event("nyx:drawn")), []);
  return null;
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Analytics />
          <ScrollToTop />
          <WhatsAppWidget />
          <CookieBanner />
          <Cursor />
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-[#faf7f2] focus:text-black focus:rounded-full focus:px-4 focus:py-3 focus:font-medium">
            Skip to content
          </a>
          <PopupHost />
          <AnimatedRoutes />
        </WouterRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
