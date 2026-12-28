/**
 * Service and industry catalogue. Each entry gets its own page:
 *   /services/<slug>     (CatalogServicePage)
 *   /industries/<slug>   (IndustryPage)
 * Categories map every service back to one of the six core service pages.
 */
import { PALETTE } from "@/lib/brand";

export type CatalogItem = {
  slug: string;
  name: string;
  intro: string;
  points: [string, string, string, string];
};

export type Category = {
  key: string;
  label: string;
  hub: { href: string; label: string };
  color: string;
  blurb: string;
  process: [string, string][];
  items: CatalogItem[];
};

const s = (slug: string, name: string, intro: string, points: [string, string, string, string]): CatalogItem => ({ slug, name, intro, points });

const MARKETING = { href: "/digital-marketing", label: "Digital & Social Marketing" };
const SOFTWARE = { href: "/web-software", label: "Web & Software Development" };
const CRM = { href: "/hubspot-crm", label: "HubSpot / Salesforce / Marketo" };
const AI = { href: "/ai-integration", label: "AI Integration" };
const LEADS = { href: "/lead-closing", label: "Lead Closing" };

const SEO_PROCESS: [string, string][] = [
  ["Audit", "Crawl, rankings, competitors and analytics reviewed before anything changes."],
  ["Plan", "A prioritised roadmap: fixes, pages, content and links, ranked by impact."],
  ["Execute", "We ship the work: technical fixes, content and outreach, every month."],
  ["Report", "Rankings, traffic and leads in one dashboard, with a monthly review call."],
];
const ADS_PROCESS: [string, string][] = [
  ["Audit", "Account structure, tracking and wasted spend reviewed first."],
  ["Build", "Campaigns, audiences, creative and conversion tracking set up properly."],
  ["Optimise", "Bids, keywords, audiences and creative tuned every week."],
  ["Report", "Spend, cost per lead and revenue reported plainly, every month."],
];
const BUILD_PROCESS: [string, string][] = [
  ["Discover", "Goals, users and requirements agreed in a written scope."],
  ["Design", "Wireframes and UI designs you approve before code is written."],
  ["Build", "Development in short sprints with a staging link you can test."],
  ["Launch & support", "Launch, monitoring, fixes and improvements after go-live."],
];
const AI_PROCESS: [string, string][] = [
  ["Assess", "Your data, tools and processes reviewed for real AI use cases."],
  ["Prototype", "A working pilot on your own data, measured against a baseline."],
  ["Deploy", "Production rollout with security, logging and human checkpoints."],
  ["Improve", "Monitoring, evaluation and retraining as your business changes."],
];
const CRM_PROCESS: [string, string][] = [
  ["Audit", "Your current CRM, data and sales process mapped end to end."],
  ["Configure", "Pipelines, properties, automation and integrations built to fit."],
  ["Migrate & train", "Clean data migration and role-based team training."],
  ["Optimise", "Ongoing admin, reporting and automation improvements."],
];
const LEAD_PROCESS: [string, string][] = [
  ["Define", "Ideal customer profile, offer and qualification criteria agreed."],
  ["Build lists", "Verified contacts and accounts that match the profile."],
  ["Run outreach", "Email, LinkedIn and calls, with replies handled by people."],
  ["Hand over", "Qualified meetings booked straight into your calendar and CRM."],
];
const TEAM_PROCESS: [string, string][] = [
  ["Scope", "Roles, skills, hours and reporting agreed up front."],
  ["Match", "Vetted specialists matched to your stack and time zone."],
  ["Onboard", "Access, tools and workflows set up in the first week."],
  ["Deliver", "Daily progress, weekly reviews and a single point of contact."],
];

export const CATEGORIES: Category[] = [
  {
    key: "seo",
    label: "SEO & AI Search",
    hub: MARKETING,
    color: PALETTE.orange,
    blurb: "Rank in Google and get cited by ChatGPT, Gemini and Perplexity.",
    process: SEO_PROCESS,
    items: [
      s("seo-services", "SEO Services", "Search engine optimisation that grows organic traffic and leads from Google, built on technical fixes, useful content and earned links.", ["Technical SEO and site health fixes", "Keyword research and content plan", "On-page optimisation of key pages", "Monthly ranking and lead reporting"]),
      s("technical-seo", "Technical SEO", "We fix what stops search engines crawling, rendering and indexing your site, so your content can actually rank.", ["Crawl, index and render audit", "Site speed and Core Web Vitals fixes", "Schema markup and canonical setup", "Redirect, sitemap and robots.txt cleanup"]),
      s("seo-audit", "SEO Audit", "A full review of your site's technical health, content and backlinks, with a prioritised list of what to fix first.", ["Technical crawl of every page", "Content gaps against competitors", "Backlink profile and risk review", "Prioritised fix list with effort estimates"]),
      s("local-seo", "Local SEO", "Show up in the map pack and local searches when nearby customers look for what you sell.", ["Google Business Profile optimisation", "Local citations and NAP consistency", "Location page content", "Review generation and response plan"]),
      s("enterprise-seo", "Enterprise SEO", "SEO for large sites with thousands of pages, multiple teams and strict release processes.", ["Templated fixes across page types", "Log-file and crawl-budget analysis", "Governance and release checklists", "Executive-level reporting"]),
      s("b2b-seo", "B2B SEO", "Search strategy for long sales cycles: rank for the problems your buyers research, then turn visits into pipeline.", ["Buyer-intent keyword mapping", "Solution and comparison pages", "Content that supports sales conversations", "Organic pipeline tracking in your CRM"]),
      s("ecommerce-seo", "E-commerce SEO", "Category and product pages that rank and convert, with technical foundations that scale with your catalogue.", ["Category and product page optimisation", "Faceted navigation and duplicate control", "Product schema and rich results", "Internal linking across the catalogue"]),
      s("shopify-seo", "Shopify SEO", "SEO built around Shopify's structure: collections, products, apps and theme speed.", ["Collection and product optimisation", "Theme speed and app bloat review", "Structured data for products", "Blog and content for buyer questions"]),
      s("woocommerce-seo", "WooCommerce SEO", "Technical and on-page SEO for WooCommerce stores running on WordPress.", ["Product and category optimisation", "Plugin and performance review", "Schema and sitemap setup", "Content plan for organic sales"]),
      s("wordpress-seo", "WordPress SEO", "Get more from WordPress: clean structure, fast pages and content that ranks.", ["Theme and plugin performance audit", "SEO plugin configured properly", "Internal linking and taxonomy cleanup", "Page templates optimised for search"]),
      s("wix-seo", "Wix SEO", "Make the most of Wix's SEO tools with the right structure, content and settings.", ["Site structure and URL review", "Page titles, meta and headings", "Speed and image optimisation", "Content plan for local and service terms"]),
      s("bigcommerce-seo", "BigCommerce SEO", "Search optimisation for BigCommerce stores, from faceted search to product schema.", ["Category and product optimisation", "Faceted search and duplicate control", "Rich results for products", "Speed and theme review"]),
      s("ai-seo", "AI SEO", "SEO that uses AI to work faster, with people checking every recommendation and every word.", ["AI-assisted keyword and gap analysis", "Content briefs reviewed by editors", "Automated technical monitoring", "Human-approved publishing"]),
      s("answer-engine-optimisation", "Answer Engine Optimisation (AEO)", "Structure your content so search engines and AI assistants can lift it as the direct answer.", ["Question research for your market", "Answer-first content structure", "FAQ and HowTo schema", "Featured snippet tracking"]),
      s("generative-engine-optimisation", "Generative Engine Optimisation (GEO)", "Increase how often AI tools like ChatGPT, Gemini and Perplexity mention and cite your brand.", ["AI visibility baseline across tools", "Entity and brand consistency fixes", "Citable, source-worthy content", "Mention and citation tracking"]),
      s("chatgpt-seo", "ChatGPT SEO", "Get your brand recommended in ChatGPT answers for the questions your buyers ask.", ["Prompt research for your category", "Content and entities ChatGPT can cite", "Third-party mention building", "Monthly visibility tracking"]),
      s("gemini-seo", "Gemini SEO", "Optimise for Google's Gemini and AI Overviews, where search and AI answers meet.", ["AI Overview visibility audit", "Content structured for extraction", "Schema and entity signals", "Tracking of AI Overview citations"]),
      s("perplexity-seo", "Perplexity SEO", "Become a source Perplexity cites when people research your market.", ["Source and citation analysis", "Fact-dense, well-referenced pages", "PR and mentions on cited sites", "Citation tracking over time"]),
      s("llm-seo", "LLM SEO", "Improve how large language models describe and recommend your brand across AI tools.", ["Brand perception audit across LLMs", "Entity data and knowledge-graph fixes", "Content that answers model-style queries", "Visibility reporting by tool"]),
      s("agentic-ai-seo", "Agentic AI SEO", "Make your site easy for AI agents to read, compare and act on when they shop or research for users.", ["Machine-readable product and service data", "Clean, structured page templates", "Schema for actions and offers", "Agent crawl testing"]),
      s("gen-ai-seo", "Generative AI SEO", "Use generative AI in your SEO workflow safely, at scale, without publishing low-quality content.", ["AI content workflow with editorial review", "Brand voice and fact-check guardrails", "Programmatic pages done carefully", "Quality monitoring after publish"]),
      s("seo-ai-agents", "SEO AI Agents", "Custom AI agents that handle repetitive SEO tasks such as monitoring, reporting and briefs.", ["Automated rank and issue monitoring", "Agent-written content briefs", "Alerting for traffic drops", "Human approval before changes go live"]),
      s("ai-visibility-audit", "AI Visibility Audit", "Find out how ChatGPT, Gemini, Perplexity and AI Overviews talk about your brand today.", ["Brand queries tested across AI tools", "Competitor share of voice", "Accuracy issues and sources found", "Action plan to improve visibility"]),
      s("search-everywhere-optimisation", "Search Everywhere Optimisation", "Be found wherever people search: Google, YouTube, Amazon, social platforms and AI assistants.", ["Channel-by-channel search audit", "Content adapted per platform", "Unified keyword and topic map", "Cross-platform visibility reporting"]),
      s("sxo", "Search Experience Optimisation (SXO)", "Combine SEO with UX so the visitors you win from search actually convert.", ["Search intent matched to page layout", "UX and conversion review of top pages", "Speed and mobile usability fixes", "Rankings and conversions tracked together"]),
      s("zero-click-marketing", "Zero-Click Marketing", "Win attention in search results and AI answers even when people don't click through.", ["Featured snippets and knowledge panels", "Brand-building in SERP features", "Social and platform-native content", "Visibility metrics beyond clicks"]),
      s("multilingual-seo", "Multilingual SEO", "Rank in multiple languages and countries with the right site structure and localised content.", ["hreflang and international structure", "Localised keyword research", "Native-quality content adaptation", "Country-level performance reporting"]),
      s("youtube-seo", "YouTube SEO", "Get your videos found on YouTube and in Google video results.", ["Keyword and topic research for video", "Titles, descriptions and chapters", "Thumbnail and retention advice", "Channel growth reporting"]),
      s("reddit-seo", "Reddit SEO", "Build an honest presence in the Reddit threads that rank in Google and feed AI answers.", ["Subreddit and thread research", "Helpful, rule-following participation", "Brand mention monitoring", "Traffic and visibility tracking"]),
      s("amazon-seo", "Amazon SEO", "Rank higher in Amazon search with listings that convert.", ["Keyword research for Amazon", "Title, bullet and description rewrites", "A+ content and image guidance", "Ranking and sales tracking"]),
      s("app-store-optimisation", "App Store Optimisation", "More installs from the App Store and Google Play through better rankings and listings.", ["Keyword research for app stores", "Title, subtitle and description", "Screenshot and preview guidance", "Ratings and review strategy"]),
      s("seo-website-migration", "SEO Website Migration", "Move to a new site, platform or domain without losing your rankings.", ["URL mapping and redirect plan", "Pre-launch staging audit", "Launch-day monitoring", "Post-migration recovery checks"]),
      s("google-penalty-recovery", "Google Penalty Recovery", "Diagnose and recover from manual actions and algorithm drops.", ["Traffic drop and penalty diagnosis", "Toxic link review and disavow", "Content quality fixes", "Reconsideration request if needed"]),
      s("core-web-vitals", "Core Web Vitals Optimisation", "Faster pages that pass Google's Core Web Vitals and keep visitors on your site.", ["LCP, INP and CLS diagnosis", "Image, font and script optimisation", "Server and caching improvements", "Field-data monitoring"]),
      s("google-business-profile", "Google Business Profile Optimisation", "A complete, active Google Business Profile that wins more calls and visits.", ["Profile setup and category review", "Photos, services and products", "Posts and Q&A management", "Review response workflow"]),
      s("custom-seo-reporting", "Custom SEO Reporting", "Clear dashboards that tie rankings and traffic to leads and revenue.", ["Looker Studio or HubSpot dashboards", "Search Console and GA4 connected", "Lead and revenue attribution", "Automated monthly summaries"]),
      s("google-analytics-consulting", "Google Analytics Consulting", "GA4 set up correctly, so you can trust your numbers and make decisions from them.", ["GA4 audit and configuration", "Event and conversion tracking", "Tag Manager setup", "Custom reports for your team"]),
      s("link-building", "Link Building", "Earn relevant, high-quality backlinks that build authority without risking penalties.", ["Link gap analysis against competitors", "Content assets worth linking to", "Manual, relevant outreach", "Monthly link reporting"]),
      s("guest-posting", "Guest Posting", "Useful articles placed on relevant, real publications in your industry.", ["Publication research and vetting", "Article writing and editing", "Editorial outreach", "Placement and link reporting"]),
      s("digital-pr", "Digital PR", "Stories, data and expert comment that earn coverage and authoritative links.", ["Newsworthy angles and data stories", "Journalist outreach", "Expert commentary placements", "Coverage and link tracking"]),
      s("haro-link-building", "HARO-Style Expert Placements", "Get quoted as an expert in articles by responding to journalist requests.", ["Journalist request monitoring", "Expert responses drafted for approval", "Placement tracking", "Authority links from news sites"]),
      s("seo-for-small-business", "SEO for Small Business", "Affordable, focused SEO for small businesses that need leads, not jargon.", ["Local and service keyword focus", "Google Business Profile setup", "Key page optimisation", "Simple monthly reporting"]),
    ],
  },
  {
    key: "ads",
    label: "Paid Advertising",
    hub: MARKETING,
    color: PALETTE.orange,
    blurb: "Search, social, shopping and video ads managed for cost per lead.",
    process: ADS_PROCESS,
    items: [
      s("ppc-management", "PPC Management", "Pay-per-click campaigns built and managed to lower your cost per lead and grow revenue.", ["Account audit and restructure", "Keyword and audience strategy", "Ad copy and landing page testing", "Weekly bid and budget optimisation"]),
      s("google-ads", "Google Ads", "Search, Performance Max, Display and YouTube campaigns on Google, managed for results.", ["Search and Performance Max campaigns", "Conversion tracking and GA4 import", "Negative keyword management", "Monthly performance review"]),
      s("performance-max", "Performance Max Management", "Get control and clarity from Google's Performance Max campaigns.", ["Asset groups and audience signals", "Feed and creative optimisation", "Brand and search cannibalisation checks", "Placement and insight reporting"]),
      s("bing-ads", "Microsoft (Bing) Ads", "Reach Bing and Microsoft audiences, often at a lower cost per click than Google.", ["Google campaign import and cleanup", "LinkedIn profile targeting", "Bid and budget optimisation", "Conversion tracking"]),
      s("facebook-ads", "Facebook Ads", "Facebook campaigns that find buyers, built on strong creative and accurate tracking.", ["Audience and lookalike strategy", "Creative testing framework", "Pixel and Conversions API setup", "Weekly optimisation"]),
      s("instagram-ads", "Instagram Ads", "Feed, Stories and Reels ads that look native and drive action.", ["Reels and Stories creative", "Audience targeting", "Shoppable ads setup", "Creative performance reporting"]),
      s("linkedin-ads", "LinkedIn Ads", "Reach decision-makers by job title, company and industry.", ["Account-based targeting", "Lead Gen Forms and CRM sync", "Thought-leader and document ads", "Pipeline-based reporting"]),
      s("youtube-ads", "YouTube Ads", "Video campaigns that build awareness and drive action at a controlled cost.", ["In-stream and Shorts campaigns", "Audience and placement targeting", "Video creative guidance", "View-through and conversion tracking"]),
      s("tiktok-ads", "TikTok Ads", "TikTok campaigns built around native, creator-style content.", ["Creator-style creative", "Spark Ads and audience targeting", "Pixel and events setup", "Creative fatigue monitoring"]),
      s("pinterest-ads", "Pinterest Ads", "Reach people planning purchases with Pinterest's visual ads.", ["Shopping and catalogue ads", "Interest and keyword targeting", "Pin creative production", "Conversion tracking"]),
      s("amazon-ads", "Amazon Ads", "Sponsored Products, Brands and Display campaigns managed for profitable sales.", ["Campaign structure and keyword harvesting", "ACoS and TACoS targets", "Sponsored Brands creative", "Weekly bid optimisation"]),
      s("shopping-ads", "Shopping Ads", "Product ads in Google Shopping driven by a clean, optimised feed.", ["Merchant Center setup and fixes", "Feed titles and attributes optimised", "Shopping and PMax campaigns", "Product-level profit reporting"]),
      s("google-product-listing-ads", "Google Product Listing Ads", "Product listing ads that put your products, prices and images at the top of Google.", ["Feed optimisation", "Product grouping and bidding", "Free listings enabled", "ROAS reporting by product"]),
      s("remarketing-ads", "Remarketing Ads", "Bring back visitors who didn't buy the first time, across Google and social.", ["Audience segments by behaviour", "Dynamic product remarketing", "Frequency and exclusion rules", "Incremental conversion tracking"]),
      s("google-local-service-ads", "Google Local Services Ads", "Pay per lead with the Google Guaranteed or Screened badge at the top of local search.", ["Account setup and verification", "Service areas and job types", "Lead dispute handling", "Review and ranking improvement"]),
      s("google-local-business-ads", "Google Local Business Ads", "Local search and map ads that drive calls, directions and store visits.", ["Location extensions and map ads", "Call tracking", "Radius and schedule targeting", "Store visit reporting"]),
      s("google-ads-with-business-profile", "Google Ads with Business Profile", "Run Google Ads linked to your Business Profile to drive local calls and visits.", ["Profile and Ads account linking", "Location assets", "Local campaign setup", "Call and direction tracking"]),
      s("social-media-advertising", "Social Media Advertising", "Paid social across Meta, LinkedIn, TikTok and Pinterest, managed as one plan.", ["Channel mix by audience", "Creative testing across platforms", "Unified tracking", "Budget shifted to what works"]),
      s("programmatic-advertising", "Programmatic Advertising", "Automated display, video and audio ad buying across premium websites and apps.", ["DSP setup and audience targeting", "Brand safety controls", "Creative in multiple formats", "Reach and conversion reporting"]),
      s("enterprise-ppc", "Enterprise PPC Management", "Large-budget paid search managed across brands, regions and teams.", ["Multi-account structure", "Automated rules and scripts", "Budget pacing across regions", "Executive dashboards"]),
      s("performance-marketing", "Performance Marketing", "Paid media run against business outcomes: leads, sales and cost per acquisition.", ["Full-funnel channel plan", "Conversion tracking you can trust", "Creative and landing page testing", "Spend shifted to winning channels"]),
      s("digital-advertising", "Digital Advertising", "Planning and buying across search, social, display and video under one strategy.", ["Media plan by goal and budget", "Campaign setup across channels", "Creative production", "Cross-channel reporting"]),
    ],
  },
  {
    key: "social-content",
    label: "Social, Content & Brand",
    hub: MARKETING,
    color: PALETTE.orange,
    blurb: "Social media, content, copy and design that build a recognisable brand.",
    process: [
      ["Strategy", "Audience, channels, tone and content pillars agreed first."],
      ["Create", "Posts, articles, videos and designs produced in batches."],
      ["Publish", "Scheduling, community replies and on-brand consistency."],
      ["Measure", "Reach, engagement and leads reported monthly."],
    ],
    items: [
      s("social-media-marketing", "Social Media Marketing", "Organic social that builds an audience and drives enquiries, run end to end.", ["Content calendar and pillars", "Post design and copy", "Community management", "Monthly growth reporting"]),
      s("ai-social-media-marketing", "AI-Powered Social Media Marketing", "Use AI to plan, create and analyse social content faster, with people in charge of quality.", ["AI-assisted content ideas and drafts", "Human editing for brand voice", "Best-time scheduling", "Sentiment and trend analysis"]),
      s("enterprise-social-media", "Enterprise Social Media Management", "Social media governance and publishing for large brands and multiple accounts.", ["Multi-account workflows", "Approval and compliance processes", "Social listening", "Crisis response playbook"]),
      s("influencer-marketing", "Influencer Marketing", "Campaigns with creators who genuinely reach your buyers.", ["Creator research and vetting", "Briefs and contracts", "Content approval", "Reach and sales tracking"]),
      s("content-marketing", "Content Marketing", "Articles, guides and resources that attract, educate and convert your audience.", ["Content strategy and calendar", "Expert-led writing", "Distribution plan", "Traffic and lead reporting"]),
      s("content-writing", "Content Writing", "Clear, accurate content for websites, blogs and resources, written for people and search.", ["Blog posts and articles", "Service and landing page copy", "SEO briefs followed", "Editing and fact-checking"]),
      s("copywriting", "Copywriting", "Sharp copy for ads, landing pages and emails that gets people to act.", ["Headline and offer development", "Landing page copy", "Ad and email copy", "A/B test variants"]),
      s("website-content", "Website Content", "Complete website copy, from home page to service pages, written to convert.", ["Messaging and positioning", "Page-by-page copy", "SEO keywords included naturally", "Revisions until approved"]),
      s("quora-marketing", "Quora Marketing", "Helpful answers on Quora that build credibility and send qualified traffic.", ["Question research", "Expert answers written for approval", "Profile optimisation", "Traffic tracking"]),
      s("whatsapp-marketing", "WhatsApp Marketing", "Broadcasts, automated flows and support on WhatsApp Business, done with consent.", ["WhatsApp Business API setup", "Opt-in and template messages", "Automated reply flows", "CRM integration"]),
      s("online-reputation-management", "Online Reputation Management", "Protect and improve what people find when they search your brand.", ["Brand search audit", "Positive content and profiles", "Review strategy", "Ongoing monitoring"]),
      s("online-review-management", "Online Review Management", "Get more genuine reviews and respond to every one professionally.", ["Review request automation", "Response templates and replies", "Review platform monitoring", "Rating trend reporting"]),
      s("logo-design", "Logo Design", "A distinctive logo and mark that works everywhere your brand appears.", ["Discovery and moodboards", "Multiple concepts", "Refinement rounds", "Full file set and usage guide"]),
      s("3d-design", "3D Design", "3D product visuals, mockups and motion for marketing and e-commerce.", ["3D product modelling", "Photoreal renders", "Packaging and mockups", "Animated product spins"]),
      s("landing-page-design", "Landing Page Design", "Focused landing pages designed and built to turn ad clicks into leads.", ["Conversion-focused layout", "Copy and design together", "Fast, mobile-first build", "A/B testing setup"]),
      s("conversion-rate-optimisation", "Conversion Rate Optimisation", "Turn more of your existing traffic into leads and sales.", ["Analytics and heatmap review", "Hypotheses ranked by impact", "A/B tests run properly", "Results documented"]),
      s("digital-marketing-strategy", "Digital Marketing Strategy", "A clear plan for which channels to use, what to spend and how to measure it.", ["Market and competitor review", "Channel and budget plan", "KPIs and tracking plan", "90-day action roadmap"]),
      s("retention-marketing", "Retention Marketing", "Keep customers buying with email, SMS and loyalty programmes.", ["Lifecycle email flows", "Win-back and replenishment campaigns", "Loyalty and referral setup", "Repeat purchase reporting"]),
      s("franchise-marketing", "Franchise Marketing", "Brand-wide and local marketing for franchise networks.", ["Brand templates for locations", "Local SEO for every location", "Co-op ad management", "Location-level reporting"]),
      s("mobile-app-marketing", "Mobile App Marketing", "Grow installs and active users with ads, ASO and lifecycle messaging.", ["App install campaigns", "App store optimisation", "Push and in-app messaging", "Retention and LTV tracking"]),
    ],
  },
  {
    key: "ecommerce",
    label: "E-commerce & Marketplaces",
    hub: MARKETING,
    color: PALETTE.orange,
    blurb: "Grow online stores and marketplace sales.",
    process: ADS_PROCESS,
    items: [
      s("ecommerce-ppc", "E-commerce PPC", "Shopping, search and social ads managed for profitable online sales.", ["Shopping and PMax campaigns", "Product feed optimisation", "ROAS and margin targets", "Product-level reporting"]),
      s("ecommerce-social-media", "E-commerce Social Media", "Social content and ads that sell products, not just collect likes.", ["Product-led content", "Shoppable posts and catalogues", "UGC and creator content", "Sales attribution"]),
      s("shopify-marketing", "Shopify Marketing", "Full-funnel marketing for Shopify stores: ads, email, SEO and conversion.", ["Ads and email integrated with Shopify", "Klaviyo or Shopify Email flows", "Store conversion review", "Revenue reporting"]),
      s("facebook-marketplace", "Facebook Marketplace for Business", "Sell through Facebook and Instagram Shops with a clean catalogue.", ["Commerce Manager setup", "Catalogue and product sync", "Shop design", "Sales tracking"]),
      s("swiggy-marketing", "Swiggy Marketing", "Grow restaurant orders on Swiggy with better listings, offers and ads.", ["Menu and listing optimisation", "Offer and discount strategy", "Swiggy ads management", "Ratings and order reporting"]),
      s("swiggy-instamart-marketing", "Swiggy Instamart Marketing", "Visibility and sales for brands selling on Swiggy Instamart.", ["Listing and content optimisation", "Sponsored listing campaigns", "Pricing and offer strategy", "Sales and share tracking"]),
      s("zepto-marketing", "Zepto Marketing", "Grow your brand's sales on Zepto's quick-commerce platform.", ["Product listing optimisation", "Zepto ads campaigns", "Promotion calendar", "Sell-through reporting"]),
      s("blinkit-marketing", "Blinkit Marketing", "Get found and chosen on Blinkit with optimised listings and ads.", ["Listing and image optimisation", "Blinkit ads management", "Offer strategy", "Sales reporting"]),
      s("nykaa-marketing", "Nykaa Marketing", "Beauty and personal care brand growth on Nykaa.", ["Product page optimisation", "Nykaa ads campaigns", "Ratings and reviews strategy", "Sales tracking"]),
      s("myntra-marketing", "Myntra Marketing", "Fashion brand visibility and sales on Myntra.", ["Catalogue and image optimisation", "Myntra ads management", "Sale event planning", "Performance reporting"]),
    ],
  },
  {
    key: "web",
    label: "Web Design & Development",
    hub: SOFTWARE,
    color: PALETTE.orange,
    blurb: "Fast, secure websites, stores and web apps.",
    process: BUILD_PROCESS,
    items: [
      s("website-design", "Website Design", "Custom website design that reflects your brand and guides visitors to act.", ["UX research and sitemap", "Custom UI design", "Responsive layouts", "Design system for future pages"]),
      s("website-development", "Website Development", "Fast, secure, search-friendly websites built to your design.", ["Responsive front-end build", "CMS your team can edit", "SEO and speed built in", "Hosting and launch support"]),
      s("corporate-website-development", "Corporate Website Development", "Large corporate sites with multiple teams, sections and approval workflows.", ["Multi-section architecture", "Roles and approval workflows", "Integrations with internal tools", "Accessibility and security"]),
      s("custom-web-applications", "Custom Web Applications", "Web apps built around your exact workflow, from portals to internal tools.", ["Requirements and architecture", "Secure authentication and roles", "APIs and integrations", "Testing and deployment"]),
      s("full-stack-development", "Full-Stack Development", "Front end, back end, database and infrastructure built by a quality team.", ["Modern front-end frameworks", "APIs and databases", "Cloud deployment", "Monitoring and maintenance"]),
      s("mern-stack-development", "MERN Stack Development", "Web applications built with MongoDB, Express, React and Node.js.", ["React front ends", "Node and Express APIs", "MongoDB data modelling", "Deployment and scaling"]),
      s("mean-stack-development", "MEAN Stack Development", "Applications built with MongoDB, Express, Angular and Node.js.", ["Angular front ends", "Node and Express APIs", "MongoDB data design", "CI/CD and hosting"]),
      s("laravel-development", "Laravel Development", "Robust PHP applications and APIs built on Laravel.", ["Laravel apps and APIs", "Admin panels", "Third-party integrations", "Upgrades and maintenance"]),
      s("php-development", "PHP Development", "Custom PHP development, maintenance and modernisation.", ["Custom PHP applications", "Legacy code upgrades", "Performance and security fixes", "API development"]),
      s("nodejs-development", "Node.js Development", "Fast, scalable back ends and APIs with Node.js.", ["REST and GraphQL APIs", "Real-time features", "Microservices", "Cloud deployment"]),
      s("react-development", "React Development", "Interactive, fast front ends built with React and Next.js.", ["React and Next.js builds", "Component libraries", "Performance optimisation", "SEO-friendly rendering"]),
      s("angular-development", "Angular Development", "Enterprise-grade front ends built with Angular.", ["Angular application builds", "Version upgrades", "State management", "Testing and documentation"]),
      s("wordpress-development", "WordPress Development", "Custom WordPress themes, plugins and sites that stay fast and secure.", ["Custom themes", "Plugin development", "Speed and security hardening", "Care plans and updates"]),
      s("woocommerce-development", "WooCommerce Development", "WooCommerce stores customised for your products, payments and shipping.", ["Store setup and theming", "Payment and shipping integrations", "Custom features", "Performance optimisation"]),
      s("shopify-development", "Shopify Development", "Shopify stores, custom themes and apps built for conversion.", ["Custom theme development", "Store setup and migration", "App integrations", "Speed optimisation"]),
      s("magento-development", "Magento Development", "Adobe Commerce (Magento) builds, extensions and upgrades.", ["Store builds and migrations", "Custom extensions", "Performance tuning", "Security patching"]),
      s("webflow-development", "Webflow Development", "Marketing sites in Webflow that your team can update without developers.", ["Webflow design and build", "CMS collections", "Interactions and animation", "Training for your team"]),
      s("wix-development", "Wix Development", "Professional Wix sites with custom design and functionality.", ["Custom Wix design", "Velo custom code", "Booking and store setup", "SEO settings"]),
      s("bubble-development", "Bubble.io Development", "Launch web apps quickly on Bubble without a full engineering team.", ["MVP builds", "Database and workflows", "API connections", "Scaling and handover"]),
      s("no-code-development", "No-Code App Development", "Apps and internal tools built with no-code platforms, delivered in weeks.", ["Platform selection", "App build and workflows", "Integrations", "Handover and training"]),
      s("kajabi-development", "Kajabi Experts", "Courses, memberships and funnels set up properly on Kajabi.", ["Site and course setup", "Funnels and email sequences", "Payments and offers", "Migration from other platforms"]),
      s("software-testing", "Software Testing & QA", "Manual and automated testing so releases ship without surprises.", ["Test plans and cases", "Automated regression tests", "Performance and security checks", "Bug reports with steps"]),
      s("digital-transformation", "Digital Transformation", "Replace manual processes and old systems with modern, connected software.", ["Process and systems audit", "Roadmap and business case", "Phased implementation", "Change management and training"]),
    ],
  },
  {
    key: "mobile",
    label: "Mobile App Development",
    hub: SOFTWARE,
    color: PALETTE.orange,
    blurb: "iOS, Android and cross-platform apps.",
    process: BUILD_PROCESS,
    items: [
      s("mobile-app-development", "Mobile App Development", "iOS and Android apps designed, built and launched end to end.", ["Product discovery and UX", "Native or cross-platform build", "App store launch", "Updates and support"]),
      s("iphone-app-development", "iPhone App Development", "Native iOS apps built in Swift for iPhone and iPad.", ["Swift and SwiftUI development", "Apple design guidelines followed", "App Store submission", "TestFlight beta testing"]),
      s("android-app-development", "Android App Development", "Native Android apps built in Kotlin for phones and tablets.", ["Kotlin and Jetpack Compose", "Material Design", "Google Play launch", "Device and OS testing"]),
      s("react-native-development", "React Native Development", "One codebase for iOS and Android with React Native.", ["Cross-platform app builds", "Native module integration", "Over-the-air updates", "Performance tuning"]),
      s("flutter-development", "Flutter & FlutterFlow Development", "Fast cross-platform apps with Flutter or FlutterFlow.", ["Flutter app development", "FlutterFlow rapid builds", "Firebase and API integration", "Store launch"]),
      s("cross-platform-app-development", "Cross-Platform App Development", "Reach iOS and Android from a single codebase with Xamarin, React Native or Flutter.", ["Framework recommendation", "Shared codebase build", "Native features where needed", "Maintenance and updates"]),
      s("enterprise-mobile-apps", "Enterprise Mobile App Development", "Secure mobile apps for staff, field teams and partners.", ["SSO and device management", "Offline-first data sync", "Integration with internal systems", "Security reviews"]),
      s("app-ui-ux-design", "App UI/UX Design", "App interfaces that are easy to use and look the part.", ["User research and flows", "Wireframes and prototypes", "UI design system", "Usability testing"]),
      s("apple-vision-pro-development", "Apple Vision Pro Development", "Spatial apps and experiences for Apple Vision Pro.", ["visionOS app development", "3D and spatial UI", "RealityKit content", "App Store submission"]),
      s("telehealth-app-development", "Telehealth App Development", "Secure video consultation and patient apps for healthcare providers.", ["Video consultations", "Appointment booking", "Privacy-first data handling", "EHR integration"]),
      s("pharmacy-app-development", "Pharmacy App Development", "Apps for prescriptions, refills and delivery.", ["Prescription upload and refills", "Order tracking", "Payment integration", "Reminders and notifications"]),
      s("food-delivery-app-development", "Food Delivery App Development", "Customer, restaurant and driver apps for food delivery.", ["Customer ordering app", "Restaurant dashboard", "Driver app with tracking", "Payments and promotions"]),
      s("ride-sharing-app-development", "Ride-Sharing App Development", "Rider and driver apps with live maps, matching and payments.", ["Real-time ride matching", "Live map tracking", "Fare and payment engine", "Admin dashboard"]),
      s("dating-app-development", "Dating App Development", "Dating apps with matching, chat and safety features.", ["Profiles and matching logic", "Real-time chat", "Verification and safety tools", "Subscriptions"]),
      s("mental-health-app-development", "Mental Health App Development", "Wellbeing and therapy apps built with privacy and care.", ["Journaling and mood tracking", "Therapist booking and video", "Privacy-first design", "Content and programme modules"]),
    ],
  },
  {
    key: "ai",
    label: "AI & Automation",
    hub: AI,
    color: PALETTE.orange,
    blurb: "AI agents, chatbots and automations with people in control.",
    process: AI_PROCESS,
    items: [
      s("ai-integration-services", "AI Integration Services", "Add AI to the tools and processes you already use, where it saves real time.", ["Use-case discovery", "Integration with your systems", "Security and access controls", "Measured rollout"]),
      s("ai-chatbot-development", "AI Chatbot Development", "Chatbots trained on your content that answer questions, qualify leads and book meetings.", ["Trained on your knowledge base", "Website, WhatsApp and Messenger", "CRM and helpdesk handover", "Conversation analytics"]),
      s("chatgpt-development", "ChatGPT Development", "Custom GPTs and applications built on OpenAI's models for your business.", ["Custom GPTs for your team", "API-based applications", "Prompt and evaluation design", "Usage and cost controls"]),
      s("chatgpt-plugin-development", "ChatGPT App & Plugin Development", "Connect your product or data to ChatGPT so users can act on it in conversation.", ["Actions and API design", "Authentication", "Testing and review", "Launch and monitoring"]),
      s("ai-agents", "AI Agent Development", "AI agents that complete multi-step tasks across your tools, with human checkpoints.", ["Task and workflow mapping", "Agent build with tool access", "Approval steps for key actions", "Logging and evaluation"]),
      s("marketing-automation", "Marketing Automation", "Automated email, lead nurturing and scoring that runs without manual effort.", ["Lead scoring and routing", "Nurture sequences", "Behaviour-based triggers", "Revenue attribution"]),
      s("business-process-automation", "Business Process Automation", "Automate repetitive work across your tools with Zapier, Make, n8n or custom code.", ["Process mapping", "Workflow automation build", "Error handling and alerts", "Time-saved reporting"]),
    ],
  },
  {
    key: "crm",
    label: "CRM & Sales Platforms",
    hub: CRM,
    color: PALETTE.orange,
    blurb: "HubSpot, Salesforce and Marketo set up, integrated and run.",
    process: CRM_PROCESS,
    items: [
      s("hubspot-implementation", "HubSpot Implementation", "HubSpot set up around your sales and marketing process from day one.", ["Portal setup and properties", "Pipelines and automation", "Integrations and data import", "Team training"]),
      s("salesforce-implementation", "Salesforce Implementation", "Salesforce configured, customised and integrated for your team.", ["Objects, fields and layouts", "Flows and automation", "Integrations and data migration", "Admin training"]),
      s("marketo-implementation", "Marketo Implementation", "Marketo Engage set up for scalable campaigns, scoring and attribution.", ["Instance setup and governance", "Program templates", "Lead scoring and lifecycle", "Salesforce sync"]),
      s("crm-migration", "CRM Migration", "Move to a new CRM without losing data, history or momentum.", ["Data audit and mapping", "Cleanup and deduplication", "Migration and validation", "Cutover support"]),
      s("crm-integration", "CRM Integration", "Connect your CRM to your website, ERP, billing and support tools.", ["Integration architecture", "Native and custom connectors", "Two-way data sync", "Monitoring and alerts"]),
      s("lead-management", "Lead Management", "Capture, route and follow up on every lead so none fall through the cracks.", ["Lead capture across channels", "Routing and assignment rules", "SLA alerts", "Lead source reporting"]),
    ],
  },
  {
    key: "leads",
    label: "Lead Generation & B2B",
    hub: LEADS,
    color: PALETTE.orange,
    blurb: "Qualified meetings for B2B sales teams.",
    process: LEAD_PROCESS,
    items: [
      s("lead-generation", "Lead Generation", "A steady flow of qualified leads from outbound and inbound channels.", ["Ideal customer profile", "Multi-channel campaigns", "Lead qualification", "CRM delivery"]),
      s("linkedin-lead-generation", "LinkedIn Lead Generation", "Book meetings with decision-makers through targeted LinkedIn outreach.", ["Profile optimisation", "Targeted prospect lists", "Personalised outreach sequences", "Meetings booked to your calendar"]),
      s("linkedin-b2b-marketing", "LinkedIn B2B Marketing", "Thought leadership, company page growth and ads on LinkedIn.", ["Founder and company content", "Company page management", "LinkedIn ads", "Engagement and pipeline reporting"]),
      s("b2b-marketing-funnel", "B2B Marketing Funnel", "A complete funnel from first touch to closed deal, with every stage measured.", ["Funnel stages defined", "Content and offers per stage", "Nurture automation", "Conversion reporting by stage"]),
      s("b2b-market-research", "B2B Market Research", "Market, competitor and customer research to guide strategy and positioning.", ["Market sizing", "Competitor analysis", "Customer interviews", "Findings and recommendations"]),
      s("appointment-setting", "Appointment Setting", "Trained SDRs who qualify prospects and book sales meetings for your team.", ["Script and objection handling", "Cold calling and email", "Qualification criteria", "Calendar booking"]),
    ],
  },
  {
    key: "teams",
    label: "Dedicated Teams & White Label",
    hub: { href: "/services", label: "All Services" },
    color: PALETTE.paper,
    blurb: "Extra capacity for your team or agency, under your brand.",
    process: TEAM_PROCESS,
    items: [
      s("hire-developers", "Hire Developers", "Experienced developers who join your team on a monthly basis.", ["Front-end, back-end and mobile", "Full-time or part-time", "Your tools and processes", "Replace anytime"]),
      s("dedicated-development-team", "Dedicated Development Team", "A complete product team, managed by us and focused on your roadmap.", ["Developers, QA and project lead", "Sprint planning and demos", "Shared roadmap", "Scale up or down monthly"]),
      s("offshore-development-centre", "Offshore Development Centre", "Your own long-term engineering centre in India, run by us.", ["Team hiring and setup", "Workspace and infrastructure", "Processes and security", "Ongoing management"]),
      s("staff-augmentation", "Staff Augmentation", "Add specialist skills to your team quickly, without long hiring cycles.", ["Specialists on demand", "Fast onboarding", "Flexible contracts", "Single point of contact"]),
      s("dedicated-resources", "Dedicated Resources", "Dedicated marketers, designers or developers working only on your account.", ["Role matched to your needs", "Daily updates", "Your tools and workflows", "Monthly reviews"]),
      s("hire-dedicated-seo", "Hire a Dedicated SEO Expert", "An SEO specialist working on your site full-time or part-time.", ["Technical and content SEO", "Daily task updates", "Monthly reporting", "Works with your team"]),
      s("seo-outsourcing", "SEO Outsourcing", "Hand over SEO delivery to us while you focus on your clients and business.", ["Full SEO delivery", "Your reporting templates", "Dedicated account manager", "Flexible volume"]),
      s("seo-reseller", "SEO Reseller", "SEO services you resell to clients under your own brand.", ["White-label delivery", "Branded reports", "Client-ready documentation", "Agency pricing"]),
      s("white-label-seo", "White-Label SEO", "Unbranded SEO delivered by our team for your agency's clients.", ["Audits and strategy", "On-page and technical work", "Link building", "Reports under your brand"]),
      s("white-label-ppc", "White-Label PPC", "Paid ads management delivered under your agency's brand.", ["Campaign setup and management", "Branded reporting", "Client call support", "Transparent pricing"]),
      s("white-label-web-design", "White-Label Web Design", "Website design delivered for your agency's clients, under your brand.", ["Custom designs", "Revisions handled", "Design files handed over", "Your client relationship stays yours"]),
      s("white-label-web-development", "White-Label Web Development", "Development capacity for agencies, delivered under your brand.", ["Front-end and back-end builds", "CMS and e-commerce", "QA before handover", "Confidentiality agreement"]),
      s("white-label-social-media", "White-Label Social Media Management", "Social media management for your clients, delivered quietly by our team.", ["Content creation", "Scheduling and posting", "Community management", "Branded reports"]),
      s("white-label-content-writing", "White-Label Content Writing", "Blog posts, web copy and articles written for your agency's clients.", ["SEO-friendly writing", "Client brief followed", "Editing and proofreading", "Fast turnaround"]),
    ],
  },
];

export const INDUSTRY_PROCESS: [string, string][] = [
  ["Understand", "We learn how customers in your industry search, compare and buy."],
  ["Plan", "A channel plan built for your market, budget and competition."],
  ["Execute", "SEO, ads, content and website work delivered every month."],
  ["Prove", "Calls, bookings and revenue tracked, not just traffic."],
];

export const INDUSTRIES: CatalogItem[] = [
  s("dental", "Dental Marketing & SEO", "Bring more new patients to your practice through local search, Google Ads and reviews.", ["Local SEO for treatments and areas", "Google Ads for high-value treatments", "Review generation", "Online booking integration"]),
  s("healthcare", "Healthcare Marketing & SEO", "Privacy-conscious marketing for clinics, hospitals and health services.", ["Service and condition pages", "Local SEO for each location", "Patient-friendly content", "Compliant tracking setup"]),
  s("doctors", "SEO for Doctors", "Help patients find and choose your practice online.", ["Doctor profile optimisation", "Specialty and condition content", "Google Business Profile", "Review management"]),
  s("chiropractors", "Chiropractor Marketing", "More booked adjustments from local search and targeted ads.", ["Local SEO", "Google and Meta ads", "Offer landing pages", "Review generation"]),
  s("physical-therapy", "Physical Therapy SEO", "Reach patients searching for treatment and rehab nearby.", ["Condition and treatment pages", "Local SEO", "Referral-friendly content", "Booking tracking"]),
  s("plastic-surgery", "Plastic Surgery SEO", "Premium visibility for cosmetic procedures in a competitive market.", ["Procedure pages", "Before-and-after galleries", "Local and paid search", "Consultation tracking"]),
  s("mental-health", "Mental Health Marketing", "Sensitive, ethical marketing for therapists, counsellors and clinics.", ["Supportive service content", "Local SEO", "Directory profiles", "Privacy-first tracking"]),
  s("care-homes", "Care Home Marketing", "Help families find and trust your care home.", ["Local SEO", "Virtual tour content", "Enquiry-focused pages", "Review management"]),
  s("legal", "Law Firm Marketing & SEO", "Win more cases from search with practice-area content and local SEO.", ["Practice-area pages", "Local SEO per office", "Google Ads for high-value cases", "Call tracking"]),
  s("immigration-consultants", "Immigration Consultant Marketing", "Reach people researching visas and immigration routes.", ["Visa and route content", "Multilingual SEO", "Lead-focused landing pages", "Enquiry tracking"]),
  s("real-estate", "Real Estate Marketing & SEO", "Leads for agents, developers and brokers from search, social and ads.", ["Property and area pages", "Listing ads", "CRM lead routing", "Virtual tour content"]),
  s("mortgage-brokers", "Mortgage Broker SEO", "Be found by people comparing mortgages and refinancing.", ["Mortgage product pages", "Calculator and guide content", "Local SEO", "Lead form optimisation"]),
  s("finance-insurance", "Finance & Insurance Marketing", "Trust-building marketing for financial and insurance firms.", ["Product and guide content", "Compliance-aware copy", "Comparison-intent SEO", "Lead tracking"]),
  s("insurance-agencies", "Insurance Agency Marketing", "More quote requests from local and online searches.", ["Policy type pages", "Local SEO", "Quote form optimisation", "Review generation"]),
  s("fintech", "Fintech Marketing & SEO", "Growth for fintech products, from awareness to sign-ups.", ["Product-led SEO", "Comparison and alternative pages", "Paid acquisition", "Sign-up funnel optimisation"]),
  s("saas", "SaaS Marketing & SEO", "Grow trials and demos with product-led content and paid acquisition.", ["Feature and use-case pages", "Comparison and alternative pages", "Paid search and LinkedIn", "Trial and demo tracking"]),
  s("ecommerce", "E-commerce Marketing", "Full-funnel growth for online stores.", ["Shopping and social ads", "E-commerce SEO", "Email and SMS flows", "Profit-based reporting"]),
  s("manufacturing", "Manufacturing Marketing & SEO", "Reach engineers and buyers searching for your products and capabilities.", ["Capability and product pages", "Technical content", "B2B lead generation", "RFQ tracking"]),
  s("logistics", "Logistics Marketing & SEO", "Win shippers and partners searching for logistics services.", ["Service and lane pages", "B2B SEO", "LinkedIn outreach", "Quote request tracking"]),
  s("construction", "Construction & Home Repair Marketing", "More project enquiries for builders, contractors and renovation firms.", ["Service and project pages", "Local SEO", "Google Local Services Ads", "Project gallery content"]),
  s("hvac", "HVAC Marketing & SEO", "Fill your schedule with heating and cooling jobs from local search.", ["Local SEO by service area", "Local Services Ads", "Seasonal campaigns", "Call tracking"]),
  s("plumbers", "Plumber Marketing & SEO", "More emergency and booked plumbing jobs from Google.", ["Emergency service pages", "Local SEO", "Local Services Ads", "Call tracking"]),
  s("landscaping", "Landscaping Marketing & SEO", "More landscaping and garden projects from local search.", ["Service and area pages", "Project photo content", "Local SEO", "Seasonal ads"]),
  s("movers-packers", "Movers & Packers Marketing", "More quote requests for local and long-distance moves.", ["Route and service pages", "Local SEO", "Google Ads", "Quote form optimisation"]),
  s("carpet-cleaning", "Carpet Cleaning Marketing", "Book more cleaning jobs from local search and ads.", ["Local SEO", "Google Local Services Ads", "Offer landing pages", "Review generation"]),
  s("automotive", "Automotive Marketing & SEO", "Leads for dealers, garages and auto services.", ["Inventory and service pages", "Local SEO", "Vehicle listing ads", "Call and form tracking"]),
  s("education", "Education Marketing & SEO", "More enquiries and enrolments for schools, colleges and course providers.", ["Course and programme pages", "Student-intent SEO", "Paid social campaigns", "Enrolment tracking"]),
  s("hotels", "Hotel Marketing & SEO", "More direct bookings and fewer commissions to booking sites.", ["Room and experience pages", "Hotel ads and metasearch", "Local SEO", "Direct booking tracking"]),
  s("travel", "Travel Marketing & SEO", "Reach travellers planning trips and turn them into bookings.", ["Destination and itinerary content", "Search and social ads", "Email campaigns", "Booking attribution"]),
  s("restaurants", "Restaurant Marketing", "More reservations and orders from search, maps and delivery apps.", ["Google Business Profile", "Menu and local SEO", "Delivery platform optimisation", "Review management"]),
  s("salons", "Salon & Spa Marketing", "Keep your chairs booked with local search, social and reviews.", ["Local SEO", "Instagram content", "Online booking integration", "Review generation"]),
  s("gyms", "Gym & Fitness Marketing", "More memberships and class bookings from local search and social.", ["Local SEO", "Trial offer campaigns", "Social content", "Membership tracking"]),
  s("jewellery", "Jewellery Marketing & SEO", "Visibility for jewellery brands and stores, online and local.", ["Collection and product pages", "Shopping ads", "Instagram and Pinterest", "Store visit tracking"]),
  s("photography", "Photography Marketing & SEO", "More bookings for photographers from search and social.", ["Portfolio and service pages", "Local SEO", "Instagram strategy", "Enquiry tracking"]),
  s("recruitment", "Recruitment Agency Marketing", "Attract candidates and clients with SEO, job ads and LinkedIn.", ["Job and sector pages", "Candidate-focused SEO", "LinkedIn campaigns", "Application tracking"]),
];

export const ALL_SERVICES: (CatalogItem & { category: Category })[] = CATEGORIES.flatMap((c) =>
  c.items.map((it) => ({ ...it, category: c })),
);

export const findService = (slug: string) => ALL_SERVICES.find((x) => x.slug === slug);
export const findIndustry = (slug: string) => INDUSTRIES.find((x) => x.slug === slug);

/** Highlighted links (the footer's "Important links" column). */
export const IMPORTANT_SLUGS = [
  "seo-services", "technical-seo", "local-seo", "ppc-management", "google-ads", "link-building",
  "online-reputation-management", "lead-generation", "linkedin-lead-generation", "hire-developers",
  "dedicated-development-team", "offshore-development-centre", "seo-outsourcing", "white-label-seo",
  "generative-engine-optimisation", "ai-chatbot-development",
];
