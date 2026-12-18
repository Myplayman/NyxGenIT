/**
 * NyxGen IT brand constants.
 *
 * Each service line owns exactly one accent from the palette. Use these
 * instead of ad-hoc colours so the colour story stays consistent site-wide.
 */

export const PALETTE = {
  black: "#000000",
  charcoal: "#111111",
  paper: "#F4F1EA",
  // Muted brand set; the full-strength call-to-action orange lives in CSS as --orange.
  orange: "#CA653D",
  pink: "#D572A9",
  red: "#CD5F61",
  yellow: "#B49600",
  lime: "#85AE47",
} as const;

export type ServiceKey =
  | "digital-marketing"
  | "web-software"
  | "hubspot-crm"
  | "ai-integration"
  | "lead-closing"
  | "customer-support";

export interface ServiceMeta {
  key: ServiceKey;
  href: string;
  index: string;
  label: string;
  short: string;
  desc: string;
  color: string;
}

export const SERVICES: ServiceMeta[] = [
  {
    key: "digital-marketing",
    href: "/digital-marketing",
    index: "01",
    label: "Digital & Social Marketing",
    short: "Marketing",
    desc: "SEO, AEO/GEO, paid ads, social, B2B+B2C lead-gen",
    color: PALETTE.pink,
  },
  {
    key: "web-software",
    href: "/web-software",
    index: "02",
    label: "Web & Software Development",
    short: "Software",
    desc: "Custom websites, AI-led web apps & software",
    color: PALETTE.lime,
  },
  {
    key: "hubspot-crm",
    href: "/hubspot-crm",
    index: "03",
    label: "HubSpot / Salesforce / Marketo",
    short: "CRM",
    desc: "CRM implementation & automation",
    color: PALETTE.yellow,
  },
  {
    key: "ai-integration",
    href: "/ai-integration",
    index: "04",
    label: "AI Integration",
    short: "AI",
    desc: "AI agents, automation & strategy",
    color: PALETTE.red,
  },
  {
    key: "lead-closing",
    href: "/lead-closing",
    index: "05",
    label: "Lead Closing",
    short: "Lead closing",
    desc: "Outbound dialler + qualified hand-off to your sales team",
    color: PALETTE.orange,
  },
  {
    key: "customer-support",
    href: "/customer-support",
    index: "06",
    label: "Customer Support",
    short: "Support",
    desc: "Voice, email, SMS and AI agent support, 24/7",
    color: PALETTE.pink,
  },
];

/** Accent colour for a route — service pages get their service colour. */
export function accentForPath(path: string): string {
  const svc = SERVICES.find((s) => path === s.href || path.startsWith(s.href + "/"));
  return svc ? svc.color : PALETTE.orange;
}

export const CONTACT = {
  email: "info@nyxgenit.com",
  calendly: "https://calendly.com/nyxgenit/30min",
  salesEmail: "info@nyxgenit.com",
  directEmail: "shubham@nyxgenit.com",
  phoneIndia: { display: "+91 7009956389", href: "tel:+917009956389" },
  phoneUS: { display: "+1 7073546709", href: "tel:+17073546709" },
  address:
    "E-259, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 140307",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/nyxgentransitions/" },
    { label: "Facebook", href: "https://www.facebook.com/nyxgenit" },
    { label: "Instagram", href: "https://www.instagram.com/nyxgenit/" },
  ],
} as const;

/** Public review rating shown in the hero badge. */
export const REVIEWS = {
  rating: 4.8,
  outOf: 5,
  source: "Google",
  /** Google Business Profile / Maps listing. */
  url: "https://share.google/IO33aPwcQzfEaV4Uq",
} as const;

/** Ratings on review platforms, as given by NyxGen. Add a `url` when a public profile link is available. */
export const REVIEW_PLATFORMS: { name: string; rating: number; url?: string }[] = [
  { name: "Clutch", rating: 4.7 },
  { name: REVIEWS.source, rating: REVIEWS.rating, url: REVIEWS.url },
  { name: "GoodFirms", rating: 4.8 },
];

/**
 * "Brands we're trusted by" strip on the home page.
 * Only list real clients you have permission to name. To show a logo, put the
 * file in public/clients/ (SVG or transparent PNG) and set `logo`, e.g.
 * logo: "/clients/nestle.svg". Without a logo the name is set in type.
 */
export const CLIENTS: { name: string; logo?: string }[] = [
  { name: "Nestlé", logo: "/clients/nestle.svg" },
  { name: "Monster Energy", logo: "/clients/monster.webp" },
  { name: "Lay's", logo: "/clients/lays.svg" },
  { name: "Titleist", logo: "/clients/titleist.webp" },
  { name: "Callaway", logo: "/clients/callaway.webp" },
  { name: "PING", logo: "/clients/ping.webp" },
  { name: "Golfers Shot" },
  { name: "Money Skills Washington", logo: "/clients/money-skills.webp" },
  { name: "Hearsay Digital", logo: "/clients/hearsay-digital.webp" },
];
