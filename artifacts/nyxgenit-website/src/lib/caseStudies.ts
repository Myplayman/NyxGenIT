/**
 * Case studies: the PUBLIC half only. Everything here ships in the browser bundle and the crawlable page,
 * so it holds just what a visitor may see before the lead form: anonymized name, industry, period,
 * a short summary, a few verified headline figures and what the report contains.
 *
 * The full reports live on the server (artifacts/api-server/src/lib/caseStudyReports.ts) and only
 * leave it through /api/case-studies/:slug/report and /pdf after a successful unlock. Never import
 * them here. Original client PDFs stay in case-studies-source/ (gitignored). See docs/case-studies.md.
 */
import files from "./caseStudyFiles.json";
import { CASE_STUDIES, isReal, type Metric } from "./work";

export type Discipline = "ppc" | "seo" | "web" | "ai" | "sales";

/** Filters; the archive shows only the ones with at least one report. */
export const DISCIPLINES: { key: Discipline; label: string; long: string }[] = [
  { key: "ppc", label: "PPC", long: "PPC & Google Ads" },
  { key: "seo", label: "SEO", long: "SEO & local search" },
  { key: "web", label: "Web & apps", long: "Websites & apps" },
  { key: "ai", label: "AI", long: "AI integration" },
  { key: "sales", label: "Lead closing", long: "Lead closing" },
];

export interface Figure {
  value: string;
  label: string;
  /** The change the report states against the previous period, e.g. "+16.7%". */
  change?: string;
}

export interface CaseStudyCard {
  /** Public, anonymized URL slug. Never a client name. */
  slug: string;
  /** Neutral industry descriptor, the study's public name. */
  name: string;
  /** One factual line drawn from the report's figures. */
  headline: string;
  industry: string;
  disciplines: Discipline[];
  service: string;
  /** Reporting period, as the report states it. */
  period: string;
  market: string;
  /** Approved executive summary for the public preview. */
  summary: string;
  /** Verified headline figures (dashboard values) approved for the public preview. */
  figures: Figure[];
  /** What the full report holds, so the preview can say what unlocking gives. Section names only. */
  contents: string[];
  /** Cover art: a printed band colour and a line-drawn industry motif (SVG markup, viewBox 0 0 120 120). */
  cover: { band: string; motif: string; /** Cropped screenshots in public/case-studies, stacked on the cover (no identifying UI); label is the corner tag. */ shots?: { src: string; label: string }[] };
  /** Industry pages (/industries/<slug>) and service pages (path) where this study is shown. */
  pages: string[];
  review: { confidentiality: "reviewed" | "pending"; publication: "approved" | "pending"; note: string };
}

const REVIEW = {
  confidentiality: "reviewed",
  publication: "approved",
  note: "Anonymized 2026-12-10. Delivery partner gave written permission; credited to the NyxGen team (white-label).",
} as const;

const REVIEW_SEO = { ...REVIEW, note: "Anonymized 2026-12-10 from the NyxGen team's own project write-ups. Expected results left out." } as const;
const SEO_PAGES = ["/digital-marketing", "/services/seo-services", "/seo-audit"];
const PPC_PAGES = ["/digital-marketing", "/services/google-ads", "/services/ppc-management", "/services/performance-max", "/services/white-label-ppc"];

/** Line motifs, drawn in ink on the cover. Static markup authored here, never user input. */
const MOTIF = {
  bowl: '<path d="M18 60h84"/><path d="M22 60c0 23 17 38 38 38s38-15 38-38"/><path d="M46 98v6h28v-6"/><path d="M46 48c-7-7 7-12 0-21"/><path d="M60 46c-7-7 7-12 0-21"/><path d="M74 48c-7-7 7-12 0-21"/>',
  fan: '<circle cx="60" cy="60" r="42"/><circle cx="60" cy="60" r="6"/><path d="M60 54c-3-14 3-27 16-30 4 13-3 24-16 30"/><path d="M60 54c-3-14 3-27 16-30 4 13-3 24-16 30" transform="rotate(120 60 60)"/><path d="M60 54c-3-14 3-27 16-30 4 13-3 24-16 30" transform="rotate(240 60 60)"/>',
  blocks: '<rect x="18" y="68" width="34" height="34" rx="2"/><rect x="58" y="68" width="34" height="34" rx="2"/><rect x="38" y="30" width="34" height="34" rx="2" transform="rotate(-8 55 47)"/><path d="M28 78l14 14M42 78L28 92"/><circle cx="75" cy="85" r="8"/><path d="M48 40l8 16h-16z" transform="rotate(-8 55 47)"/>',
  spine: '<path d="M60 12c-8 20 8 38 0 52s-8 30 0 44"/><rect x="47" y="14" width="22" height="9" rx="4.5" transform="rotate(-6 58 18)"/><rect x="48" y="30" width="22" height="9" rx="4.5" transform="rotate(4 59 34)"/><rect x="50" y="46" width="22" height="9" rx="4.5" transform="rotate(10 61 50)"/><rect x="48" y="62" width="22" height="9" rx="4.5" transform="rotate(-4 59 66)"/><rect x="45" y="78" width="22" height="9" rx="4.5" transform="rotate(-10 56 82)"/><rect x="45" y="94" width="22" height="9" rx="4.5" transform="rotate(4 56 98)"/>',
  dial: '<circle cx="60" cy="62" r="42"/><circle cx="60" cy="62" r="28"/><path d="M60 62l14-16"/><circle cx="60" cy="62" r="3"/><path d="M28 86l-6 4M22 62h-6M28 38l-6-4M60 20v-6M92 38l6-4M98 62h6M92 86l6 4"/><path d="M56 104c-6-6 2-10 4-16 2 6 10 10 4 16"/>',
  sun: '<circle cx="82" cy="34" r="13"/><path d="M82 13v-5M82 60v-5M61 34h-5M108 34h-5M67 19l-4-4M101 53l-4-4M67 49l-4 4M101 15l-4 4"/><path d="M12 72c9-7 18-7 27 0s18 7 27 0 18-7 27 0 18 7 27 0"/><path d="M12 86c9-7 18-7 27 0s18 7 27 0 18-7 27 0 18 7 27 0"/><path d="M12 100c9-7 18-7 27 0s18 7 27 0 18-7 27 0 18 7 27 0"/>',
  graph: '<path d="M16 100h92M16 100V18"/><path d="M24 88l20-18 16 10 22-26 20-16"/><circle cx="44" cy="70" r="3"/><circle cx="60" cy="80" r="3"/><circle cx="82" cy="54" r="3"/><path d="M92 30h10v10"/>',
  pin: '<path d="M60 104S28 70 28 46a32 32 0 0 1 64 0c0 24-32 58-32 58z"/><circle cx="60" cy="46" r="12"/><path d="M20 104h80"/>',
  browser: '<rect x="14" y="22" width="92" height="70" rx="4"/><path d="M14 36h92"/><circle cx="24" cy="29" r="2"/><circle cx="32" cy="29" r="2"/><path d="M28 52h40M28 62h56M28 72h30"/><path d="M44 104h32M60 92v12"/>',
  phone: '<rect x="38" y="12" width="44" height="96" rx="8"/><path d="M54 20h12"/><circle cx="52" cy="52" r="8"/><circle cx="70" cy="64" r="8"/><path d="M58 56l6 4"/><path d="M52 92h16"/>',
  spark: '<path d="M60 14l8 26 26 8-26 8-8 26-8-26-26-8 26-8z"/><path d="M92 78l3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/><path d="M26 84l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
  funnel: '<path d="M16 20h88L70 62v32l-20 10V62z"/><path d="M30 34h60"/>',
  shield: '<path d="M60 12l38 13v29c0 27-17 45-38 54-21-9-38-27-38-54V25z"/><ellipse cx="60" cy="64" rx="10" ry="15"/><circle cx="60" cy="44" r="6"/><path d="M50 56l-12-6M50 66H36M50 76l-12 7M70 56l12-6M70 66h14M70 76l12 7M57 39l-4-7M63 39l4-7"/>',
};

/** Muted brand chart colours (lib/work CHART); neighbours on the shelf never share one. */
const BAND = { ochre: "#B49600", rose: "#CD5F61", sage: "#85AE47", magenta: "#D572A9", terracotta: "#CA653D" };

export const CASE_STUDY_CARDS: CaseStudyCard[] = [
  {
    slug: "technical-seo-wellness",
    name: "Wellness Technology Brand",
    headline: "5.7% more clicks from Google in 28 days.",
    industry: "Health & wellness",
    disciplines: ["seo"],
    service: "Technical SEO: structured data, canonicals, internal links",
    period: "28 days vs previous 28",
    market: "United States",
    summary:
      "A maker of non-invasive therapy equipment for clinics. After structured data, a canonical setup and an internal linking plan went in, Google Search clicks rose from 3K to 3.17K and impressions from 39.3K to 49.7K, with average position improving from 6.7 to 6.3.",
    figures: [
      { value: "3.17K", label: "Clicks from Google Search, 28 days", change: "+5.7%" },
      { value: "49.7K", label: "Search impressions, 28 days", change: "+26.5%" },
      { value: "6.3", label: "Average position, from 6.7" },
    ],
    contents: ["Search Console results against the previous 28 days", "The structured data and canonical work", "The internal linking plan", "The 30-day plan"],
    cover: { band: BAND.sage, motif: MOTIF.graph, shots: [{ src: "/case-studies/technical-seo-wellness-before.png", label: "before" }, { src: "/case-studies/technical-seo-wellness-after.png", label: "after" }] },
    pages: SEO_PAGES.concat("/services/technical-seo", "/industries/healthcare"),
    review: REVIEW_SEO,
  },
  {
    slug: "local-seo-service-businesses",
    name: "Three Local Service Businesses",
    headline: "Into the Google Map Pack for all three.",
    industry: "Home services, legal, spa",
    disciplines: ["seo"],
    service: "Local SEO: Google Business Profile, citations, reviews",
    period: "Project snapshot",
    market: "United States and Canada",
    summary:
      "A basement renovation contractor, a debt relief and injury law firm, and a day spa, all starting with low Google Maps visibility and few calls. After Business Profile, website, review and citation work, the profiles reached positions 2, 2 and 3 in the Map Pack, ranking for 25 tracked local keywords between them.",
    figures: [
      { value: "2nd", label: "Map Pack position, renovation contractor and law firm" },
      { value: "3rd", label: "Map Pack position, day spa" },
      { value: "25", label: "Local keywords ranking across the three" },
    ],
    contents: ["Where each business started", "Business Profile, website and review work", "Ranking local keywords by business", "Citations and listings built"],
    cover: { band: BAND.ochre, motif: MOTIF.pin },
    pages: SEO_PAGES.concat("/services/local-seo", "/industries/construction", "/industries/legal"),
    review: REVIEW_SEO,
  },
  {
    slug: "food-delivery",
    name: "Food Delivery Platform",
    headline: "613 conversions in a month, at $3.52 each.",
    industry: "Food delivery",
    disciplines: ["ppc"],
    service: "Google Ads: Search, Call ads and Performance Max",
    period: "June 2025",
    market: "Canada",
    summary:
      "A meal delivery service running search, call and Performance Max campaigns. In June, conversions rose 14% on spend that barely moved, and click-through rate nearly doubled while impressions halved.",
    figures: [
      { value: "613", label: "Conversions in the month", change: "+14.0%" },
      { value: "$3.52", label: "Cost per conversion", change: "−10.8%" },
      { value: "8.3%", label: "Click-through rate", change: "+89.6%" },
    ],
    contents: ["Account results against the previous 30 days", "Campaign and ad group breakdown", "Brand and local search findings", "Next month's plan"],
    cover: { band: BAND.ochre, motif: MOTIF.bowl, shots: [{ src: "/case-studies/food-delivery-kpis.png", label: "Dashboard" }, { src: "/case-studies/food-delivery-trends.png", label: "Over time" }] },
    pages: [...PPC_PAGES, "/industries/restaurants"],
    review: REVIEW,
  },
  {
    slug: "hvac-services",
    name: "HVAC Services Company",
    headline: "120 conversions in a month of broader testing.",
    industry: "Heating & air conditioning",
    disciplines: ["ppc"],
    service: "Google Ads: Search, Call ads, Retargeting and Performance Max",
    period: "June 2025",
    market: "United States",
    summary:
      "An HVAC contractor's account in the month new Performance Max and retargeting campaigns launched. Clicks grew more than tenfold and conversions rose 21.2%, while the three search campaigns converted between 33% and 39% of their clicks.",
    figures: [
      { value: "120", label: "Conversions in the month", change: "+21.2%" },
      { value: "3.2K", label: "Clicks", change: "+1,019%" },
      { value: "$21.27", label: "Cost per conversion, HVAC contractor campaign" },
    ],
    contents: ["Account results against the previous 30 days", "Campaign breakdown, including two new campaign types", "What the conversion-rate drop does and doesn't mean", "Next month's plan"],
    cover: { band: BAND.rose, motif: MOTIF.fan, shots: [{ src: "/case-studies/hvac-services-kpis.png", label: "Dashboard" }, { src: "/case-studies/hvac-services-trends.png", label: "Over time" }] },
    pages: [...PPC_PAGES, "/industries/hvac"],
    review: REVIEW,
  },
  {
    slug: "early-learning",
    name: "Early Learning Institution",
    headline: "51.2% more conversions, each one 25.3% cheaper.",
    industry: "Childcare & early education",
    disciplines: ["ppc"],
    service: "Google Ads: Search, Performance Max and Smart campaigns",
    period: "June 2025",
    market: "United States",
    summary:
      "A childcare centre with eight campaigns, from enrolment search to hiring. Conversions rose to 65 and cost per conversion fell to $17.29, with one Performance Max campaign bringing in half of all conversions.",
    figures: [
      { value: "65", label: "Conversions in the month", change: "+51.2%" },
      { value: "$17.29", label: "Cost per conversion", change: "−25.3%" },
      { value: "4.6%", label: "Conversion rate", change: "+43.8%" },
    ],
    contents: ["Account results against the previous 30 days", "Eight campaigns compared", "Where budget was wasted", "Next month's plan"],
    cover: { band: BAND.sage, motif: MOTIF.blocks, shots: [{ src: "/case-studies/early-learning-kpis.png", label: "Dashboard" }, { src: "/case-studies/early-learning-trends.png", label: "Over time" }] },
    pages: [...PPC_PAGES, "/industries/education"],
    review: REVIEW,
  },
  {
    slug: "chiropractic-wellness",
    name: "Chiropractic and Wellness Practice",
    headline: "65 conversions at $7.02 each.",
    industry: "Chiropractic & wellness",
    disciplines: ["ppc"],
    service: "Google Ads: Search and Display",
    period: "May 2025",
    market: "United States",
    summary:
      "A chiropractic practice running one search and one display campaign. In May the account brought in 65 conversions for $456.51, with search converting nearly one click in four.",
    figures: [
      { value: "65", label: "Conversions in the month" },
      { value: "$7.02", label: "Cost per conversion", change: "−4.3%" },
      { value: "23.66%", label: "Conversion rate, search campaign" },
    ],
    contents: ["Account results for the month", "Search and display compared", "Ad group breakdown by treatment", "Next month's plan"],
    cover: { band: BAND.magenta, motif: MOTIF.spine, shots: [{ src: "/case-studies/chiropractic-wellness-kpis.png", label: "Dashboard" }, { src: "/case-studies/chiropractic-wellness-trends.png", label: "Over time" }] },
    pages: [...PPC_PAGES, "/industries/chiropractors", "/industries/healthcare"],
    review: REVIEW,
  },
  {
    slug: "energy-services",
    name: "Energy Services Business",
    headline: "38 conversions, with the core campaign at $13.09 each.",
    industry: "Home energy, heating & cooling",
    disciplines: ["ppc"],
    service: "Google Ads: Search",
    period: "June 2025",
    market: "United States",
    summary:
      "A home energy business advertising air conditioning, heating and repair. In June the account produced 38 conversions on $831.75, and its AC and heating campaign converted 27.47% of clicks.",
    figures: [
      { value: "38", label: "Conversions in the month", change: "+18.8%" },
      { value: "13.3%", label: "Conversion rate", change: "+171.9%" },
      { value: "$13.09", label: "Cost per conversion, AC & heating campaign" },
    ],
    contents: ["Account results against the previous 30 days", "AC & heating and repair campaigns compared", "Why fewer clicks still meant more leads", "Next month's plan"],
    cover: { band: BAND.terracotta, motif: MOTIF.dial, shots: [{ src: "/case-studies/energy-services-kpis.png", label: "Dashboard" }, { src: "/case-studies/energy-services-trends.png", label: "Over time" }] },
    pages: [...PPC_PAGES, "/industries/hvac"],
    review: REVIEW,
  },
  {
    slug: "pool-solar-services",
    name: "Pool and Solar Services Provider",
    headline: "Clicks up 219.4%, cost per conversion down 31.4%.",
    industry: "Pools, spas & solar",
    disciplines: ["ppc"],
    service: "Google Ads: Search",
    period: "June 2025",
    market: "United States",
    summary:
      "A pool, spa and solar company with one search campaign for renovations and new pools. In June it reached four times the impressions and turned 9.1% of clicks into conversions, at $56.02 each.",
    figures: [
      { value: "99", label: "Clicks in the month", change: "+219.4%" },
      { value: "$56.02", label: "Cost per conversion", change: "−31.4%" },
      { value: "9.1%", label: "Conversion rate", change: "+40.9%" },
    ],
    contents: ["Account results against the previous 30 days", "Renovation and new-build ad groups compared", "The risk of a one-campaign account", "Next month's plan"],
    cover: { band: BAND.ochre, motif: MOTIF.sun, shots: [{ src: "/case-studies/pool-solar-services-kpis.png", label: "Dashboard" }, { src: "/case-studies/pool-solar-services-trends.png", label: "Over time" }] },
    pages: [...PPC_PAGES, "/industries/construction"],
    review: REVIEW,
  },
  {
    slug: "pest-management",
    name: "Pest Management Company",
    headline: "16.7% more conversions, each one 10.2% cheaper.",
    industry: "Pest control",
    disciplines: ["ppc"],
    service: "Google Ads: Search and Call ads",
    period: "June 2025",
    market: "United States",
    summary:
      "A pest and termite control company. Impressions fell 23.2% in June, yet conversions rose to 21 and cost per conversion fell to $29.13, because the ads that did show were clicked and acted on more often.",
    figures: [
      { value: "21", label: "Conversions in the month", change: "+16.7%" },
      { value: "$29.13", label: "Cost per conversion", change: "−10.2%" },
      { value: "31.58%", label: "Conversion rate, pest control campaign" },
    ],
    contents: ["Account results against the previous 30 days", "Pest and termite campaigns compared", "How fewer impressions produced more leads", "Six-point plan for next month"],
    cover: { band: BAND.rose, motif: MOTIF.shield, shots: [{ src: "/case-studies/pest-management-kpis.png", label: "Dashboard" }, { src: "/case-studies/pest-management-trends.png", label: "Over time" }] },
    pages: PPC_PAGES,
    review: REVIEW,
  },
];

/** Our own /work projects, shown as reports too. Figures as supplied by NyxGen, not checked against a source report. */
const FILTER_TO: Record<string, { d: Discipline; pages: string[] }> = {
  "web-software": { d: "web", pages: ["/web-software"] },
  "digital-marketing": { d: "seo", pages: ["/digital-marketing"] },
  crm: { d: "web", pages: ["/hubspot-crm"] },
  seo: { d: "seo", pages: SEO_PAGES },
  ppc: { d: "ppc", pages: PPC_PAGES },
  ai: { d: "ai", pages: ["/ai-integration"] },
  "lead-closing": { d: "sales", pages: ["/lead-closing"] },
};
const fmt = (m: Metric) => `${m.prefix ?? ""}${m.value}${m.suffix ?? ""}`;
const motifFor = (tag: string, mockup: string) => (tag === "AI" ? MOTIF.spark : tag === "Lead Closing" ? MOTIF.funnel : tag === "SEO" ? MOTIF.graph : mockup === "phone" ? MOTIF.phone : MOTIF.browser);
const BANDS = Object.values(BAND);
const PROJECT_CARDS: CaseStudyCard[] = CASE_STUDIES.map((c, i) => {
  const figs = [...(c.kpis ?? []), ...c.metrics].filter(isReal).slice(0, 3);
  return {
    slug: c.slug,
    name: c.title.split(":")[0]!,
    headline: c.results[0] ?? c.summary,
    industry: c.industry,
    disciplines: [...new Set(c.filters.map((f) => FILTER_TO[f]?.d).filter((d): d is Discipline => !!d))],
    service: c.tag,
    period: "Client project",
    market: c.client,
    summary: c.summary,
    figures: figs.map((m) => ({ value: fmt(m), label: m.label })),
    contents: ["The challenge", "What we built", "Results", "The figures in charts"],
    cover: { band: BANDS[i % BANDS.length]!, motif: motifFor(c.tag, c.mockup), shots: c.screens?.map((s, j) => ({ src: `${s.src}-640.webp`, label: j ? "Inside" : "Home" })) },
    pages: [...new Set([...c.filters.flatMap((f) => FILTER_TO[f]?.pages ?? []), ...(c.pages ?? [])])],
    review: { ...REVIEW, note: "NyxGen's own project write-up; figures as supplied by NyxGen." },
  };
});
CASE_STUDY_CARDS.push(...PROJECT_CARDS);

// The Realtor Team study leads the shelf, with dashboard and over-time shots like the Google Ads reports.
const realtorAt = CASE_STUDY_CARDS.findIndex((c) => c.slug === "realtor-buyer-seller-leads");
const [realtor] = CASE_STUDY_CARDS.splice(realtorAt, 1);
realtor!.cover.shots = [
  { src: "/case-studies/realtor-buyer-seller-leads-kpis.png", label: "Dashboard" },
  { src: "/case-studies/realtor-buyer-seller-leads-trends.png", label: "Over time" },
];
CASE_STUDY_CARDS.unshift(realtor!);

/** Only approved, reviewed studies reach the site. */
export const CASE_STUDY_LIST = CASE_STUDY_CARDS.filter((c) => c.review.publication === "approved" && c.review.confidentiality === "reviewed");

export const findCaseStudyCard = (slug: string) => CASE_STUDY_LIST.find((c) => c.slug === slug);

/** Studies to show on a page (service or industry path), most relevant first, capped. */
export const caseStudiesFor = (path: string, max = 3) => {
  const own = CASE_STUDY_LIST.filter((c) => c.pages.includes(path) && !PPC_PAGES.includes(path));
  const rest = CASE_STUDY_LIST.filter((c) => c.pages.includes(path) && !own.includes(c));
  return [...own, ...rest].slice(0, max);
};

/** Related reports for a study: same discipline, a different industry, in shelf order after it. */
export const relatedTo = (slug: string, max = 3) => {
  const i = CASE_STUDY_LIST.findIndex((c) => c.slug === slug);
  return [...CASE_STUDY_LIST.slice(i + 1), ...CASE_STUDY_LIST.slice(0, i)].slice(0, max);
};

export interface CaseStudyFile {
  file: string;
  pages: number;
  bytes: number;
}

/** Written by scripts/build-case-study-pdfs.py: real file name, page count and size of each redesigned PDF. */
export const caseStudyFile = (slug: string): CaseStudyFile | undefined => (files as Record<string, CaseStudyFile>)[slug];

export const formatBytes = (n: number) => (n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1000))} KB`);
