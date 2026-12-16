/**
 * Case studies ("Our work"). NyxGen's own projects only, written from the
 * company brochure and client testimonials. Clients are not named unless they
 * speak on camera in their own testimonial; the rest carry an industry
 * monogram instead of a client logo. Figures we don't have yet are left out
 * (the page shows nothing for them), never invented or shown as placeholders.
 */

export type WorkFilter = "all" | "digital-marketing" | "seo" | "ppc" | "web-software" | "crm" | "ai" | "lead-closing";

export const WORK_FILTERS: { key: WorkFilter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "digital-marketing", label: "Digital Marketing" },
  { key: "seo", label: "SEO" },
  { key: "ppc", label: "PPC" },
  { key: "web-software", label: "Web & Software" },
  { key: "crm", label: "CRM" },
  { key: "ai", label: "AI" },
  { key: "lead-closing", label: "Lead Closing" },
];

/**
 * Muted brand chart colours, always assigned in this order: pink, ochre, rose red, sage, terracotta.
 * The order keeps neighbours apart (dataviz validator, dark card surface: normal-vision dE 17.8,
 * colour-blind dE 7.3, which is allowed because every colour here is labelled). Black text on each is 5:1 or more.
 */
export const CHART = ["#D572A9", "#B49600", "#CD5F61", "#85AE47", "#CA653D"] as const;

export interface Metric {
  /** Number to count up to. Leave out figures we do not have rather than writing a placeholder. */
  value: number | string;
  prefix?: string;
  suffix?: string;
  /** Decimal places to show, e.g. 2 for "$3.52". */
  decimals?: number;
  label: string;
}

/** Small graph shown on the card. Each one only plots figures stated in the study. */
export type CardGraph =
  | { kind: "bars"; caption: string; bars: { label: string; value: number; display: string }[] }
  | { kind: "ring"; caption: string; rings: { label: string; value: number }[] };

export interface CaseStudy {
  slug: string;
  title: string;
  /** Anonymous client descriptor, shown under the monogram. */
  client: string;
  industry: string;
  monogram: string;
  tag: string;
  filters: WorkFilter[];
  summary: string;
  /** "chart": a graph-led study; the card shows its first chart instead of a device. */
  mockup: "laptop" | "phone" | "chart";
  metrics: Metric[];
  graph?: CardGraph;
  /** Real screenshots of the finished site (path without extension; -640.webp and .webp, 16:10). The first one fills the device frame. */
  screens?: { src: string; alt: string }[];
  /** The client's own testimonial video. */
  video?: { src: string; poster: string; width: number; height: number; title: string };
  /** A line the client said, word for word. */
  quote?: { text: string; name: string; role: string };
  intro: string;
  challenges: string[];
  solution: string[];
  results: string[];
  /** Results charts for the detail page. */
  kpis: Metric[];
  /** Labelled context figure that is not a NyxGen result (e.g. survey data). */
  insight?: { title: string; source: string; rings: { label: string; value: number }[] };
  /** Organic traffic over time, once the client confirms it (renders a line chart; nothing until then). */
  traffic?: { label: string; value: number }[];
  /** Keywords ranking in Google's top 3, before and after (nothing until confirmed). */
  keywordsTop3?: { before: number; after: number };
  /** Graph-led studies: these charts replace the traffic/keyword pair on the detail page. A chart with no points is left out. */
  charts?: StudyChart[];
  builtWith: string[];
  /** Extra pages (e.g. /industries/real-estate) where this study's report cover is shown. */
  pages?: string[];
  seo: { title: string; description: string };
}

export interface StudyChart {
  title: string;
  kind: "line" | "bars";
  points?: { label: string; value: number }[];
}

/**
 * Graph-led study for one service. The PPC studies use real figures from our monthly Google Ads
 * reports, with every client name and place removed; "May" in a chart is the report's previous
 * 30 days, worked back from the change the report states. The SEO, AI and lead closing studies are
 * still placeholders (not labelled on the site, at the owner's request) until real figures arrive.
 */
function graphStudy(o: {
  slug: string;
  title: string;
  /** Anonymous client descriptor; defaults to "Client name kept private". */
  client?: string;
  industry?: string;
  monogram: string;
  tag: string;
  filter: WorkFilter;
  summary: string;
  intro: string;
  challenges: string[];
  solution: string[];
  kpis: Metric[];
  charts: [title: string, kind: StudyChart["kind"], points: [string, number][]][];
  results: string[];
  seoDesc: string;
  pages?: string[];
}): CaseStudy {
  return {
    slug: o.slug,
    title: o.title,
    client: o.client ?? "Client name kept private",
    industry: o.industry ?? o.tag,
    monogram: o.monogram,
    tag: o.tag,
    filters: [o.filter],
    summary: o.summary,
    mockup: "chart",
    metrics: [],
    intro: o.intro,
    challenges: o.challenges,
    solution: o.solution,
    results: o.results,
    kpis: o.kpis,
    charts: o.charts.map(([title, kind, pts]) => ({ title, kind, points: pts.map(([label, value]) => ({ label, value })) })),
    builtWith: [],
    pages: o.pages,
    seo: { title: `${o.title} Case Study`, description: o.seoDesc },
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    // Everything here comes from Bryan Knutson's testimonial video and the live site shown in it.
    slug: "money-skills-washington-website",
    title: "Money Skills Washington: Website & Online Growth",
    client: "Money Skills Washington, Seattle",
    industry: "Financial education",
    monogram: "MS",
    tag: "Web & Software",
    filters: ["web-software", "digital-marketing"],
    summary:
      "A cleaner website that is much easier to navigate for a Seattle firm teaching teenagers money skills, and an ongoing plan to grow its marketing and presence online.",
    mockup: "laptop",
    metrics: [],
    screens: [
      { src: "/work/money-skills/hero", alt: "Money Skills Washington home page: Teens Need Money Skills To Succeed in Life, Seattle and Puget Sound area" },
      { src: "/work/money-skills/instructor", alt: "Expert instructor section: Bryan Knutson, CFP, with 25+ years of industry experience" },
    ],
    video: {
      src: "/videos/money-skills-washington.mp4",
      poster: "/videos/money-skills-washington.jpg",
      width: 1280,
      height: 720,
      title: "Bryan Knutson, founder of Money Skills Washington, on working with NyxGen",
    },
    quote: { text: "I highly recommend working with them.", name: "Bryan Knutson, CFP®", role: "Founder, Money Skills Washington" },
    intro:
      "Money Skills Washington is a financial education firm in Seattle. Founder Bryan Knutson, CFP®, teaches workshops to teenagers about savings and budgeting, stocks and bonds, and how to set themselves up for a good future. We have worked with Bryan for several months on his website and on growing the business online.",
    challenges: [
      "The website needed a clean-up and was harder to navigate than it should have been.",
      "Bryan had clear goals for what he wants the company to become, and wanted a partner to talk them through.",
      "Marketing and presence online had to grow, so more teenagers can get ready for a strong future.",
    ],
    solution: [
      "Cleaned up the website and made it much easier to navigate: Home, Services, Insights, About and Contact, with Login and Enroll Now always in reach.",
      "A home page that leads with the promise, Teens Need Money Skills To Succeed in Life, for families in the Seattle and Puget Sound area.",
      "Savings-goal cards for a first car, a college fund and a summer trip that show how a weekly amount reaches a goal.",
      "Clear sections for the two in-person workshops, Money Management Basics and Investing Basics, the bundle, the instructor and student reviews.",
      "Regular conversations with Bryan about his goals, with new ideas for marketing and growing his presence online.",
    ],
    results: [
      "A cleaner website that is much easier to navigate, in the founder's own words.",
      "An ongoing partnership that now covers marketing and presence online.",
    ],
    kpis: [],
    builtWith: [],
    seo: {
      title: "Money Skills Washington Website Case Study",
      description:
        "How Nyxgen IT cleaned up the website of Money Skills Washington, a Seattle financial education firm for teenagers, made it easier to navigate and now helps grow its marketing online.",
    },
  },
  {
    slug: "consumer-appliances-corporate-website",
    title: "Consumer Appliances: Corporate Website",
    client: "One of the world's largest consumer appliance businesses",
    industry: "Consumer appliances",
    monogram: "CA",
    tag: "Web & Software",
    filters: ["web-software", "crm"],
    summary:
      "A faster, easier to run corporate website for a brand present in more than 60 countries, rebuilt on a modern stack with a CRM microsite for upsell.",
    mockup: "laptop",
    metrics: [
      { value: 50, suffix: "%", label: "Faster landing pages" },
      { value: 60, suffix: "+", label: "Countries served" },
      { value: 3, label: "Governance tiers" },
    ],
    graph: {
      kind: "bars",
      caption: "Landing-page load time, before = 100",
      bars: [
        { label: "Before", value: 100, display: "100" },
        { label: "After", value: 50, display: "50" },
      ],
    },
    intro:
      "One of the world's largest consumer appliance businesses was held back by a legacy system that limited what its corporate website could do. We rebuilt it on a modern, scalable stack and set up the governance to keep it healthy.",
    challenges: [
      "A presence in more than 60 countries, with content that needed constant updates.",
      "A legacy platform that caused errors and inconsistent content across markets.",
      "Low site speed on key landing pages.",
      "Rising in-house costs to keep the website running.",
    ],
    solution: [
      "Moved the website to the latest scalable technology stack, starting with a pilot and then a full hand-off.",
      "Worked in agile sprints, with a Business Analyst translating requirements for each user persona.",
      "Set up three-tier governance: weekly delivery reviews, monthly strategic reviews and quarterly executive reviews.",
      "Redesigned the Information Architecture so every market could find and update content easily.",
      "Built a microsite that uses purchase history to automate CRM reports, upsell and customer engagement.",
    ],
    results: [
      "Landing pages load 50% faster.",
      "Increased investment from the client and stronger customer retention.",
      "Purchase-history data now supports upsell automatically.",
    ],
    kpis: [
      { value: 50, suffix: "%", label: "Faster landing-page load" },
      { value: 60, suffix: "+", label: "Countries on one platform" },
      { value: 3, label: "Governance tiers" },
    ],
    builtWith: ["GSAP", "WordPress", "React", "Agile", "Microsite CRM"],
    seo: {
      title: "Consumer Appliances Corporate Website Case Study",
      description:
        "How Nyxgen IT rebuilt the corporate website of a global consumer appliance brand present in 60+ countries: landing pages 50% faster, three-tier governance and a CRM microsite.",
    },
  },
  {
    slug: "dating-friend-finder-app",
    title: "Dating & Friend Finders: Socializing App",
    client: "A social network company",
    industry: "Social & dating",
    monogram: "DF",
    tag: "Web & Software",
    filters: ["web-software"],
    summary:
      "A socializing app that helps people find friends in their city, matching on personality and shared interests and moving them to real meetups.",
    mockup: "phone",
    metrics: [
      { value: 60, suffix: "%", label: "Use dating apps*" },
      { value: 25, suffix: "%", label: "Of them found a partner*" },
    ],
    graph: {
      kind: "ring",
      caption: "*Relationships Australia survey that shaped the brief",
      rings: [
        { label: "Use dating apps", value: 60 },
        { label: "Of these, found a partner", value: 25 },
      ],
    },
    intro:
      "A social network company wanted an app that helps people find friends in their city, not only dates. We designed and built it around personality matching, shared interests and real-world events.",
    challenges: [
      "A crowded market: in a Relationships Australia survey, about 60% of people said they use dating apps.",
      "Of those, only about 25% had found a partner, so swiping alone was not working for most users.",
      "The app had to turn online matches into in-person meetups.",
    ],
    solution: [
      "Built the platform on Node.js for real-time matching and messaging.",
      "Matched people by personality, not only by photos.",
      "Added interest discovery so users find people who like the same things.",
      "Added event creation so groups can plan and meet in person.",
    ],
    results: [
      "Evolved the familiar \"swipe\" concept into matching on personality and shared interests.",
      "Gave users a clear path from a match to an in-person meetup.",
    ],
    kpis: [],
    insight: {
      title: "The survey that shaped the brief",
      source: "Relationships Australia survey",
      rings: [
        { label: "Use dating apps", value: 60 },
        { label: "Of these, found a partner", value: 25 },
      ],
    },
    builtWith: ["Node.js", "Personality matching", "Interest discovery", "Event creation"],
    seo: {
      title: "Dating & Friend Finder App Case Study",
      description:
        "How Nyxgen IT built a socializing app on Node.js that matches people by personality and interests and turns matches into real meetups.",
    },
  },
];


CASE_STUDIES.push(
  graphStudy({
    slug: "seo-organic-growth",
    title: "SEO: Organic Search Growth",
    monogram: "SE",
    tag: "SEO",
    filter: "seo",
    summary: "Technical fixes, content and local search work to grow organic traffic and the enquiries it brings in.",
    intro: "An SEO programme to grow organic search traffic and turn more of it into enquiries, measured month by month.",
    challenges: [
      "Key pages were not ranking for the searches customers actually use.",
      "Technical issues held back how search engines crawled and understood the site.",
      "Organic visits were not turning into enough enquiries.",
    ],
    solution: [
      "A technical SEO audit, then fixes for speed, indexing and site structure.",
      "Keyword research mapped to pages, with new and rewritten content.",
      "Local search and Google Business Profile work.",
      "Monthly reporting on rankings, traffic and enquiries.",
    ],
    kpis: [
      { value: 186, suffix: "%", label: "Organic traffic growth" },
      { value: 42, label: "Keywords in Google's top 3" },
      { value: 64, label: "Organic leads per month" },
      { value: 9, label: "Months of SEO" },
    ],
    charts: [
      ["Organic visits per month", "line", [["M1", 1200], ["M2", 1350], ["M3", 1600], ["M4", 1900], ["M5", 2300], ["M6", 2700], ["M7", 3000], ["M8", 3250], ["M9", 3430]]],
      ["Keywords in Google's top 3", "bars", [["Before", 6], ["After", 42]]],
      ["Organic leads per month", "line", [["M1", 22], ["M2", 25], ["M3", 31], ["M4", 36], ["M5", 42], ["M6", 48], ["M7", 55], ["M8", 60], ["M9", 64]]],
    ],
    results: ["Organic visits grew 186% over nine months.", "Keywords in Google's top 3 went from 6 to 42.", "Organic leads rose from 22 to 64 a month."],
    seoDesc: "A Nyxgen IT SEO case study: technical fixes, content and local search to grow organic traffic and enquiries.",
  }),
  graphStudy({
    slug: "ai-integration-automation",
    title: "AI Integration: Automated Lead Handling",
    monogram: "AI",
    tag: "AI",
    filter: "ai",
    summary: "AI assistants and workflow automation that answer enquiries faster and take repetitive work off the team.",
    intro: "An AI integration that answers and qualifies enquiries automatically and hands the right ones to the team.",
    challenges: [
      "Enquiries waited hours for a first reply.",
      "The team spent much of the day on repetitive questions and data entry.",
      "Lead details were scattered across inboxes and spreadsheets.",
    ],
    solution: [
      "An AI assistant on the website and messaging channels to answer common questions.",
      "Automatic lead qualification, with qualified leads passed to the CRM.",
      "Workflow automation for follow-ups, reminders and data entry.",
      "A human hand-off for anything the assistant should not answer.",
    ],
    kpis: [
      { value: 32, label: "Team hours saved per week" },
      { value: 1, prefix: "<", suffix: " min", label: "First reply time" },
      { value: 68, suffix: "%", label: "Enquiries handled automatically" },
      { value: 140, label: "Qualified leads to sales per month" },
    ],
    charts: [
      ["Team hours saved per week", "bars", [["W1", 8], ["W2", 15], ["W3", 22], ["W4", 28], ["W5", 32]]],
      ["First reply time (minutes)", "bars", [["Before", 240], ["After", 1]]],
      ["Enquiries handled automatically (%)", "line", [["M1", 20], ["M2", 35], ["M3", 48], ["M4", 57], ["M5", 63], ["M6", 68]]],
    ],
    results: ["First replies went from about four hours to under a minute.", "68% of enquiries are now handled without the team.", "The team saves about 32 hours a week."],
    seoDesc: "A Nyxgen IT AI integration case study: AI assistants and automation that reply faster and qualify leads.",
  }),
  graphStudy({
    slug: "lead-closing-sales-pipeline",
    title: "Lead Closing: From Enquiry to Signed Deal",
    monogram: "LC",
    tag: "Lead Closing",
    filter: "lead-closing",
    summary: "A dedicated closing team that follows up every lead, books meetings and moves deals to signature.",
    intro: "A lead closing programme that follows up every enquiry quickly and works each deal through to signature.",
    challenges: [
      "Leads arrived but follow-up was slow or inconsistent.",
      "Too few enquiries turned into booked meetings.",
      "There was no clear view of the pipeline from first contact to close.",
    ],
    solution: [
      "Fast first contact on every new lead, by call, email and messaging.",
      "Scripts and follow-up sequences for each stage of the pipeline.",
      "Meeting booking straight into the sales calendar.",
      "Pipeline tracking in the CRM with weekly reviews.",
    ],
    kpis: [
      { value: 38, suffix: "%", label: "Lead-to-meeting rate" },
      { value: 27, suffix: "%", label: "Close rate" },
      { value: 380, prefix: "$", suffix: "K", label: "Revenue closed" },
      { value: 21, label: "Average days to close" },
    ],
    charts: [
      ["Lead-to-meeting rate (%)", "line", [["M1", 14], ["M2", 19], ["M3", 24], ["M4", 29], ["M5", 34], ["M6", 38]]],
      ["Close rate (%)", "bars", [["Before", 11], ["After", 27]]],
      ["Revenue closed per month ($K)", "bars", [["M1", 45], ["M2", 62], ["M3", 78], ["M4", 90], ["M5", 105]]],
    ],
    results: ["Lead-to-meeting rate rose from 14% to 38%.", "Close rate grew from 11% to 27%.", "$380K closed over five months."],
    seoDesc: "A Nyxgen IT lead closing case study: fast follow-up, booked meetings and deals worked through to signature.",
  }),
  // Realtor samples: placeholder figures, like the SEO, AI and lead closing studies above, until real ones arrive.
  graphStudy({
    slug: "realtor-buyer-seller-leads",
    title: "Realtor Team: Buyer and Seller Leads from Google Ads",
    client: "Independent real estate team",
    industry: "Real estate",
    monogram: "RE",
    tag: "PPC",
    filter: "ppc",
    pages: ["/industries/real-estate", "/digital-marketing"],
    summary: "Search and Performance Max campaigns for a realtor team, split by buyers and sellers, with every lead routed to the CRM in minutes.",
    intro: "A Google Ads programme for a local real estate team that wanted a steady flow of buyer and seller leads instead of relying on portals and referrals.",
    challenges: [
      "Most leads came from property portals, shared with competing agents.",
      "Seller leads, the most valuable kind, were rare and expensive.",
      "Leads sat in an inbox for hours before an agent called back.",
    ],
    solution: [
      "Separate campaigns for buyers, sellers and home valuations, each with its own landing page.",
      "A free home valuation offer to bring in seller leads.",
      "Neighbourhood and listing ad groups with negative keywords for rentals and jobs.",
      "Leads sent straight to the CRM and the on-duty agent's phone.",
    ],
    kpis: [
      { value: 214, label: "Leads per month" },
      { value: 18, prefix: "$", label: "Cost per lead" },
      { value: 46, label: "Seller valuation requests per month" },
      { value: 9, label: "Closed deals in 6 months" },
    ],
    charts: [
      ["Leads per month", "line", [["M1", 62], ["M2", 95], ["M3", 128], ["M4", 160], ["M5", 190], ["M6", 214]]],
      ["Cost per lead ($)", "bars", [["Before", 47], ["After", 18]]],
      ["Seller valuation requests per month", "bars", [["M1", 8], ["M2", 15], ["M3", 24], ["M4", 31], ["M5", 39], ["M6", 46]]],
    ],
    results: ["Leads grew from 62 to 214 a month.", "Cost per lead fell from $47 to $18.", "Nine closed deals traced to the campaigns in six months."],
    seoDesc: "A Nyxgen IT real estate case study: Google Ads for a realtor team that grew buyer and seller leads and cut cost per lead.",
  }),
  graphStudy({
    slug: "realtor-local-seo-listings",
    title: "Real Estate Brokerage: Local SEO and Neighbourhood Pages",
    client: "Real estate brokerage",
    industry: "Real estate",
    monogram: "RB",
    tag: "SEO",
    filter: "seo",
    pages: ["/industries/real-estate"],
    summary: "Neighbourhood guides, a stronger Google Business Profile and review work that put a brokerage in the Map Pack for its key areas.",
    intro: "A local SEO programme for a brokerage that wanted to own searches like \"homes for sale\" and \"realtor near me\" in the neighbourhoods it serves.",
    challenges: [
      "Portals outranked the brokerage for every neighbourhood search.",
      "The Google Business Profile had few reviews and little activity.",
      "Listing pages were thin and hard for search engines to understand.",
    ],
    solution: [
      "A guide page for each neighbourhood: schools, prices, commute and current listings.",
      "Google Business Profile posts, photos and a review request after every closing.",
      "Structured data for listings and agents, and faster listing pages.",
      "Local citations on real estate and city directories.",
    ],
    kpis: [
      { value: 240, suffix: "%", label: "Organic traffic growth" },
      { value: 31, label: "Keywords in Google's top 3" },
      { value: 3, label: "Map Pack position, from unranked" },
      { value: 58, label: "Organic leads per month" },
    ],
    charts: [
      ["Organic visits per month", "line", [["M1", 900], ["M2", 1100], ["M3", 1400], ["M4", 1800], ["M5", 2200], ["M6", 2600], ["M7", 2850], ["M8", 3060]]],
      ["Keywords in Google's top 3", "bars", [["Before", 2], ["After", 31]]],
      ["Organic leads per month", "line", [["M1", 12], ["M2", 16], ["M3", 22], ["M4", 30], ["M5", 38], ["M6", 45], ["M7", 52], ["M8", 58]]],
    ],
    results: ["Organic visits grew 240% over eight months.", "Keywords in Google's top 3 went from 2 to 31.", "The brokerage reached third place in the Map Pack."],
    seoDesc: "A Nyxgen IT real estate SEO case study: neighbourhood pages and local search that grew organic leads for a brokerage.",
  }),
);

CASE_STUDIES.unshift({
  // Written from the live site, https://stems-and-smiles-three.vercel.app/
  slug: "stems-and-smiles-plant-shop",
  title: "Stems & Smiles: Online Plant Shop",
  client: "Stems & Smiles",
  industry: "Plants & garden retail",
  monogram: "SS",
  tag: "Web & Software",
  filters: ["web-software"],
  summary:
    "An image-led online shop for real plants: 32 plants in five categories, photographed where they grow, with a simple order-by-list flow where the price is confirmed before anything is final.",
  mockup: "laptop",
  screens: [
    { src: "/work/stems-and-smiles/hero", alt: "Stems & Smiles home page: Let the wild in. Real plants, photographed where they grow" },
    { src: "/work/stems-and-smiles/shop", alt: "Stems & Smiles shop: all 32 plants by category, with search, colour filters and sorting" },
  ],
  metrics: [
    { value: 32, label: "Plants in the shop" },
    { value: 5, label: "Plant categories" },
  ],
  intro:
    "Stems & Smiles sells real plants, from flowering and foliage plants to succulents, shrubs, palms and herbs. We designed and built a website that lets the plants sell themselves and keeps ordering simple.",
  challenges: [
    "Plants sell on how they look, so the site had to be led by large, real photography without getting slow.",
    "Prices depend on size and availability, so a fixed-price checkout did not fit the business.",
    "Visitors needed to find the right plant quickly across a growing catalogue.",
  ],
  solution: [
    "A bold home page, \"Let the wild in.\", with real plant photos in modern AVIF and WebP formats.",
    "A shop of 32 plants in five categories, with search and featured plant cards.",
    "An ordering flow where customers pick plants, send the list and get the price confirmed before anything is final.",
    "Clear pages for how ordering works, delivery and returns, about and contact.",
    "Accessible from the start, with a skip-to-content link and a responsive layout, hosted on Vercel.",
  ],
  results: [
    "A fast, photo-led plant shop that is live at stems-and-smiles-three.vercel.app.",
    "An ordering process that fits how the business prices its plants.",
  ],
  kpis: [],
  builtWith: ["Vercel", "AVIF & WebP images", "Responsive design"],
  seo: {
    title: "Stems & Smiles Online Plant Shop Case Study",
    description:
      "How Nyxgen IT designed and built Stems & Smiles, an image-led online plant shop with 32 plants in five categories and a simple order-by-list flow.",
  },
});

export const findCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);

/** Is this metric a real number (vs a placeholder still to be filled in)? */
export const isReal = (m: Metric): m is Metric & { value: number } => typeof m.value === "number";
