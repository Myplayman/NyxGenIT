import { CONTACT, REVIEWS } from "./brand"; // relative: vite.config.ts imports this file, and the "@" alias doesn't exist there

export const SITE_URL = "https://nyxgenit.com";
export const SITE_NAME = "Nyxgen IT";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph.jpg?v=3`;
export const DEFAULT_DESCRIPTION =
  "Digital marketing, custom web and software development, CRM implementation and AI automation from a dedicated team for all services. Based in India, serving clients in the US and worldwide.";

export function canonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}

export function formatPageTitle(title: string): string {
  return /nyxgen\s*it/i.test(title) ? title : `${title} | ${SITE_NAME}`;
}

/**
 * Business details below are the ones shown on the Contact page and footer.
 * Do not add ratings, reviews or awards here unless they are published and verifiable.
 */
export const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Nyxgen IT",
  legalName: "NyxGen Transitions",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  image: DEFAULT_OG_IMAGE,
  description: DEFAULT_DESCRIPTION,
  foundingDate: "2021",
  email: CONTACT.email,
  telephone: "+91-7009956389",
  sameAs: CONTACT.social.map((s) => s.href),
  hasMap: REVIEWS.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: "E-259, Phase 8B, Industrial Area, Sector 74",
    addressLocality: "Sahibzada Ajit Singh Nagar",
    addressRegion: "Punjab",
    postalCode: "140307",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: CONTACT.email,
      telephone: "+91-7009956389",
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["en"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.salesEmail,
      telephone: "+1-7073546709",
      areaServed: ["US", "Worldwide"],
      availableLanguage: ["en"],
    },
  ],
};

export const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** Human-readable names for breadcrumb trails. */
const CRUMB_NAMES: Record<string, string> = {
  "/services": "Services",
  "/digital-marketing": "Digital Marketing",
  "/web-software": "Web & Software Development",
  "/hubspot-crm": "HubSpot, Salesforce & Marketo",
  "/ai-integration": "AI Integration",
  "/lead-closing": "Lead Closing",
  "/customer-support": "Customer Support",
  "/about": "About",
  "/tech-stack": "Tech Stack",
  "/blog": "Blog",
  "/contact": "Contact",
  "/work": "Our Work",
  "/seo-audit": "Free SEO Audit",
  "/privacy-policy": "Privacy Policy",
  "/terms-of-service": "Terms of Service",
  "/refund-policy": "Refund Policy",
  "/cookie-policy": "Cookie Policy",
};
const SERVICE_PATHS = ["/digital-marketing", "/web-software", "/hubspot-crm", "/ai-integration", "/lead-closing", "/customer-support"];

/** BreadcrumbList for a path. Service pages sit under /services; blog posts under /blog; case studies under /work. */
export function breadcrumbJsonLd(path: string, currentName?: string) {
  const trail: { name: string; path: string }[] = [{ name: "Home", path: "/" }];
  if (SERVICE_PATHS.includes(path)) trail.push({ name: "Services", path: "/services" });
  if (path.startsWith("/blog/")) trail.push({ name: "Blog", path: "/blog" });
  if (path.startsWith("/work/")) trail.push({ name: "Our Work", path: "/work" });
  trail.push({ name: currentName ?? CRUMB_NAMES[path] ?? path, path });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: canonicalUrl(t.path),
    })),
  };
}

/** WebPage (or a subtype such as AboutPage / ContactPage) for a route. */
export function webPageJsonLd(opts: { path: string; name: string; description: string; type?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${canonicalUrl(opts.path)}#webpage`,
    url: canonicalUrl(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType ?? opts.name,
    description: opts.description,
    url: canonicalUrl(opts.path),
    provider: { "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    areaServed: "Worldwide",
  };
}
