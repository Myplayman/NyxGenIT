import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { FileCheck, Calendar, Lock, Repeat } from "lucide-react";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, IndexList, KeyList, Comparison, PageContact } from "@/components/nyx/Sections";
import { InvestmentTiers, type TierItem } from "@/components/shared/InvestmentTiers";
import { ServiceDirectory } from "@/components/catalog/ServiceDirectory";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";

const serviceCategories = [
  {
    href: "/digital-marketing",
    eyebrow: "Grow Your Brand",
    title: "Digital & Social Marketing",
    description: "Lead generation, SEO, paid media, content, email and reputation, run as one programme and measured against pipeline.",
    subServices: [
      { name: "B2B + B2C Lead Generation", desc: "Ongoing demand generation for business buyers and consumers" },
      { name: "AI SEO, AEO & GEO", desc: "Visibility in Google, ChatGPT answers and other AI search results" },
      { name: "Paid Search, Social & Programmatic", desc: "Google, Meta, LinkedIn, TikTok and X" },
      { name: "Content Marketing", desc: "Content that ranks and converts at each stage of the funnel" },
      { name: "Email, Automation & Reputation", desc: "Lifecycle email, automation and review management" },
    ],
    whoFor: "Businesses that need more qualified leads and one plan across every channel.",
  },
  {
    href: "/web-software",
    eyebrow: "Power Your Growth",
    title: "Web & Software Development",
    description: "Websites, CRMs, web apps and software built from scratch around your users and workflows, no templates.",
    subServices: [
      { name: "Custom Web Development", desc: "Fast websites built for conversion and search from day one" },
      { name: "Custom CRM Development", desc: "A CRM that follows your sales process" },
      { name: "Custom Software", desc: "Applications for operational problems off-the-shelf tools can't solve" },
      { name: "Web Applications", desc: "Real-time web apps that work on every device" },
      { name: "UI/UX Design", desc: "Research-led design that removes friction" },
    ],
    whoFor: "Businesses that have outgrown templates or need functionality nothing off the shelf provides.",
  },
  {
    href: "/hubspot-crm",
    eyebrow: "Maximise Your Revenue Stack",
    title: "HubSpot, Salesforce & Marketo",
    description: "Certified implementation, migration, integration, training and ongoing optimisation for HubSpot, Salesforce and Marketo Engage, new setups or fixing an inherited one.",
    subServices: [
      { name: "HubSpot Implementation", desc: "CRM, Marketing, Sales and Service Hub setup" },
      { name: "Salesforce Setup", desc: "Sales Cloud configuration, automation and AppExchange integrations" },
      { name: "Marketo Engage", desc: "Marketing automation, lead scoring and Salesforce sync" },
      { name: "CRM Migration", desc: "Migration from any legacy CRM without losing data" },
      { name: "Training & Support", desc: "Role-based training and monthly optimisation retainers" },
    ],
    whoFor: "Teams getting too little from their CRM, or starting fresh and wanting it right first time.",
  },
  {
    href: "/ai-integration",
    eyebrow: "Practical AI",
    title: "AI Integration & Automation",
    description: "Chatbots, personalisation, workflow automation, API integrations (OpenAI, Anthropic, Google Gemini) and AI strategy, every system supervised by people.",
    subServices: [
      { name: "AI Chatbot Development", desc: "Chatbots trained on your own data, for support and lead capture" },
      { name: "AI Marketing Personalisation", desc: "Predictive segments, personalised content and ad optimisation" },
      { name: "AI Workflow Automation", desc: "Automation for documents, email and approvals" },
      { name: "Custom AI API Integration", desc: "OpenAI, Anthropic and Gemini connected to your systems" },
      { name: "AI Analytics & Strategy", desc: "Predictive analytics and AI readiness roadmaps" },
    ],
    whoFor: "Businesses that want useful AI with experienced people overseeing it.",
  },
  {
    href: "/lead-closing",
    eyebrow: "Outbound That Books Meetings",
    title: "Lead Closing",
    description: "An outbound team that calls your lists, qualifies against criteria you agree, and books only sales-ready meetings into your reps' calendars, compliant with TCPA, GDPR and DNC rules.",
    subServices: [
      { name: "Outbound Dialler & List Calling", desc: "Multi-touch calling with local numbers per region" },
      { name: "Discovery & Qualification", desc: "BANT or MEDDIC qualification tailored to your ICP" },
      { name: "Meeting Booking & Hand-off", desc: "Booked calls with a brief, recording and reason to take the meeting" },
      { name: "Pipeline Reporting", desc: "Weekly dial-to-meeting and meeting-to-opportunity ratios" },
    ],
    whoFor: "Sales leaders who want reps closing, not prospecting, without hiring an outbound team.",
  },
  {
    href: "/customer-support",
    eyebrow: "Support, Every Channel",
    title: "Customer Support",
    description: "Voice, email, SMS, chat and AI-agent support under one playbook and one set of SLAs, with 24/7 cover available. AI answers routine questions; named agents handle the rest.",
    subServices: [
      { name: "Voice Support", desc: "Inbound and outbound calls, named agents, recorded transcripts" },
      { name: "Email Support", desc: "Tiered handling against SLAs, with macros and escalation rules" },
      { name: "SMS & Chat Support", desc: "SMS, WhatsApp and web chat in one inbox" },
      { name: "AI Agent Support", desc: "AI answers from your knowledge base, handing off to a person when unsure" },
    ],
    whoFor: "Founders and support leads who need consistent support without building a team in-house.",
  },
];

const whyChoose = [
  { title: "Certified platform experts", desc: "HubSpot, Salesforce and Marketo Engage." },
  { title: "Scoped before we start", desc: "A detailed written proposal before any work begins." },
  { title: "A named account lead", desc: "A person who knows your business, not a ticket queue." },
  { title: "Built to be handed over", desc: "Documented so your team could run it without us." },
];

const vendorComparison = [
  { aspect: "Strategy alignment", you: "One brief, one strategy across every channel and tool", others: "Conflicting briefs, fragmented goals, polite finger-pointing" },
  { aspect: "Speed of decisions", you: "Decisions made inside one room, often inside a day", others: "Three vendors, three threads, three weeks" },
  { aspect: "Cost overhead", you: "One contract, one PM fee, no double-billed work", others: "Project-management charged 3× across vendors who don't talk" },
  { aspect: "Data ownership", you: "Marketing, CRM, and product data on one connected stack", others: "Data fragmented across tools no single vendor fully controls" },
  { aspect: "Accountability", you: "One named partner accountable for revenue outcomes", others: "Each vendor blames the other when targets slip" },
  { aspect: "Compounding value", you: "Insights from one channel actively improve every other", others: "Insights stay trapped inside the agency that earned them" },
];

const investmentTiers: TierItem[] = [
  {
    name: "Sprint",
    range: "Fixed-scope sprint",
    cadence: "fixed-scope · 4–6 weeks",
    tagline: "One clearly defined outcome, delivered quickly.",
    includes: [
      "Discovery + scope workshop in week one",
      "Design and build by senior in-house team",
      "Launch with a 30-day post-go-live window",
      "Documentation + hand-off pack",
    ],
  },
  {
    name: "Retainer",
    range: "Monthly retainer",
    cadence: "monthly · 6-month minimum",
    tagline: "Ongoing strategy and delivery on one or two service lines.",
    includes: [
      "Dedicated lead + specialist pod",
      "Fortnightly working sessions",
      "Monthly roadmap, financials and KPI report",
      "Priority response on every request",
    ],
    featured: true,
  },
  {
    name: "Embedded Partner",
    range: "Embedded partnership",
    cadence: "monthly · 12-month minimum",
    tagline: "We act as your full digital, marketing, CRM and AI team.",
    includes: [
      "Multi-discipline embedded team",
      "Quarterly strategic planning with leadership",
      "Executive sponsor + first-call access",
      "Unlimited tactical execution within scope",
    ],
  },
];

const guarantees: Guarantee[] = [
  { icon: <FileCheck className="h-5 w-5" />, title: "Fixed scope, no surprises", desc: "Every project starts with a written scope. If it isn't in the scope, you don't pay for it." },
  { icon: <Calendar className="h-5 w-5" />, title: "30-day exit on retainers", desc: "After the minimum term, retainers run month to month." },
  { icon: <Lock className="h-5 w-5" />, title: "You own everything", desc: "Code, accounts, integrations, content and data are in your name from day one." },
  { icon: <Repeat className="h-5 w-5" />, title: "Rework, on us", desc: "If a deliverable misses the agreed brief, we redo it at our cost." },
];

const differencePoints = [
  {
    title: "Strategy Before Tactics",
    desc: "No ads, code or AI until we understand your goals, audience and competitors.",
  },
  {
    title: "Integrated Thinking",
    desc: "Marketing, website, CRM and AI designed as one system, not managed piece by piece.",
  },
  {
    title: "AI-Augmented, Human-Led",
    desc: "AI makes the work faster. Strategy, creative and accountability stay with people.",
  },
  {
    title: "Outcomes Over Deliverables",
    desc: "We report on leads, revenue and conversion, not a list of tasks completed.",
  },
];

export default function ServicesPage() {
  // Deep links such as /services#directory land on the right section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 300);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="min-h-screen bg-black text-foreground">
      <SeoHead
        title="Digital Marketing, Software, CRM & AI Services"
        description="Digital marketing, custom web and software, HubSpot/Salesforce/Marketo, AI integration, outbound lead qualification and customer support, from a quality team."
        path="/services"
      jsonLd={webPageJsonLd({ path: "/services", name: "Digital Marketing, Software, CRM & AI Services", description: "Digital marketing, custom web and software, HubSpot/Salesforce/Marketo, AI integration, outbound lead qualification and customer support, from a quality team.", type: "CollectionPage" })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="What we do"
          title="Marketing, software,"
          titleAccent="CRM and AI services."
          subtitle="Digital marketing, custom software, CRM and AI, planned and delivered by a quality team."
          ctaLabel="Book a free strategy call"
          scrollLabel="See every service"
        />

        <Chapter
          id="services-detail"
          n="01"
          label="Six services"
          title={["Six services,", { text: "quality team.", className: "text-foreground/60" }]}
          intro="We plan, build and improve your marketing, technology, CRM and AI as one system."
        >
          <div className="border-t border-white/20">
            {serviceCategories.map((cat, i) => (
              <article key={cat.href} className="grid grid-cols-12 gap-x-6 gap-y-6 py-10 md:py-14 border-b border-white/15" aria-labelledby={`svc-${i}`}>
                <div className="col-span-12 lg:col-span-5">
                  <div className="nyx-label nyx-muted tabular-nums">
                    0{i + 1} · {cat.eyebrow}
                  </div>
                  <h3 id={`svc-${i}`} className="mt-4 font-display font-semibold text-[clamp(1.5rem,3.2vw,3rem)] leading-[0.98] tracking-[-0.04em] max-w-[14ch]">
                    <Link href={cat.href} className="group inline">
                      {cat.title}
                      <ArrowUpRight className="inline-block ml-2 h-[0.6em] w-[0.6em] align-baseline text-[var(--orange)] transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="mt-5 nyx-body nyx-muted max-w-md">{cat.description}</p>
                </div>
                <div className="col-span-12 lg:col-span-7" data-reveal="up">
                  <ul className="grid sm:grid-cols-2 gap-x-8 border-t border-white/15">
                    {cat.subServices.map((sub) => (
                      <li key={sub.name} className="py-4 border-b border-white/10">
                        <div className="font-medium">{sub.name}</div>
                        <div className="mt-1 text-[0.9375rem] nyx-muted">{sub.desc}</div>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 nyx-body">
                    <span className="nyx-label nyx-muted mr-3">Who it's for</span>
                    {cat.whoFor}
                  </p>
                  <Link href={cat.href} className="group mt-6 inline-flex items-center gap-1.5 font-medium">
                    <span className="nyx-ulink">{cat.title} in detail</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Chapter>

        <Chapter
          id="approach"
          n="02"
          label="Our approach"
          title={["Why clients choose us, ", { text: "and stay.", className: "text-foreground/60" }]}
          intro="Clear scope, senior people and work your team can own."
          surface="paper"
          layout="sticky"
        >
          <IndexList items={differencePoints.map((p) => ({ title: p.title, desc: p.desc }))} columns={2} />
          <div className="mt-12">
            <KeyList items={whyChoose.map((w) => ({ k: w.title, v: w.desc }))} />
          </div>
        </Chapter>

        <Chapter
          id="compare"
          n="03"
          label="One partner vs. a stack of vendors"
          title={["The hidden cost of", { text: "five separate agencies.", className: "text-foreground/62" }]}
          intro="A marketing agency, a dev shop, a CRM consultant, an AI freelancer and a designer, rarely talking to each other."
        >
          <Comparison
            headers={["Aspect", "With Nyxgen IT", "Juggling 3–5 vendors"]}
            rows={vendorComparison.map((r) => [r.aspect, r.you, r.others])}
            oursColumn={1}
          />
        </Chapter>

        <Chapter
          id="engage"
          n="04"
          label="How we engage"
          title={["Three ways to", { text: "work with us.", className: "text-foreground/62" }]}
          intro="Sprint to ship one outcome. Retainer to grow an existing channel. Embedded partnership to act as your full digital team."
          surface="paper"
        >
          <InvestmentTiers
            tiers={investmentTiers}
            note="Final scope is confirmed after a free discovery session."
          />
        </Chapter>

        <Chapter id="promises" n="05" label="Our promises" title={["The risk-removal", { text: "small print.", className: "text-foreground/60" }]}>
          <GuaranteeStrip items={guarantees} />
        </Chapter>

        <Chapter
          id="directory"
          n="06"
          label="Every service"
          title={["The full", { text: "service directory.", className: "text-foreground/62" }]}
          intro="Every specialist service we offer, grouped by what it helps you do."
          layout="stack"
          size="md"
        >
          <ServiceDirectory />
        </Chapter>

        <PageContact n="07" title="Ready to put it all under one roof?" subtitle="Tell us where you are and where you want to be. We'll reply with a plan." />
      </main>
      <Footer />
    </div>
  );
}
