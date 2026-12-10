import { CaseStudyStrip } from "@/components/caseStudies/CaseStudyStrip";
import { Chapter, Prose, KeyList, IndexList, StatBand, DeepDive, Steps, Comparison, PageContact } from "@/components/nyx/Sections";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  TrendingUp, Search, PenTool, Mail, ShieldCheck,
  BarChart3, Target, Zap, Users, Star, ArrowRight,
  CheckCircle2, Globe, Megaphone, MousePointer, LineChart, Eye,
  Calendar, Lock, Repeat
} from "lucide-react";
import { DeliverableTimeline, type TimelinePhase } from "@/components/shared/DeliverableTimeline";
import { InvestmentTiers, type TierItem } from "@/components/shared/InvestmentTiers";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SampleDeliverables, type Deliverable } from "@/components/shared/SampleDeliverables";

const dmDeliverables: Deliverable[] = [
  { icon: <Search className="h-5 w-5" />, name: "Channel Audit & Opportunity Map", format: "PDF + Loom walkthrough", desc: "Every active channel reviewed, with quick wins, gaps and bigger bets scored by effort and impact." },
  { icon: <Target className="h-5 w-5" />, name: "Brand & Messaging Foundation", format: "Brand brief PDF", desc: "Voice, audiences, value propositions and the core messages every campaign returns to." },
  { icon: <BarChart3 className="h-5 w-5" />, name: "Tracking & Attribution Plan", format: "Spreadsheet + dashboard URL", desc: "GA4, server-side tracking, conversion events, UTM rules and an attribution model, plus a live Looker Studio dashboard." },
  { icon: <PenTool className="h-5 w-5" />, name: "Editorial & Campaign Calendar", format: "Notion / Google Sheet", desc: "A rolling 90-day plan of campaigns, content, ads and sends, with owners and targets. Reviewed fortnightly." },
  { icon: <Megaphone className="h-5 w-5" />, name: "Creative Asset Library", format: "Figma + Frame.io", desc: "Ads, landing pages, lead magnets, email templates and social assets, organised and versioned for reuse." },
  { icon: <LineChart className="h-5 w-5" />, name: "Monthly Performance Report", format: "PDF + 30-min review", desc: "Pipeline, revenue, ROAS, cost per lead and creative learnings, in plain English with clear recommendations." },
];
import { SiFacebook, SiInstagram, SiTiktok, SiX, SiHubspot, SiSalesforce, SiGoogle, SiMailchimp } from "react-icons/si";
import { Linkedin } from "lucide-react";

const services = [
  {
    icon: <Target className="h-8 w-8" />,
    title: "B2B Lead Generation",
    whatIsIt: "A steady flow of qualified accounts and contacts into your CRM, built for long, multi-stakeholder buying cycles.",
    howWeDoIt: "We define your ideal customer profile, run LinkedIn, Google and programmatic campaigns against it, and support them with long-form and comparison content. Your sales leadership agrees the qualification bar in week one; every MQL is checked against it before sales sees it.",
    features: ["ICP definition + named-account list", "Paid LinkedIn, Google and programmatic", "Long-form content + comparison/decision pages", "Webinars, gated assets and lead magnets", "MQL qualification rules wired into the CRM", "Attribution reporting per account, not just per click"],
    platforms: [<span key="li" className="text-[16px] font-bold">LinkedIn</span>, <span key="google" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiGoogle aria-hidden="true" /><span>Google</span></span>, <span key="hs" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiHubspot aria-hidden="true" /><span>HubSpot</span></span>, <span key="sf" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiSalesforce aria-hidden="true" /><span>Salesforce</span></span>],
    outcome: "B2B funnels built around named accounts, fewer, better leads and more pipeline.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "B2C Lead Generation",
    whatIsIt: "Paid and organic attention turned into qualified consumer enquiries, built for short purchase cycles and fast testing.",
    howWeDoIt: "Meta, TikTok, Google and YouTube campaigns with platform-native creative, refreshed weekly. Landing pages are split-tested every week, and SMS and email follow up the leads sales can't reach in the first hour.",
    features: ["Paid Meta, TikTok, Google and YouTube", "Weekly creative iteration with native production", "Conversion-rate optimisation on landing pages", "SMS and email lifecycle automation", "Reviews and social-proof generation", "Cost-per-lead and LTV reporting per channel"],
    platforms: [<span key="fb" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiFacebook aria-hidden="true" /><span>Facebook</span></span>, <span key="ig" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiInstagram aria-hidden="true" /><span>Instagram</span></span>, <span key="tt" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiTiktok aria-hidden="true" /><span>TikTok</span></span>, <span key="google" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiGoogle aria-hidden="true" /><span>Google</span></span>],
    outcome: "Consumer funnels optimised for cost per lead and lifetime value, not reach.",
  },
  {
    icon: <Search className="h-8 w-8" />,
    title: "AI SEO, AEO & GEO",
    whatIsIt: "Search now happens in three places: Google results (SEO), AI answers in ChatGPT, Perplexity, Claude and Gemini (AEO), and AI summaries like Google's AI Overviews and Bing Copilot (GEO).",
    howWeDoIt: "One content programme covers all three: a technical SEO foundation, structured and citable content for answer engines, and entity-rich, regularly updated pages for AI summaries. We track share of voice in Google and the major AI assistants, and adjust monthly.",
    features: ["Technical SEO foundation + Core Web Vitals", "Topic clusters with entity-rich, citation-friendly structure", "AEO tracking across ChatGPT, Perplexity, Claude, Gemini", "GEO tuning for Google AI Overviews + Bing Copilot", "Schema, llms.txt and AI-crawler accessibility", "Monthly answer-engine share-of-voice report"],
    platforms: [<span key="google" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiGoogle aria-hidden="true" /><span>Google</span></span>],
    outcome: "Visible wherever your buyers ask, the search box, the chat box and the AI overview.",
  },
  {
    icon: <PenTool className="h-8 w-8" />,
    title: "Content Marketing & Strategy",
    whatIsIt: "Articles, guides, videos and case studies that answer your buyers' questions, build trust and support search rankings.",
    howWeDoIt: "A content audit and competitor review first, then a calendar built on your audience's real questions, producing pieces that rank, get shared and move people toward a sale.",
    features: ["Content strategy & editorial calendar", "Long-form blog articles & guides", "Video scripts & storyboards", "Infographics & visual assets", "Case studies & whitepapers", "Content repurposing across channels"],
    platforms: [],
    outcome: "A content library that keeps bringing in qualified traffic after it's published.",
  },
  {
    icon: <Mail className="h-8 w-8" />,
    title: "Email & Marketing Automation",
    whatIsIt: "Automated emails triggered by what people do, welcome series, nurture, cart recovery and win-back.",
    howWeDoIt: "We design the segments, triggers, personalisation and creative, connect it to your CRM, add lead scoring, and A/B test subject lines and content continuously.",
    features: ["Drip campaign design & build", "Lead scoring & lifecycle segmentation", "Welcome, nurture & re-engagement sequences", "Cart abandonment & win-back flows", "A/B testing of subject lines & content", "CRM integration & deliverability optimisation"],
    platforms: [<span key="hs" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiHubspot aria-hidden="true" /><span>HubSpot</span></span>, <span key="sf" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiSalesforce aria-hidden="true" /><span>Salesforce</span></span>, <span key="mc" className="inline-flex items-center gap-2 text-[16px] font-bold"><SiMailchimp aria-hidden="true" /><span>Mailchimp</span></span>],
    outcome: "Leads followed up automatically, and existing customers brought back.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: "Brand Building & Reputation Management",
    whatIsIt: "How people see your business when you're not in the room, and the work of monitoring and protecting it across reviews, mentions and press.",
    howWeDoIt: "We set positioning, voice and visual standards, monitor review sites and social in real time, generate reviews proactively and respond to negative feedback professionally.",
    features: ["Brand voice & visual identity guidelines", "Online review generation strategy", "Review platform monitoring (Google, Trustpilot, Yelp, G2)", "Crisis communication playbook", "PR & media outreach", "Brand sentiment tracking & monthly reporting"],
    platforms: [],
    outcome: "An accurate, well-reviewed presence when buyers look you up.",
  },
];

const process = [
  { num: "01", title: "Discovery & Audit", desc: "We review your presence, competitors, audience and positioning, and deliver a full audit report." },
  { num: "02", title: "Strategy Development", desc: "A multi-channel plan matched to your goals and budget, with every tactic tied to a measurable outcome." },
  { num: "03", title: "Creative & Launch", desc: "We produce the creative, set up tracking and platforms, and launch across every planned channel." },
  { num: "04", title: "Optimise & Scale", desc: "Every two weeks we cut what isn't working, invest in what is, and report back. Spend scales as results do." },
];

const dmTimeline: TimelinePhase[] = [
  { label: "Day 1", title: "Audit, baseline & quick wins", items: [
    "Channel audit across SEO, paid, social, email and web",
    "Brand-voice and messaging foundation locked",
    "Tracking, attribution, and dashboards stood up",
    "Quick-win backlog identified and started in week one",
    "Named pod and weekly cadence agreed",
  ]},
  { label: "Day 30", title: "Campaigns live, learning fast", items: [
    "Always-on paid and organic programmes launched",
    "Editorial calendar shipping on cadence",
    "First A/B tests on creative, copy and landing pages",
    "Lead-flow into your CRM verified end-to-end",
    "Mid-month performance review delivered",
  ]},
  { label: "Day 90", title: "Compounding pipeline", items: [
    "Cost-per-lead trending down month-on-month",
    "Top-performing channels scaled with confidence",
    "First cohort of organic content ranking and converting",
    "Quarterly business review with a 12-month roadmap",
    "Forecast model for the next two quarters delivered",
  ]},
];

const dmTiers: TierItem[] = [
  { name: "Channel Sprint", range: "Fixed 6-week sprint", cadence: "fixed 6-week engagement", tagline: "Launch one channel, paid, SEO, email or social, then hand it over.", includes: [
    "Audit and strategy in week one",
    "Creative, copy and platform setup",
    "Launch and first-30-days optimisation",
    "Hand-off pack for in-house teams",
  ]},
  { name: "Growth Retainer", range: "Monthly retainer", cadence: "monthly · 6-month minimum", tagline: "Ongoing management of two to four channels by a dedicated team.", includes: [
    "Senior strategist + channel specialists",
    "Fortnightly working sessions",
    "Monthly performance and financial report",
    "Continuous testing and creative refresh",
  ], featured: true },
  { name: "Full-Funnel Partner", range: "Embedded partnership", cadence: "monthly · 12-month minimum", tagline: "Your outsourced demand-generation team across paid and organic.", includes: [
    "Multi-channel pod with shared OKRs",
    "Quarterly business reviews with leadership",
    "Always-on creative studio capacity",
    "First call on new channel experiments",
  ]},
];

const dmGuarantees: Guarantee[] = [
  { icon: <BarChart3 className="h-5 w-5" />, title: "Real metrics, in plain English", desc: "Reports show pipeline, revenue and ROAS, not just impressions and clicks." },
  { icon: <Lock className="h-5 w-5" />, title: "Your accounts stay yours", desc: "Ad accounts, analytics, CRM and social handles are in your name. We're admins, never owners." },
  { icon: <Calendar className="h-5 w-5" />, title: "30-day exit", desc: "After the minimum term, retainers run month to month on a calendar month's notice." },
  { icon: <Repeat className="h-5 w-5" />, title: "Rework, on us", desc: "Any deliverable that misses the agreed brief is redone at our cost." },
];

const dmFaqs: FAQItem[] = [
  { q: "How quickly will I see results?", a: "Paid channels usually show clear signal within 2–4 weeks; SEO and content build over 4–6 months. You get an honest forecast in week one." },
  { q: "Do I need to commit to ad spend on top of your fees?", a: "Yes. Our fee covers strategy, creative and management. You pay media spend directly to Google, Meta, LinkedIn and others. We never mark it up." },
  { q: "Can I keep my current freelancers or in-house team?", a: "Yes. We agree who owns what up front, so nobody duplicates work." },
  { q: "What happens if a campaign isn't working?", a: "We stop it. Every campaign has agreed KPIs and decision points, and underperformers are paused or changed within 30 days." },
  { q: "Do you guarantee a specific number of leads or rankings?", a: "No, be wary of any agency that does. We commit to a clear process, an honest forecast and full visibility of spend." },
  { q: "What size businesses do you work best with?", a: "Typically companies with $2M–$100M in revenue investing in paid media and creative." },
  { q: "Will I have one point of contact, or a faceless inbox?", a: "A named senior strategist from day one, plus channel specialists you speak to directly." },
];

const whyUs = [
  { icon: <BarChart3 className="h-6 w-6" />, title: "Data Over Gut Feel", desc: "Decisions come from data across the full funnel, from first impression to closed deal." },
  { icon: <Target className="h-6 w-6" />, title: "Full-Funnel Thinking", desc: "We optimise for revenue, not likes or clicks." },
  { icon: <Users className="h-6 w-6" />, title: "Dedicated Specialists", desc: "A dedicated account manager plus specialists who each focus on their own platforms." },
  { icon: <LineChart className="h-6 w-6" />, title: "Radical Transparency", desc: "Monthly reports on what happened, why, and what we're doing next." },
];

export default function DigitalMarketingPage() {
  return (
    <div className="min-h-screen bg-black">
      <SeoHead
        title="B2B & B2C Lead Generation and Digital Marketing"
        description="B2B and B2C lead generation, SEO and AI search (AEO/GEO), paid search and social, content, email automation and reputation management, run as one programme."
        path="/digital-marketing"
        jsonLd={serviceJsonLd({
          name: "Digital & Social Marketing",
          description:
            "B2B and B2C lead generation, SEO and AI search (AEO/GEO), paid search and social, content, email automation and reputation management, run as one programme.",
          path: "/digital-marketing",
          serviceType: "Digital Marketing Agency",
        })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Digital & Social Marketing"
          title="Digital marketing"
          titleAccent="that builds pipeline."
          subtitle="Lead generation, SEO, paid media and lifecycle marketing, planned together and measured against revenue."
        />

        <Chapter
          id="what-is"
          n="01"
          label="What is digital marketing?"
          title={["Not just ads.", { text: "A complete growth system.", className: "opacity-60" }]}
          surface="paper"
          layout="sticky"
        >
          <Prose lede="Search, paid ads, social, content and email work best as one system, each channel feeding the next.">
            <p>
              SEO informs content, content fuels social, social grows your email list, email closes sales, and sales
              data sharpens your ads.
            </p>
            <p>We build that system: strategy first, then execution, then continuous optimisation.</p>
          </Prose>
          <div className="mt-16">
            <KeyList
              title="What a complete digital marketing strategy covers"
              items={[
                { k: "Organic Search (SEO)", v: "Found when people search for what you offer" },
                { k: "Paid Advertising (PPC & Social Ads)", v: "The right audience at the right moment" },
                { k: "Social Media", v: "An audience that knows and trusts you" },
                { k: "Content Marketing", v: "Useful content that attracts buyers" },
                { k: "Email & Automation", v: "Nurturing leads and keeping customers" },
                { k: "Brand & Reputation", v: "Accurate reviews and mentions" },
              ]}
            />
          </div>
        </Chapter>

        <Chapter
          id="why-now"
          n="02"
          label="Why it matters now"
          title={["Your customers are online.", "Are you reaching them?"]}
          intro="Most buyers research online before they talk to anyone. Here is what to expect once we start."
          surface="accent"
        >
          <StatBand
            items={[
              { value: "2–4 wks", label: "for paid channels to show clear signal." },
              { value: "4–6 mo", label: "for SEO and content to build momentum." },
              { value: "30 days", label: "to pause or change any underperforming campaign." },
            ]}
          />
        </Chapter>

        <Chapter
          id="services"
          n="03"
          label="Our services, in depth"
          title={["Every channel.", "Every touchpoint.", { text: "One strategy.", className: "text-foreground/60" }]}
          intro="What each service is, how we deliver it, and what it produces."
        >
          <DeepDive
            items={services.map((s) => ({
              title: s.title,
              blocks: [
                { label: "What is it?", text: s.whatIsIt },
                { label: "How we do it", text: s.howWeDoIt },
              ],
              features: s.features,
              platforms: s.platforms,
              outcomeLabel: "Results you can expect",
              outcome: s.outcome,
            }))}
          />
        </Chapter>

        <Chapter
          id="different"
          n="04"
          label="How we're different"
          title={["How we work", { text: "differently.", className: "opacity-60" }]}
          intro="We measure revenue, not vanity metrics."
          surface="paper"
        >
          <IndexList items={whyUs} columns={2} />
        </Chapter>

        <Chapter id="process" n="05" label="Our process" title={["Our process,", { text: "step by step.", className: "text-foreground/60" }]}>
          <Steps items={process} />
        </Chapter>

        <Chapter
          id="deliverables"
          n="06"
          label="Sample deliverables"
          title={["What you", { text: "receive.", className: "opacity-60" }]}
          intro="Named documents and assets you own, refreshed every quarter."
          surface="paper"
        >
          <SampleDeliverables items={dmDeliverables} />
        </Chapter>

        <Chapter
          id="timeline"
          n="07"
          label="What you get, by when"
          title={["The first", { text: "90 days.", className: "text-foreground/60" }]}
          intro="Concrete deliverables at every milestone."
        >
          <DeliverableTimeline phases={dmTimeline} />
        </Chapter>

        <Chapter
          id="engage"
          n="08"
          label="How we engage, what's included"
          title={["Three ways", { text: "to work with us.", className: "opacity-60" }]}
          intro="Pick the model that fits the problem; final scope is confirmed after a free discovery session."
          surface="paper"
        >
          <InvestmentTiers
            tiers={dmTiers}
            note="Media spend is paid directly to the platforms from your own account and never marked up."
          />
        </Chapter>

        <Chapter
          id="promises"
          n="09"
          label="Risk removed"
          title={["Our promises,", "in writing."]}
          intro="As much of the risk as possible sits on our side of the contract."
          surface="accent"
        >
          <GuaranteeStrip items={dmGuarantees} />
        </Chapter>

        <Chapter
          id="faq"
          n="10"
          label="Frequently asked"
          title={["The questions every marketing director", { text: "asks first.", className: "text-foreground/60" }]}
          layout="sticky"
        >
          <FAQAccordion items={dmFaqs} />
        </Chapter>

        <CaseStudyStrip path="/digital-marketing" title="Results from real accounts." />
        <section className="surface-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <RelatedLinks
              eyebrow="Continue exploring"
              heading="Related services & resources."
              items={[
                { label: "Lead Closing", href: "/lead-closing", desc: "Outbound calling that passes only sales-ready meetings to your reps." },
                { label: "Customer Support", href: "/customer-support", desc: "Voice, email, SMS and AI-agent support after the sale." },
                { label: "HubSpot / Salesforce / Marketo", href: "/hubspot-crm", desc: "The CRM and automation behind your lead generation." },
                { label: "AI Integration", href: "/ai-integration", desc: "AI for personalisation, faster content and AI-search visibility." },
                { label: "Marketing tech stack", href: "/tech-stack", desc: "GA4, server-side GTM, Looker, Klaviyo, Customer.io and more." },
                { label: "Blog", href: "/blog", desc: "Monthly long-form notes from the team." },
                { label: "Contact us", href: "/contact", desc: "Send us the brief, we reply within one business day." },
              ]}
            />
          </div>
        </section>

        <PageContact
          n="11"
          title="Let's plan your marketing."
          subtitle="A free 30-minute call: we review your current marketing and outline a growth plan. No obligation."
        />
      </main>
      <Footer />
    </div>
  );
}
