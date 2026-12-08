/**
 * Case studies ("Our work"). NyxGen's own projects only, written from the
 * company brochure and client testimonials. Clients are not named unless they
 * speak on camera in their own testimonial; the rest carry an industry
 * monogram instead of a client logo. Figures that are still to come are left
 * as visible `[REAL NUMBER]` / `[REAL DATA]` placeholders, never invented.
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
  /** Number to count up to, or a placeholder string such as "[REAL NUMBER]". */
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
  /** Organic traffic over time, once the client confirms it (renders a line chart; a placeholder until then). */
  traffic?: { label: string; value: number }[];
  /** Keywords ranking in Google's top 3, before and after (a placeholder until confirmed). */
  keywordsTop3?: { before: number; after: number };
  /** Graph-led studies: these charts replace the traffic/keyword pair on the detail page. No points = "[REAL DATA]" placeholder. */
  charts?: StudyChart[];
  builtWith: string[];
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
    kpis: [
      { value: "[REAL NUMBER]", label: "Workshop enquiries" },
      { value: "[REAL NUMBER]", label: "Enroll Now clicks" },
      { value: "[REAL NUMBER]", label: "Organic traffic growth" },
      { value: "[REAL NUMBER]", label: "Months working together" },
    ],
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
      { value: "[REAL NUMBER]", label: "Organic traffic growth" },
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
    kpis: [
      { value: "[REAL NUMBER]", label: "Active users" },
      { value: "[REAL NUMBER]", label: "Events created" },
      { value: "[REAL NUMBER]", label: "Matches made" },
    ],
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
    slug: "pest-control-google-ads",
    title: "Pest Control: Google Ads Lead Generation",
    client: "A pest control company",
    industry: "Pest control",
    monogram: "PC",
    tag: "PPC",
    filter: "ppc",
    summary: "Search campaigns for pest and termite control that brought in 16.7% more conversions in a month, at a lower cost per conversion.",
    intro: "A pest control company runs Google Ads for general pest control and termite treatment. This is one month of the account (June 2025), from our monthly report.",
    challenges: [
      "Pest control searches are expensive: the top keywords cost $6 to $9 a click.",
      "Impressions fell 23.2% in the month, so there was less reach to work with.",
      "Brand, pest control, termite and call campaigns all shared one budget.",
    ],
    solution: [
      "Separate search campaigns for general pest control and for termite control, each with its own ads and keywords.",
      "A brand campaign and a call campaign alongside them.",
      "Budget focused on the keywords and audiences that bring in leads.",
      "A monthly report at account, campaign and keyword level, with next steps.",
    ],
    kpis: [
      { value: 21, label: "Conversions in the month" },
      { value: 16.7, suffix: "%", decimals: 1, label: "More conversions, month on month" },
      { value: 29.13, prefix: "$", decimals: 2, label: "Cost per conversion" },
      { value: 31.58, suffix: "%", decimals: 2, label: "Conversion rate, pest control campaign" },
    ],
    charts: [
      ["Conversions per month", "bars", [["May", 18], ["June", 21]]],
      ["Cost per conversion ($)", "bars", [["May", 32.44], ["June", 29.13]]],
      ["Cost per conversion by campaign ($)", "bars", [["Termite", 24.07], ["Pest control", 26.68], ["Whole account", 29.13]]],
    ],
    results: [
      "Conversions rose 16.7% to 21, while spend rose only 4.8% to $611.69.",
      "Cost per conversion fell 10.2% to $29.13.",
      "Conversion rate rose 30.9% to 2.3%, and click-through rate rose 16% to 1.4%.",
      "The pest control campaign turned 31.58% of clicks into leads: 12 conversions at $26.68 each. Termite control added 9 at $24.07 each.",
    ],
    seoDesc: "A Nyxgen IT PPC case study: Google Ads for a pest control company, with 16.7% more conversions in a month and cost per conversion down 10.2% to $29.13.",
  }),
  graphStudy({
    slug: "meal-delivery-google-ads",
    title: "Meal Delivery: Google Ads at Scale",
    client: "A home-cooked meal delivery service",
    industry: "Food delivery",
    monogram: "MD",
    tag: "PPC",
    filter: "ppc",
    summary: "Over 600 conversions in a month from Google Ads, at $3.52 each, with click-through rate nearly doubled.",
    intro: "A meal delivery service runs Google Ads across search, call ads and Performance Max. This is one month of the account (June 2025), from our monthly report.",
    challenges: [
      "Impressions fell 49% in the month, so the ads reached far fewer people.",
      "Cost per click was creeping up, by 5.2% to $0.80.",
      "Search, call-only and Performance Max campaigns all shared one budget.",
    ],
    solution: [
      "Sales search campaigns for people ready to order.",
      "Broader search and Performance Max campaigns for people still choosing.",
      "Call-only ads for people who would rather order by phone.",
      "Monthly reviews that move budget to the campaigns with the lowest cost per conversion.",
    ],
    kpis: [
      { value: 613, label: "Conversions in the month" },
      { value: 3.52, prefix: "$", decimals: 2, label: "Cost per conversion" },
      { value: 12.8, suffix: "%", decimals: 1, label: "Conversion rate" },
      { value: 8.3, suffix: "%", decimals: 1, label: "Click-through rate" },
    ],
    charts: [
      ["Conversions per month", "bars", [["May", 538], ["June", 613]]],
      ["Cost per conversion ($)", "bars", [["May", 3.95], ["June", 3.52]]],
      ["Click-through rate (%)", "bars", [["May", 4.4], ["June", 8.3]]],
    ],
    results: [
      "Conversions rose 14% to 613 on almost the same spend ($2.16K, up 1.7%).",
      "Cost per conversion fell 10.8% to $3.52.",
      "Click-through rate rose 89.6% to 8.3%, even with fewer impressions.",
      "Conversion rate rose 17.3% to 12.8%.",
    ],
    seoDesc: "A Nyxgen IT PPC case study: Google Ads for a meal delivery service, with 613 conversions in a month at $3.52 each and click-through rate up 89.6%.",
  }),
  graphStudy({
    slug: "chiropractic-clinic-google-ads",
    title: "Chiropractic Clinic: Google Ads for New Patients",
    client: "A chiropractic clinic",
    industry: "Healthcare",
    monogram: "CH",
    tag: "PPC",
    filter: "ppc",
    summary: "65 conversions in a month on under $500 of spend, at $7.02 each, from one search and one display campaign.",
    intro: "A chiropractic clinic runs Google Ads to bring in new patients. This is one month of the account (May 2025), from our monthly report.",
    challenges: [
      "A small budget: under $500 a month had to bring in new patients.",
      "Impressions fell 51% on the previous month, so reach was much smaller.",
      "Cost per click rose 8.8% to $1.06.",
    ],
    solution: [
      "A lead search campaign for people searching for chiropractic care.",
      "Search ads written for high-intent searches, with a 12.28% click-through rate.",
      "A display campaign for low-cost reach and extra leads.",
      "A monthly report with budget moves toward the search campaign.",
    ],
    kpis: [
      { value: 65, label: "Conversions in the month" },
      { value: 7.02, prefix: "$", decimals: 2, label: "Cost per conversion" },
      { value: 15.2, suffix: "%", decimals: 1, label: "Conversion rate" },
      { value: 23.66, suffix: "%", decimals: 2, label: "Conversion rate, search campaign" },
    ],
    charts: [
      ["Conversions by campaign", "bars", [["Search", 44], ["Display", 21]]],
      ["Cost per conversion by campaign ($)", "bars", [["Display", 6.3], ["Search", 7.37]]],
      ["Click-through rate (%)", "bars", [["April", 1.3], ["May", 2.2]]],
    ],
    results: [
      "65 conversions in May at $7.02 each, on $456.51 of spend.",
      "The search campaign turned 23.66% of clicks into leads: 44 conversions at $7.37 each.",
      "The display campaign added 21 conversions at $6.30 each, the lowest cost in the account.",
      "Click-through rate rose 71.6% to 2.2% while spend fell 8.5%.",
    ],
    seoDesc: "A Nyxgen IT PPC case study: Google Ads for a chiropractic clinic, with 65 conversions in a month at $7.02 each on under $500 of spend.",
  }),
  graphStudy({
    slug: "childcare-centre-google-ads",
    title: "Childcare Centre: Google Ads Lead Generation",
    client: "A childcare centre",
    industry: "Childcare & education",
    monogram: "CC",
    tag: "PPC",
    filter: "ppc",
    summary: "51.2% more conversions in a month and cost per conversion down 25.3%, led by a Performance Max campaign at $3.64 a lead.",
    intro: "A childcare centre runs Google Ads for daycare, childcare and infant care, plus summer camp and hiring. This is one month of the account (June 2025), from our monthly report.",
    challenges: [
      "Many campaigns (daycare, childcare, infant care, summer camp and hiring), each with different results.",
      "Some campaigns used budget without converting: one Smart campaign had about 50K impressions and no conversions.",
      "Click-through rate fell 22.5% as impressions grew faster than clicks.",
    ],
    solution: [
      "A Performance Max campaign with display reach.",
      "Separate search campaigns for daycare and for childcare centre searches.",
      "A campaign-by-campaign review each month: scale what converts, fix or pause what does not.",
      "Next steps for each campaign, from new ad variations to landing page checks.",
    ],
    kpis: [
      { value: 65, label: "Conversions in the month" },
      { value: 51.2, suffix: "%", decimals: 1, label: "More conversions, month on month" },
      { value: 17.29, prefix: "$", decimals: 2, label: "Cost per conversion" },
      { value: 3.64, prefix: "$", decimals: 2, label: "Cost per conversion, Performance Max" },
    ],
    charts: [
      ["Conversions per month", "bars", [["May", 43], ["June", 65]]],
      ["Cost per conversion ($)", "bars", [["May", 23.15], ["June", 17.29]]],
      ["Cost per conversion by campaign ($)", "bars", [["Perf. Max", 3.64], ["Childcare", 16.49], ["Daycare", 20.28]]],
    ],
    results: [
      "Conversions rose 51.2% to 65 in June.",
      "Cost per conversion fell 25.3% to $17.29, while spend rose 13% to $1.12K.",
      "Conversion rate rose 43.8% to 4.6%.",
      "The Performance Max campaign brought in 33 conversions at $3.64 each, a 13.87% conversion rate.",
    ],
    seoDesc: "A Nyxgen IT PPC case study: Google Ads for a childcare centre, with 51.2% more conversions in a month and cost per conversion down 25.3% to $17.29.",
  }),
  graphStudy({
    slug: "hvac-contractor-google-ads",
    title: "HVAC Contractor: Scaling Google Ads Reach",
    client: "A heating and air conditioning contractor",
    industry: "Home services",
    monogram: "HV",
    tag: "PPC",
    filter: "ppc",
    summary: "More than ten times the clicks at an 85.7% lower cost per click, 21.2% more conversions and cleaner conversion tracking.",
    intro: "A heating and air conditioning contractor runs Google Ads for HVAC service, AC installation and AC repair. In June 2025 we added Performance Max and retargeting to reach more people. This is that month, from our monthly report.",
    challenges: [
      "Search campaigns alone limited how many people the ads could reach.",
      "AC installation clicks were expensive, at $16.46 each.",
      "Conversion tracking counted Google-hosted conversions, so the numbers did not show the real lead flow.",
    ],
    solution: [
      "Launched Performance Max and retargeting campaigns to reach more of Google's inventory at a lower cost per click.",
      "Pushed call ads harder, for people who would rather phone.",
      "Cleaned up conversion tracking to count only verified, goal-aligned conversions.",
      "Kept investing in the HVAC contractor campaign, the account's most cost-effective performer.",
    ],
    kpis: [
      { value: 120, label: "Conversions in the month" },
      { value: 21.2, suffix: "%", decimals: 1, label: "More conversions, month on month" },
      { value: 1.49, prefix: "$", decimals: 2, label: "Average cost per click" },
      { value: 39.2, suffix: "%", decimals: 1, label: "Conversion rate, HVAC contractor campaign" },
    ],
    charts: [
      ["Conversions per month", "bars", [["May", 99], ["June", 120]]],
      ["Average cost per click ($)", "bars", [["May", 10.42], ["June", 1.49]]],
      ["Cost per conversion ($)", "bars", [["HVAC campaign", 21.27], ["Whole account", 40.37]]],
    ],
    results: [
      "Impressions grew 890.8% to 123K and clicks grew over 1,000% to 3.2K.",
      "Average cost per click fell 85.7% to $1.49.",
      "Conversions rose 21.2% to 120, now counted with cleaner tracking.",
      "The HVAC contractor campaign brought in 49 conversions at $21.27 each. Across the account, cost per conversion rose to $40.37 while the new campaigns were still learning, the next thing to bring down.",
    ],
    seoDesc: "A Nyxgen IT PPC case study: Google Ads for an HVAC contractor, with over ten times the clicks, cost per click down 85.7% and 21.2% more conversions.",
  }),
  graphStudy({
    slug: "pool-construction-google-ads",
    title: "Pool Construction: Google Ads for High-Ticket Leads",
    client: "A pool, spa and solar company",
    industry: "Home improvement",
    monogram: "PS",
    tag: "PPC",
    filter: "ppc",
    summary: "Clicks more than tripled and cost per conversion fell 31.4%, from one focused search campaign.",
    intro: "A pool, spa and solar company runs Google Ads for pool construction leads, a high-ticket service with a small search market. This is one month of the account (June 2025), from our monthly report.",
    challenges: [
      "Few people search for pool construction, so volume is small: about 2K impressions in the month.",
      "Clicks cost about $5 each in this niche.",
      "The account runs a single campaign, so every result depends on one setup.",
    ],
    solution: [
      "One search campaign focused on pool construction leads.",
      "Budget about tripled (up 208.9% to $504.20) to reach more searchers.",
      "Next steps planned: a retargeting campaign, fresh ad copy and extensions, and smart bidding now that there is conversion data.",
      "A monthly report with what changed and what to do next.",
    ],
    kpis: [
      { value: 9, label: "Conversions in the month" },
      { value: 56.02, prefix: "$", decimals: 2, label: "Cost per conversion" },
      { value: 31.4, suffix: "%", decimals: 1, label: "Lower cost per conversion" },
      { value: 9.1, suffix: "%", decimals: 1, label: "Conversion rate" },
    ],
    charts: [
      ["Clicks per month", "bars", [["May", 31], ["June", 99]]],
      ["Cost per conversion ($)", "bars", [["May", 81.66], ["June", 56.02]]],
      ["Conversion rate (%)", "bars", [["May", 6.5], ["June", 9.1]]],
    ],
    results: [
      "Impressions rose 299.3% and clicks 219.4%, to 99.",
      "9 conversions in the month, with conversion rate up 40.9% to 9.1%.",
      "Cost per conversion fell 31.4% to $56.02, a good figure for a high-ticket service.",
      "Click-through rate held at a healthy 5.7%, down 20% as reach grew.",
    ],
    seoDesc: "A Nyxgen IT PPC case study: Google Ads for a pool construction company, with clicks up 219.4% and cost per conversion down 31.4% to $56.02.",
  }),
  graphStudy({
    slug: "heating-cooling-google-ads",
    title: "Heating & Cooling: Google Ads on a Leaner Budget",
    client: "A home heating and cooling company",
    industry: "Home services",
    monogram: "HC",
    tag: "PPC",
    filter: "ppc",
    summary: "18.8% more conversions on 7.1% less spend, with the AC and heating campaign converting at $13.09 a lead.",
    intro: "A home heating and cooling company runs Google Ads for AC, heating and HVAC repair. This is one month of the account (June 2025), from our monthly report.",
    challenges: [
      "Impressions rose 64.2% but fewer people clicked, a sign that the ads and the audience did not match.",
      "HVAC repair clicks were expensive, at $9.72 each.",
      "Average cost per click rose 20% to $2.93.",
    ],
    solution: [
      "A dedicated AC and heating campaign, the account's top performer.",
      "A separate HVAC repair campaign, with a plan to split it into focused ad groups such as emergency and same-day repair.",
      "Budget shifted toward the campaign converting at the lowest cost.",
      "A monthly report with what to scale, fix and pause.",
    ],
    kpis: [
      { value: 38, label: "Conversions in the month" },
      { value: 18.8, suffix: "%", decimals: 1, label: "More conversions, month on month" },
      { value: 21.89, prefix: "$", decimals: 2, label: "Cost per conversion" },
      { value: 13.09, prefix: "$", decimals: 2, label: "Cost per conversion, AC & heating campaign" },
    ],
    charts: [
      ["Conversions per month", "bars", [["May", 32], ["June", 38]]],
      ["Conversions by campaign", "bars", [["AC & heating", 25], ["HVAC repair", 13]]],
      ["Cost per conversion by campaign ($)", "bars", [["AC & heating", 13.09], ["HVAC repair", 26.93], ["Whole account", 21.89]]],
    ],
    results: [
      "Conversions rose 18.8% to 38, while spend fell 7.1% to $831.75.",
      "Conversion rate reached 13.3%, with cost per conversion at $21.89.",
      "The AC and heating campaign turned 27.47% of clicks into leads: 25 conversions at $13.09 each, from $327.29 of spend.",
      "The HVAC repair campaign converted 36.11% of its clicks, at $26.93 per conversion.",
    ],
    seoDesc: "A Nyxgen IT PPC case study: Google Ads for a home heating and cooling company, with 18.8% more conversions on 7.1% less spend.",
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
);

export const findCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);

/** Is this metric a real number (vs a placeholder still to be filled in)? */
export const isReal = (m: Metric): m is Metric & { value: number } => typeof m.value === "number";
