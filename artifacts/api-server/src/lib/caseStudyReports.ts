/**
 * Case studies: the PROTECTED half. Full anonymized reports, served only to a visitor holding a valid
 * unlock cookie (routes/caseStudies.ts) and printed into the redesigned PDFs. Never import this file
 * from the website: it would ship in public JavaScript.
 *
 * Source: the delivery partner's monthly Google Ads dashboards (June 2025; chiropractic May 2025),
 * originals in case-studies-source/ (gitignored). Rules followed here:
 * - Account figures are the dashboard's own tiles. Where a report's written commentary disagrees with its
 *   dashboard (food delivery, HVAC), the dashboard wins and the conflicting commentary figures are left out.
 * - "Previous" chart bars are worked back from the change the report states (prev = now / (1 + change)),
 *   only where the report's own changes agree with each other; each chart says so.
 * - No client names, brand keywords, places, domains, account IDs or campaign names that identify a client.
 */

export interface Kpi {
  label: string;
  value: string;
  /** Change against the previous period, as the report states it. */
  change?: string;
  /** Whether the change is good news for the business (cost down, conversions up). */
  good?: boolean;
}

export interface Chart {
  title: string;
  bars: { label: string; value: number; display: string }[];
  note: string;
}

export interface Table {
  title: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface Report {
  slug: string;
  name: string;
  period: string;
  comparison: string;
  market: string;
  channel: string;
  summary: string[];
  context: string;
  kpis: Kpi[];
  tables: Table[];
  charts: Chart[];
  findings: { title: string; body: string }[];
  nextSteps: string[];
  notes: string[];
}

const prevNote = "Previous period worked back from the change the report states.";

export const REPORTS: Report[] = [
  {
    slug: "technical-seo-wellness",
    name: "Wellness Technology Brand",
    period: "28 days, after the changes went live",
    comparison: "Previous 28 days",
    market: "United States",
    channel: "Organic search (Google Search Console)",
    summary: [
      "In the 28 days after the work, the site earned 3.17K clicks from Google Search, up from 2.87K. Impressions rose from 37.5K to 49.7K.",
      "Average position improved from 6.7 to 6.3. Click-through rate fell from 7.6% to 6.4%, which is common when a site starts showing for many new, broader searches.",
      "The work was technical and low-effort: structured data, a canonical tag and an internal linking plan between two key blog posts.",
    ],
    context:
      "A company selling non-invasive acoustic wave therapy equipment to private clinics, on a WordPress site with Yoast SEO. The brief was small, measurable improvements in the first 30 days without heavy effort.",
    kpis: [
      { label: "Clicks", value: "3.17K", change: "+10.5%", good: true },
      { label: "Impressions", value: "49.7K", change: "+32.5%", good: true },
      { label: "Click-through rate", value: "6.4%", change: "from 7.6%", good: false },
      { label: "Average position", value: "6.3", change: "from 6.7", good: true },
    ],
    tables: [
      {
        title: "Google Search Console, 28 days against the previous 28",
        columns: ["Metric", "Previous 28 days", "Current 28 days"],
        rows: [
          ["Clicks", "2.87K", "3.17K"],
          ["Impressions", "37.5K", "49.7K"],
          ["Click-through rate", "7.6%", "6.4%"],
          ["Average position", "6.7", "6.3"],
        ],
      },
      {
        title: "What was implemented",
        columns: ["Change", "Detail"],
        rows: [
          ["Structured data", "Organization, WebPage, BreadcrumbList and WebSite schema (JSON-LD, via Yoast)"],
          ["Canonical tag", "One canonical URL for the homepage, so duplicate versions aren't indexed"],
          ["Internal links", "Linked two high-intent blog posts: a treatment explainer and a clinic revenue guide"],
        ],
      },
    ],
    charts: [
      { title: "Clicks", bars: [{ label: "Previous 28 days", value: 2870, display: "2.87K" }, { label: "Current 28 days", value: 3170, display: "3.17K" }], note: "From Google Search Console." },
      { title: "Impressions", bars: [{ label: "Previous 28 days", value: 37500, display: "37.5K" }, { label: "Current 28 days", value: 49700, display: "49.7K" }], note: "From Google Search Console." },
      { title: "Average position (lower is better)", bars: [{ label: "Previous 28 days", value: 6.7, display: "6.7" }, { label: "Current 28 days", value: 6.3, display: "6.3" }], note: "From Google Search Console." },
    ],
    findings: [
      { title: "Google shows the site far more often", body: "Impressions rose 32.5%, from 37.5K to 49.7K in 28 days: the site is appearing for more searches than before." },
      { title: "More visits, not just more views", body: "Clicks rose 10.5% to 3.17K. Extra impressions turned into extra visitors." },
      { title: "Rankings edged up", body: "Average position moved from 6.7 to 6.3, closer to the top five results where most clicks go." },
      { title: "Click-through rate needs work next", body: "CTR fell from 7.6% to 6.4% as the site showed for broader searches. Sharper titles and descriptions are the next lever." },
    ],
    nextSteps: [
      "Check indexed pages and fix any that are missing or blocked.",
      "Watch Core Web Vitals and fix quick wins such as oversized images.",
      "Validate the structured data on every key page.",
      "Add two or three more internal links from the main pages.",
      "Tune page titles and meta descriptions to win back click-through rate.",
    ],
    notes: [
      "Figures are Google Search Console's 28-day comparison as recorded in the project write-up; exact dates aren't stated.",
      "Search results move for many reasons; these figures show what changed after the work, not that the work alone caused it.",
    ],
  },
  {
    slug: "local-seo-service-businesses",
    name: "Three Local Service Businesses",
    period: "Project snapshot",
    comparison: "Starting point",
    market: "United States and Canada",
    channel: "Local search: Google Business Profile and Maps",
    summary: [
      "Three local businesses, the same problem: low visibility on Google Maps, few inbound calls or visits, and no rankings for local searches.",
      "After Business Profile optimisation, local website changes, a review system and new citations, the renovation contractor and the law firm reached position 2 in the Map Pack, and the spa position 3.",
      "Between them the three now rank for 25 tracked local keywords.",
    ],
    context:
      "A basement development and renovation contractor in a Canadian city, a debt relief and personal injury law firm in the US, and a day spa in the US. Each got the same local SEO programme, adapted to its services and area.",
    kpis: [
      { label: "Map Pack, renovation contractor", value: "2nd" },
      { label: "Map Pack, law firm", value: "2nd" },
      { label: "Map Pack, day spa", value: "3rd" },
      { label: "Local keywords ranking", value: "25" },
    ],
    tables: [
      {
        title: "Results by business",
        columns: ["Business", "Market", "Map Pack position", "Local keywords ranking", "Listings built"],
        rows: [
          ["Basement renovation contractor", "Canada", "2nd", "8", "6"],
          ["Debt relief and injury law firm", "United States", "2nd", "7", "5"],
          ["Day spa", "United States", "3rd", "10", "5"],
        ],
        note: "Keywords are the local searches each business was tracked for, such as \"basement contractors [city]\", \"bankruptcy attorney [city]\" and \"spa [county]\".",
      },
      {
        title: "Work done for each business",
        columns: ["Area", "What we did"],
        rows: [
          ["Business Profile", "Consistent name, address and phone; right categories; keyword-led description; every service listed; geo-tagged photos; messaging and call tracking; weekly posts"],
          ["Website", "Local titles and meta descriptions, service pages with local intent, map on the contact page, local schema, a contact page built to convert"],
          ["Reviews", "A review request message, post-service follow-up, keyword-aware replies, a monthly review plan"],
          ["Citations", "Bing Places, Yelp and local directories for each; Canadian directories for the contractor; Foursquare and Hotfrog for the US businesses"],
        ],
      },
    ],
    charts: [
      { title: "Local keywords ranking", bars: [{ label: "Renovation contractor", value: 8, display: "8" }, { label: "Law firm", value: 7, display: "7" }, { label: "Day spa", value: 10, display: "10" }], note: "Tracked local keywords each business ranks for." },
      { title: "Listings built", bars: [{ label: "Renovation contractor", value: 6, display: "6" }, { label: "Law firm", value: 5, display: "5" }, { label: "Day spa", value: 5, display: "5" }], note: "Directories and map listings created or cleaned up." },
      { title: "Map Pack position", bars: [{ label: "Renovation contractor", value: 2, display: "2nd" }, { label: "Law firm", value: 2, display: "2nd" }, { label: "Day spa", value: 1, display: "3rd" }], note: "Position in Google's local three-pack at the time of the write-up. A longer bar means a higher position." },
    ],
    findings: [
      { title: "The Business Profile does the heavy lifting", body: "Every business got the same profile work first. That is what puts a business in the Map Pack, above the ordinary results." },
      { title: "Consistency is what Google checks", body: "Name, address and phone were made identical across the profile, the website and every listing, so Google can trust them." },
      { title: "Reviews are a system, not luck", body: "Each business now asks every customer, follows up after the job and replies to reviews, so the profile keeps getting stronger." },
      { title: "Local pages back up the profile", body: "Service pages written for the area, a map and local schema give Google a website that matches the profile." },
    ],
    nextSteps: [
      "Push each business into the top three for more of its tracked keywords.",
      "Keep weekly Business Profile posts going.",
      "Grow reviews every month with the follow-up system.",
      "Track calls and profile views to measure what the rankings bring in.",
    ],
    notes: [
      "Map Pack positions and keywords are as recorded in the project write-ups; dates and traffic figures aren't stated in text, so none are shown.",
      "The write-ups also list expected results (more calls, top-three rankings); those are goals, not results, and are left out here.",
    ],
  },
  {
    slug: "food-delivery",
    name: "Food Delivery Platform",
    period: "June 1 to 30, 2025",
    comparison: "Previous 30 days",
    market: "Canada",
    channel: "Google Ads: Search, Call ads, Performance Max",
    summary: [
      "June brought in 613 conversions at $3.52 each, on almost the same budget as the month before. Conversions rose 14% and cost per conversion fell 10.8%.",
      "Impressions halved, but the people who saw the ads clicked far more often: click-through rate rose 89.6% to 8.3%. Fewer, better-matched impressions did more work.",
      "Searches for the brand's own name were the single biggest source of conversions, and a city-plus-service search converted at 69.32%.",
    ],
    context:
      "A meal delivery service in one Canadian metro area. The account runs sales-focused search, generic and city-level search, call-only ads and Performance Max, all from one shared monthly budget of about $2,160.",
    kpis: [
      { label: "Impressions", value: "32K", change: "−49.0%", good: false },
      { label: "Clicks", value: "2.7K", change: "−3.3%", good: false },
      { label: "Click-through rate", value: "8.3%", change: "+89.6%", good: true },
      { label: "Average cost per click", value: "$0.80", change: "+5.2%", good: false },
      { label: "Conversions", value: "613.4", change: "+14.0%", good: true },
      { label: "Conversion rate", value: "12.8%", change: "+17.3%", good: true },
      { label: "Cost per conversion", value: "$3.52", change: "−10.8%", good: true },
      { label: "Spend", value: "$2.16K", change: "+1.7%" },
    ],
    tables: [
      {
        title: "Top ad groups by average cost per click",
        columns: ["Campaign type", "Avg. CPC", "Conversions", "Cost / conv.", "Conv. rate"],
        rows: [
          ["Sales search", "$1.15", "301.09", "$2.43", "47.3%"],
          ["Search, menu-specific", "$1.03", "1.98", "$14.03", "7.34%"],
          ["Search, generic", "$0.95", "64.91", "$7.77", "12.2%"],
          ["Local search, city A", "$0.89", "24.33", "$5.96", "14.9%"],
          ["Local search, city B", "$0.65", "22.39", "$3.29", "19.8%"],
          ["Call-only ads", "$0.64", "3", "$6.59", "9.68%"],
        ],
        note: "Ad group level, as the dashboard lists them. Conversion rates the dashboard cut off are shown to one decimal. Fractional conversions are Google Ads sharing credit between ads.",
      },
    ],
    charts: [
      { title: "Conversions", bars: [{ label: "Previous 30 days", value: 538.1, display: "538" }, { label: "June", value: 613.4, display: "613" }], note: prevNote },
      { title: "Cost per conversion", bars: [{ label: "Previous 30 days", value: 3.95, display: "$3.95" }, { label: "June", value: 3.52, display: "$3.52" }], note: prevNote },
      { title: "Conversions by ad group", bars: [{ label: "Sales search", value: 301.09, display: "301" }, { label: "Generic search", value: 64.91, display: "65" }, { label: "Local, city A", value: 24.33, display: "24" }, { label: "Local, city B", value: 22.39, display: "22" }], note: "Top four ad groups by conversions, from the dashboard." },
    ],
    findings: [
      { title: "Sales search carries the account", body: "One sales search ad group produced 301 conversions, about half the month's total, at $2.43 each and a conversion rate above 47%." },
      { title: "The brand name is the best keyword", body: "Searches for the business's own name produced 147.28 conversions at $2.78 each, converting 50.27% of clicks. Protecting that traffic is cheap and pays." },
      { title: "Local intent converts hardest", body: "A city-plus-service keyword converted 69.32% of clicks, at $1.51 per conversion. City-level ad groups ran at $3.29 to $5.96 per conversion." },
      { title: "Reach fell, results didn't", body: "Impressions fell 49% and clicks 3.3%, yet conversions rose 14%. That suggests tighter keywords and stronger ads are reaching people more likely to order." },
    ],
    nextSteps: [
      "Scale the sales search campaign: more budget and keyword variants, keeping tight match types.",
      "Tighten the generic and Performance Max campaigns with sharper audience signals and new creative.",
      "Pause or rebuild the low-volume call-only campaign and move its budget to search.",
      "Refresh Performance Max with seasonal images and headlines to lift its click-through rate.",
      "Test dynamic search ads and a display retargeting layer.",
      "Watch cost per click; if it keeps rising, compare Maximise Conversions with a target CPA.",
    ],
    notes: [
      "The report's written commentary quotes different account figures (for example $3.94 per conversion) from its own dashboard; this study uses the dashboard throughout.",
      "Conversions are as counted by the account's Google Ads conversion tracking; they include orders and calls.",
      "One month of data. Changes compare June with the previous 30 days and don't prove what caused them.",
    ],
  },
  {
    slug: "hvac-services",
    name: "HVAC Services Company",
    period: "June 1 to 30, 2025",
    comparison: "Previous 30 days",
    market: "United States",
    channel: "Google Ads: Search, Call ads, Retargeting, Performance Max",
    summary: [
      "June was a testing month. New Performance Max and retargeting campaigns pushed impressions up 890.8% and clicks up 1,019%, and conversions rose 21.2% to 120.",
      "The broader traffic converts less often, so the account's conversion rate fell to 3.7% and cost per conversion rose to $40.37. The search campaigns underneath kept converting at 33% to 39% of clicks.",
      "The HVAC contractor campaign was the most efficient: 49 conversions at $21.27 each.",
    ],
    context:
      "A heating and air conditioning contractor in the United States. Search campaigns cover AC installation and replacement, AC repair and maintenance, and HVAC contractor searches, backed by call ads. Performance Max and retargeting were added in June, and Google-hosted conversions were removed so only verified leads are counted.",
    kpis: [
      { label: "Impressions", value: "123K", change: "+890.8%", good: true },
      { label: "Clicks", value: "3.2K", change: "+1,019.0%", good: true },
      { label: "Click-through rate", value: "2.6%", change: "+12.7%", good: true },
      { label: "Average cost per click", value: "$1.49", change: "−85.7%", good: true },
      { label: "Conversions", value: "120", change: "+21.2%", good: true },
      { label: "Conversion rate", value: "3.7%", change: "−89.2%", good: false },
      { label: "Cost per conversion", value: "$40.37", change: "+32.3%", good: false },
      { label: "Spend", value: "$4.84K", change: "+60.3%" },
    ],
    tables: [
      {
        title: "Search campaigns",
        columns: ["Campaign", "Conversions", "Spend", "Cost / conv."],
        rows: [
          ["HVAC contractor", "49", "$1,042.21", "$21.27"],
          ["AC install & replacement", "34", "$1,497.80", "$44.05"],
          ["AC repair & maintenance", "33", "$1,282.33", "$38.86"],
        ],
        note: "Campaign totals added up from the dashboard's ad group rows.",
      },
      {
        title: "Search ad groups",
        columns: ["Ad group", "Avg. CPC", "Conversions", "Conv. rate", "Spend", "Cost / conv."],
        rows: [
          ["New AC installation", "$16.48", "32", "36.78%", "$1,433.79", "$44.81"],
          ["HVAC contractor", "$9.09", "32", "42.67%", "$681.97", "$21.31"],
          ["AC maintenance", "$14.06", "27", "36.99%", "$1,026.57", "$38.02"],
          ["Local HVAC", "$7.20", "17", "34%", "$360.24", "$21.19"],
          ["AC repair", "$8.82", "6", "20.69%", "$255.76", "$42.63"],
          ["AC replacement", "$16.00", "2", "50%", "$64.01", "$32.01"],
        ],
      },
      {
        title: "New campaigns, first weeks",
        columns: ["Campaign", "Clicks", "CTR", "Avg. CPC", "Conversions", "Conv. rate", "Cost / conv."],
        rows: [
          ["Performance Max (test)", "1,597", "2.69%", "$0.37", "4", "0.25%", "$146.26"],
          ["Retargeting", "1,329", "2.77%", "$0.33", "0", "–", "–"],
        ],
        note: "Performance Max had run for about two weeks at the time of the report.",
      },
    ],
    charts: [
      { title: "Conversions", bars: [{ label: "Previous 30 days", value: 99, display: "99" }, { label: "June", value: 120, display: "120" }], note: prevNote },
      { title: "Clicks", bars: [{ label: "Previous 30 days", value: 286, display: "286" }, { label: "June", value: 3200, display: "3.2K" }], note: prevNote },
      { title: "Cost per conversion by search campaign", bars: [{ label: "HVAC contractor", value: 21.27, display: "$21.27" }, { label: "AC repair", value: 38.86, display: "$38.86" }, { label: "AC install", value: 44.05, display: "$44.05" }], note: "From the dashboard's ad group rows." },
    ],
    findings: [
      { title: "Volume came from the new campaigns", body: "Performance Max and retargeting brought nearly 3,000 clicks at $0.33 to $0.37 each. That is cheap traffic, but colder: Performance Max converted 0.25% of clicks in its first weeks." },
      { title: "Search is where the leads are", body: "The three search campaigns produced 116 of the 120 conversions. HVAC contractor searches converted at $21.27, half the cost of installation searches." },
      { title: "Read the conversion rate with care", body: "The account rate fell 89.2% because new campaign types added thousands of clicks, not because search got worse. Removing Google-hosted conversions also means June's count is cleaner than earlier months'." },
      { title: "Installation is valuable but expensive", body: "AC installation clicks cost $16.48 on average. The ad group still converts 36.78% of clicks, so the work is lowering cost per click rather than cutting it." },
    ],
    nextSteps: [
      "Let Performance Max and retargeting finish learning on a small budget, then shift money to whichever segments convert.",
      "Keep scaling the HVAC contractor campaign, the most efficient source of leads.",
      "Lower installation cost per click with keyword-level review, new ad copy, location and schedule tests.",
      "Run call ads harder in peak service hours for people who want to phone straight away.",
      "Watch landing page behaviour for Performance Max and display traffic, which arrives with lower intent.",
    ],
    notes: [
      "The written commentary quotes some figures that disagree with the dashboard (for example $39.83 per conversion); this study uses the dashboard.",
      "Campaign totals are sums of the dashboard's ad group rows; the new campaigns' figures come from the report's campaign notes.",
      "Google-hosted conversions were removed this month, so conversion counts are not fully like-for-like with the previous period.",
    ],
  },
  {
    slug: "early-learning",
    name: "Early Learning Institution",
    period: "June 1 to 30, 2025",
    comparison: "Previous 30 days",
    market: "United States",
    channel: "Google Ads: Search, Performance Max, Smart campaign",
    summary: [
      "Conversions rose 51.2% to 65 and cost per conversion fell 25.3% to $17.29, on 13% more spend.",
      "A Performance Max campaign brought in 33 of the 65 conversions at $3.64 each. Searches for the centre's own name converted 39% of clicks at $5.76 per conversion.",
      "Four campaigns produced few or no conversions; they are the budget to recover next month.",
    ],
    context:
      "A childcare and early learning centre with more than one location. The account runs eight campaigns: enrolment search for childcare, daycare and infant care, a Performance Max campaign, a Smart campaign, a summer camp campaign and a staff hiring campaign.",
    kpis: [
      { label: "Impressions", value: "122K", change: "+36.4%", good: true },
      { label: "Clicks", value: "1.4K", change: "+5.7%", good: true },
      { label: "Click-through rate", value: "1.2%", change: "−22.5%", good: false },
      { label: "Average cost per click", value: "$0.80", change: "+6.8%", good: false },
      { label: "Conversions", value: "65", change: "+51.2%", good: true },
      { label: "Conversion rate", value: "4.6%", change: "+43.8%", good: true },
      { label: "Cost per conversion", value: "$17.29", change: "−25.3%", good: true },
      { label: "Spend", value: "$1.12K", change: "+13.0%" },
    ],
    tables: [
      {
        title: "Campaigns",
        columns: ["Campaign", "CTR", "Avg. CPC", "Conversions", "Conv. rate", "Cost / conv."],
        rows: [
          ["Performance Max", "0.70%", "–", "33", "13.87%", "$3.64"],
          ["Childcare centre (search)", "6.74%", "$2.88", "–", "17.47%", "$16.49"],
          ["Daycare (search)", "4.96%", "$2.40", "9", "11.84%", "$20.28"],
          ["Daycare centre (search)", "8.36%", "–", "4", "1.90%", "–"],
          ["Infant care (search)", "1.02%", "–", "–", "0.31%", "–"],
          ["Smart campaign", "0.80%", "$0.17", "0", "0%", "–"],
          ["Summer camp", "4.45%", "–", "0", "0%", "–"],
          ["Staff hiring", "16.39%", "–", "0", "0%", "–"],
        ],
        note: "From the report's campaign notes and dashboard. A dash means the report doesn't give the figure.",
      },
    ],
    charts: [
      { title: "Conversions", bars: [{ label: "Previous 30 days", value: 43, display: "43" }, { label: "June", value: 65, display: "65" }], note: prevNote },
      { title: "Cost per conversion", bars: [{ label: "Previous 30 days", value: 23.15, display: "$23.15" }, { label: "June", value: 17.29, display: "$17.29" }], note: prevNote },
      { title: "Cost per conversion by campaign", bars: [{ label: "Performance Max", value: 3.64, display: "$3.64" }, { label: "Childcare centre", value: 16.49, display: "$16.49" }, { label: "Daycare", value: 20.28, display: "$20.28" }], note: "From the report's campaign notes." },
    ],
    findings: [
      { title: "Performance Max did half the work", body: "33 conversions at $3.64 each, converting 13.87% of clicks. Its click-through rate is low (0.70%), which is normal for display placements; the conversions are what count." },
      { title: "Brand searches are the cheapest leads", body: "The brand ad group in the childcare centre campaign produced 16.5 conversions at $5.76 each, converting 39% of clicks." },
      { title: "Clicks without conversions point past the ad", body: "The daycare centre campaign drew an 8.36% click-through rate but converted 1.90%, and the hiring campaign drew 16.39% with no applications. When ads get clicks and pages don't convert, the problem is after the click." },
      { title: "Two campaigns spent with nothing to show", body: "The Smart campaign took 50K impressions at a 0.80% click-through rate and no conversions; summer camp converted nothing late in the season." },
    ],
    nextSteps: [
      "Put budget behind Performance Max, the childcare centre campaign and daycare search.",
      "Pause or restructure the Smart campaign, summer camp and hiring campaigns.",
      "Fix the daycare centre landing page: trust signals, a shorter form, a clearer next step.",
      "Audit infant care keywords and match types, and tighten location targeting.",
      "Refresh creative for Performance Max and search, where click-through rates are falling.",
    ],
    notes: [
      "Campaign figures come from the report's written notes; dashes mark figures the report doesn't state.",
      "One month of data. Changes compare June with the previous 30 days and don't prove what caused them.",
    ],
  },
  {
    slug: "chiropractic-wellness",
    name: "Chiropractic and Wellness Practice",
    period: "May 1 to 31, 2025",
    comparison: "Previous 31 days",
    market: "United States",
    channel: "Google Ads: Search, Display",
    summary: [
      "May brought in 65 conversions for $456.51, at $7.02 each. Click-through rate rose 71.6% while impressions fell by half.",
      "The search campaign produced 44 conversions, converting 23.66% of clicks. The display campaign added 21 at the lowest cost in the account, $6.30 each.",
      "Searches for the practice's own name converted almost half of clicks, at $3.59 per conversion.",
    ],
    context:
      "A chiropractic and wellness practice serving one local area. The account runs one search campaign, split into ad groups by treatment (chiropractic, walk-in visits, deep-tissue and other massage, accident care), and one display campaign.",
    kpis: [
      { label: "Impressions", value: "19K", change: "−51.0%", good: false },
      { label: "Clicks", value: "429", change: "−15.9%", good: false },
      { label: "Click-through rate", value: "2.2%", change: "+71.6%", good: true },
      { label: "Average cost per click", value: "$1.06", change: "+8.8%", good: false },
      { label: "Conversions", value: "65" },
      { label: "Conversion rate", value: "15.2%", change: "+13.6%", good: true },
      { label: "Cost per conversion", value: "$7.02", change: "−4.3%", good: true },
      { label: "Spend", value: "$456.51", change: "−8.5%" },
    ],
    tables: [
      {
        title: "Campaigns",
        columns: ["Campaign", "Impressions", "Clicks", "CTR", "Avg. CPC", "Spend", "Conversions", "Conv. rate", "Cost / conv."],
        rows: [
          ["Search", "1,515", "186", "12.28%", "$1.74", "$324.15", "44", "23.66%", "$7.37"],
          ["Display", "17,680", "243", "1.37%", "$0.54", "$132.37", "21", "8.64%", "$6.30"],
        ],
      },
      {
        title: "Search ad groups",
        columns: ["Ad group", "Avg. CPC", "Conversions", "Conv. rate", "Spend", "Cost / conv."],
        rows: [
          ["Chiropractic (brand-name searches)", "$1.75", "17", "48.57%", "$61.11", "$3.59"],
          ["Chiropractic (generic)", "$2.12", "12", "17.65%", "$144.45", "$12.04"],
          ["Walk-in chiropractic", "$1.32", "10", "14.93%", "$88.44", "$8.84"],
          ["Deep-tissue massage", "$2.20", "3", "27.27%", "$24.15", "$8.05"],
          ["Massage", "$1.20", "2", "40%", "$5.99", "$3.00"],
          ["Accident care", "–", "0", "0%", "$0", "–"],
        ],
      },
    ],
    charts: [
      { title: "Conversions by campaign", bars: [{ label: "Search", value: 44, display: "44" }, { label: "Display", value: 21, display: "21" }], note: "From the dashboard." },
      { title: "Cost per conversion by campaign", bars: [{ label: "Search", value: 7.37, display: "$7.37" }, { label: "Display", value: 6.3, display: "$6.30" }], note: "From the dashboard." },
      { title: "Search conversions by ad group", bars: [{ label: "Brand", value: 17, display: "17" }, { label: "Generic", value: 12, display: "12" }, { label: "Walk-in", value: 10, display: "10" }, { label: "Massage", value: 5, display: "5" }], note: "Massage combines the deep-tissue and general massage ad groups." },
    ],
    findings: [
      { title: "Search is the lead engine", body: "Search converted 23.66% of clicks, nearly one in four, and produced two thirds of conversions. Its 12.28% click-through rate is high for search." },
      { title: "Display is the cheapest source", body: "Display converted less often (8.64%), but at $0.54 a click it delivered conversions at $6.30, the lowest cost in the account." },
      { title: "Brand searches convert at almost 50%", body: "People searching the practice by name converted 48.57% of the time at $3.59 each. Walk-in searches added 10 conversions at $8.84." },
      { title: "Smaller reach, better aim", body: "Impressions fell 51% and clicks 15.9%, but click-through rate rose 71.6% and conversion rate 13.6%. That suggests the ads that ran reached people more ready to book." },
    ],
    nextSteps: [
      "Move budget into search, adding high-intent treatment keywords, while keeping display funded for cheap conversions and awareness.",
      "Test new search ad copy from the best headlines, and fresh display banners with stronger calls to action.",
      "Start a remarketing campaign for visitors who didn't book.",
      "Check impression share and auction insights before raising budgets.",
      "Track micro-conversions such as form starts to see where visitors drop off.",
    ],
    notes: [
      "The report states conversions rose 400% against the previous 31 days, but its other changes don't reconcile with that figure, so this study shows May's results without a month-on-month comparison for conversions.",
      "Campaign and ad group figures are from the dashboard and add up to the account totals.",
    ],
  },
  {
    slug: "energy-services",
    name: "Energy Services Business",
    period: "June 1 to 30, 2025",
    comparison: "Previous 30 days",
    market: "United States",
    channel: "Google Ads: Search",
    summary: [
      "June produced 38 conversions on $831.75 of spend. Conversions rose 18.8% while spend fell 7.1%.",
      "The AC and heating campaign was the standout: 25 conversions at $13.09 each, converting 27.47% of clicks, with a 15.64% click-through rate.",
      "Clicks fell 22.6% and click-through rate halved, so the ads themselves need work even as lead quality improved.",
    ],
    context:
      "A home energy business offering air conditioning, heating and HVAC repair, alongside outdoor grills and whole-home services. The account is search only: an AC and heating campaign, an HVAC repair campaign and two small campaigns for its other lines.",
    kpis: [
      { label: "Impressions", value: "14K", change: "+64.2%", good: true },
      { label: "Clicks", value: "284", change: "−22.6%", good: false },
      { label: "Click-through rate", value: "2.1%", change: "−52.9%", good: false },
      { label: "Average cost per click", value: "$2.93", change: "+20.0%", good: false },
      { label: "Conversions", value: "38", change: "+18.8%", good: true },
      { label: "Conversion rate", value: "13.3%", change: "+171.9%", good: true },
      { label: "Cost per conversion", value: "$21.89", change: "−56.0%", good: true },
      { label: "Spend", value: "$831.75", change: "−7.1%" },
    ],
    tables: [
      {
        title: "Campaigns",
        columns: ["Campaign", "Impressions", "Clicks", "CTR", "Avg. CPC", "Conversions", "Conv. rate", "Spend", "Cost / conv."],
        rows: [
          ["AC & heating", "–", "–", "15.64%", "–", "25", "27.47%", "$327.29", "$13.09"],
          ["HVAC repair", "1,489", "36", "2.42%", "$9.72", "13", "36.11%", "–", "$26.93"],
        ],
        note: "From the report's campaign notes. Two smaller campaigns (grills, whole-home services) spent $10.64 between them and converted nothing.",
      },
      {
        title: "Top ad groups",
        columns: ["Ad group", "Avg. CPC", "Conversions", "Conv. rate", "Spend", "Cost / conv."],
        rows: [
          ["AC & heating (brand-name searches)", "$3.91", "24", "32%", "$293.11", "$12.21"],
          ["AC repair", "$9.60", "10", "40%", "$239.95", "$23.99"],
          ["HVAC repair", "$10.01", "3", "27.27%", "$110.09", "$36.70"],
          ["AC & heating (generic)", "$2.61", "1", "7.69%", "$33.90", "$33.90"],
        ],
      },
    ],
    charts: [
      { title: "Conversions by campaign", bars: [{ label: "AC & heating", value: 25, display: "25" }, { label: "HVAC repair", value: 13, display: "13" }], note: "From the report's campaign notes." },
      { title: "Cost per conversion by campaign", bars: [{ label: "AC & heating", value: 13.09, display: "$13.09" }, { label: "HVAC repair", value: 26.93, display: "$26.93" }, { label: "Whole account", value: 21.89, display: "$21.89" }], note: "From the report's campaign notes and dashboard." },
      { title: "Conversions by ad group", bars: [{ label: "AC & heating, brand", value: 24, display: "24" }, { label: "AC repair", value: 10, display: "10" }, { label: "HVAC repair", value: 3, display: "3" }, { label: "AC & heating, generic", value: 1, display: "1" }], note: "From the dashboard's ad group rows." },
    ],
    findings: [
      { title: "Fewer visitors, more leads", body: "Clicks fell 22.6% but conversions rose 18.8% and conversion rate reached 13.3%. The people who did click were much more likely to get in touch." },
      { title: "AC and heating is the hero campaign", body: "25 of 38 conversions at $13.09 each, with brand-name searches inside it converting 32% of clicks at $12.21." },
      { title: "Repair clicks cost three times as much", body: "HVAC repair converts well (36.11%) but pays $9.72 a click and draws a 2.42% click-through rate, so most people who see those ads skip them." },
      { title: "More impressions, weaker ads", body: "Impressions rose 64.2% while click-through rate fell 52.9%: the ads reached more people than they convinced. Copy and targeting need a refresh." },
    ],
    nextSteps: [
      "Move more budget to the AC and heating campaign and widen it with related services and keywords.",
      "Split HVAC repair into focused ad groups (emergency, same-day) with their own copy.",
      "Pause or rework high-cost repair keywords with weak engagement.",
      "Test urgent local terms such as emergency and 24/7 repair.",
      "Add sitelinks, callouts and structured snippets to win back click-through rate.",
      "If cost per click keeps rising, move to automated bidding with a target CPA.",
    ],
    notes: [
      "The report's month-on-month changes don't all reconcile with each other, so this study charts June's campaign results rather than a previous-period comparison.",
      "One month of data. Changes compare June with the previous 30 days and don't prove what caused them.",
    ],
  },
  {
    slug: "pool-solar-services",
    name: "Pool and Solar Services Provider",
    period: "June 1 to 30, 2025",
    comparison: "Previous 30 days",
    market: "United States",
    channel: "Google Ads: Search",
    summary: [
      "One search campaign reached 299.3% more impressions and 219.4% more clicks in June, and turned 9.1% of those clicks into conversions.",
      "Cost per conversion fell 31.4% to $56.02, a sound figure for a high-ticket service like pool construction.",
      "New-pool searches converted at $21.80 each, a quarter of the cost of renovation searches.",
    ],
    context:
      "A pool, spa and solar company selling pool renovations and new pool construction. The whole account is one search campaign with two ad groups.",
    kpis: [
      { label: "Impressions", value: "2K", change: "+299.3%", good: true },
      { label: "Clicks", value: "99", change: "+219.4%", good: true },
      { label: "Click-through rate", value: "5.7%", change: "−20.0%", good: false },
      { label: "Average cost per click", value: "$5.09", change: "−3.3%", good: true },
      { label: "Conversions", value: "9" },
      { label: "Conversion rate", value: "9.1%", change: "+40.9%", good: true },
      { label: "Cost per conversion", value: "$56.02", change: "−31.4%", good: true },
      { label: "Spend", value: "$504.20", change: "+208.9%" },
    ],
    tables: [
      {
        title: "Ad groups",
        columns: ["Ad group", "Avg. CPC", "Conversions", "Conv. rate", "Spend", "Cost / conv."],
        rows: [
          ["Pool renovation", "$5.35", "5", "6.41%", "$417.00", "$83.40"],
          ["New pool construction", "$4.15", "4", "19.05%", "$87.20", "$21.80"],
        ],
        note: "The two ad groups add up to the account totals.",
      },
    ],
    charts: [
      { title: "Clicks", bars: [{ label: "Previous 30 days", value: 31, display: "31" }, { label: "June", value: 99, display: "99" }], note: prevNote },
      { title: "Cost per conversion", bars: [{ label: "Previous 30 days", value: 81.66, display: "$81.66" }, { label: "June", value: 56.02, display: "$56.02" }], note: prevNote },
      { title: "Cost per conversion by ad group", bars: [{ label: "New pools", value: 21.8, display: "$21.80" }, { label: "Renovation", value: 83.4, display: "$83.40" }], note: "From the dashboard." },
    ],
    findings: [
      { title: "Visibility turned into visits", body: "Impressions up 299.3% and clicks up 219.4%: the extra reach was noticed, not wasted. Click-through rate stayed healthy at 5.7%." },
      { title: "New-build intent is the efficient lead", body: "New pool construction converted 19.05% of clicks at $21.80 each; renovation converted 6.41% at $83.40." },
      { title: "One campaign is a single point of failure", body: "With everything in one campaign there is no retargeting, no seasonal offer and no brand campaign to fall back on if performance dips." },
      { title: "Early signs of ad fatigue", body: "Click-through rate fell 20% as reach grew, so headlines and extensions need refreshing before results plateau." },
    ],
    nextSteps: [
      "Launch a retargeting campaign to bring back visitors who didn't enquire.",
      "Refresh ad copy and add sitelinks, callouts and structured snippets; test pain-point against benefit-led messages.",
      "Add a second campaign by funnel stage: broad ideas searches on top, high-intent builder searches at the bottom.",
      "With conversion data now in place, test Maximise Conversions or a target CPA.",
    ],
    notes: [
      "The dashboard shows no comparable conversion count for the previous period, so conversions are reported for June only.",
      "Small numbers: nine conversions in the month, so single leads move the rates a lot.",
    ],
  },
  {
    slug: "pest-management",
    name: "Pest Management Company",
    period: "June 1 to 30, 2025",
    comparison: "Previous 30 days",
    market: "United States",
    channel: "Google Ads: Search, Call ads",
    summary: [
      "Impressions fell 23.2% in June, yet conversions rose 16.7% to 21 and cost per conversion fell 10.2% to $29.13.",
      "Spend rose only 4.8%. Click-through rate rose 16% and conversion rate 30.9%: the ads that showed were more relevant and the clicks more serious.",
      "The pest control and termite campaigns produced every conversion, at $26.68 and $24.07 each.",
    ],
    context:
      "A pest and termite control company serving customers in one US region. The account runs a pest control search campaign (with a brand ad group), a termite control search campaign and a call campaign.",
    kpis: [
      { label: "Impressions", value: "66K", change: "−23.2%", good: false },
      { label: "Clicks", value: "911", change: "−10.9%", good: false },
      { label: "Click-through rate", value: "1.4%", change: "+16.0%", good: true },
      { label: "Average cost per click", value: "$0.70", change: "+17.5%", good: false },
      { label: "Conversions", value: "21", change: "+16.7%", good: true },
      { label: "Conversion rate", value: "2.3%", change: "+30.9%", good: true },
      { label: "Cost per conversion", value: "$29.13", change: "−10.2%", good: true },
      { label: "Spend", value: "$611.69", change: "+4.8%" },
    ],
    tables: [
      {
        title: "Campaigns",
        columns: ["Campaign", "Impressions", "Clicks", "CTR", "Avg. CPC", "Conversions", "Conv. rate", "Cost / conv."],
        rows: [
          ["Pest control (search)", "773", "38", "4.92%", "$8.43", "12", "31.58%", "$26.68"],
          ["Termite control (search)", "450", "32", "7.11%", "$6.77", "9", "–", "$24.07"],
        ],
        note: "From the report's campaign notes. Together they produced all 21 conversions.",
      },
    ],
    charts: [
      { title: "Conversions", bars: [{ label: "Previous 30 days", value: 18, display: "18" }, { label: "June", value: 21, display: "21" }], note: prevNote },
      { title: "Cost per conversion", bars: [{ label: "Previous 30 days", value: 32.44, display: "$32.44" }, { label: "June", value: 29.13, display: "$29.13" }], note: prevNote },
      { title: "Cost per conversion by campaign", bars: [{ label: "Termite", value: 24.07, display: "$24.07" }, { label: "Pest control", value: 26.68, display: "$26.68" }, { label: "Whole account", value: 29.13, display: "$29.13" }], note: "From the report's campaign notes and dashboard." },
    ],
    findings: [
      { title: "Less reach, more leads", body: "Impressions fell 23.2% and clicks 10.9%, but conversions rose 16.7%. That suggests the budget is going to keywords and audiences that act." },
      { title: "Pest control converts one click in three", body: "The pest control campaign turned 31.58% of clicks into leads and produced over 57% of conversions. Its brand ad group converted 58.82% of clicks at $13.28." },
      { title: "Termite control is the most efficient", body: "9 conversions at $24.07 each, with a 7.11% click-through rate on just 450 impressions." },
      { title: "Clicks are getting dearer", body: "Average cost per click rose 17.5%, and top pest keywords cost $6 to $9 a click. Cost per conversion is in a good place, but needs watching as budgets grow." },
    ],
    nextSteps: [
      "Rebuild lost impressions: test phrase and broad match with tight negatives, bring back paused ad groups, add local modifiers.",
      "Move budget into the pest control and termite campaigns gradually, protecting cost per lead.",
      "Keep A/B testing ad copy, especially where clicks are expensive.",
      "Review bidding: Maximise Conversions with a target CPA, or enhanced CPC, plus device and time-of-day adjustments.",
      "Study landing page behaviour to repeat what lifted conversion rate on weaker pages.",
      "Keep a close eye on cost per conversion as budgets shift.",
    ],
    notes: [
      "Campaign figures come from the report's campaign notes; the termite campaign's conversion rate isn't stated.",
      "One month of data. Changes compare June with the previous 30 days and don't prove what caused them.",
    ],
  },
];

export const findReport = (slug: string) => REPORTS.find((r) => r.slug === slug);

// NyxGen's own /work projects as full reports. The content is already public on the site; the PDF is what's gated.
import { CASE_STUDIES, isReal, type Metric } from "../../../nyxgenit-website/src/lib/work";
const fmt = (m: Metric) => `${m.prefix ?? ""}${m.value}${m.suffix ?? ""}`;
for (const c of CASE_STUDIES) {
  const charts: Chart[] = (c.charts ?? []).map((ch) => ({
    title: ch.title,
    bars: (ch.points ?? []).map((p) => ({ label: p.label, value: p.value, display: String(p.value) })),
    note: "As reported for this project.",
  }));
  if (c.graph?.kind === "bars") charts.push({ title: c.graph.caption, bars: c.graph.bars, note: "As reported for this project." });
  if (c.graph?.kind === "ring") charts.push({ title: c.graph.caption, bars: c.graph.rings.map((r) => ({ ...r, display: `${r.value}%` })), note: "Survey figures that shaped the brief." });
  REPORTS.push({
    slug: c.slug,
    name: c.title.split(":")[0]!,
    period: "Client project",
    comparison: "Before the project",
    market: c.client,
    channel: c.tag,
    summary: [c.summary],
    context: c.intro,
    kpis: [...(c.kpis ?? []), ...c.metrics].filter(isReal).map((m) => ({ label: m.label, value: fmt(m) })),
    tables: [
      { title: "The challenge", columns: ["What stood in the way"], rows: c.challenges.map((x) => [x]) },
      { title: "What we built", columns: ["The work"], rows: c.solution.map((x) => [x]) },
    ],
    charts,
    findings: c.results.map((r) => ({ title: r, body: "" })),
    nextSteps: ["Book a free call to talk through a project like this one."],
    notes: ["NyxGen's own project write-up; figures as supplied by the NyxGen team."],
  });
}
