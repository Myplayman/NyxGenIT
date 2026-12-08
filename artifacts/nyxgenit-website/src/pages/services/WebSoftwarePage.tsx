import { Chapter, Prose, KeyList, IndexList, StatBand, DeepDive, Steps, Comparison, PageContact } from "@/components/nyx/Sections";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Code2, Database, ServerCog, MonitorSmartphone, LayoutTemplate,
  CheckCircle2, Cpu, Lock, Zap as ZapIcon, RefreshCw, ArrowRight,
  AlertTriangle, ThumbsUp, Layers, GitBranch, Shield,
  FileCheck, Repeat
} from "lucide-react";
import { DeliverableTimeline, type TimelinePhase } from "@/components/shared/DeliverableTimeline";
import { InvestmentTiers, type TierItem } from "@/components/shared/InvestmentTiers";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SampleDeliverables, type Deliverable } from "@/components/shared/SampleDeliverables";

const webDeliverables: Deliverable[] = [
  { icon: <LayoutTemplate className="h-5 w-5" />, name: "Discovery & Scope Doc", format: "PDF · ~25 pages", desc: "Signed-off scope covering goals, audience, sitemap, technical decisions, milestones and acceptance criteria." },
  { icon: <Layers className="h-5 w-5" />, name: "Design System & Figma File", format: "Figma library", desc: "Colours, type, components and states, plus a clickable prototype to review before any code." },
  { icon: <Code2 className="h-5 w-5" />, name: "Production Codebase", format: "GitHub repo in your org", desc: "All source in a repo you own, with branch protection, CI/CD and preview environments." },
  { icon: <Database className="h-5 w-5" />, name: "Architecture & Data Diagram", format: "Diagram + written brief", desc: "Services, databases, integrations and data flows, documented so any engineer can get oriented quickly." },
  { icon: <Shield className="h-5 w-5" />, name: "Security & Performance Report", format: "PDF + Lighthouse trace", desc: "OWASP-aligned review, dependency scan and before/after Core Web Vitals scores." },
  { icon: <GitBranch className="h-5 w-5" />, name: "Hand-off Pack", format: "Notion site + recorded walkthroughs", desc: "Admin docs, runbooks, environment setup, a credentials register and walkthrough videos." },
];

const services = [
  {
    icon: <Code2 className="h-8 w-8" />,
    title: "Custom Web Development",
    tag: "Most Popular",
    whatIsIt: "A website built from scratch for your business and users, no template limits on design, speed, functionality or growth. Your site is often your best salesperson; a slow or generic one loses customers.",
    howWeDoIt: "We start with your goals and audience, then design and build with the framework that fits, React, Next.js or Vue. Senior engineers tune speed and every conversion path.",
    features: ["Pixel-perfect responsive design across all devices", "Core Web Vitals optimized (sub-2s load times)", "SEO-ready architecture from day one", "CMS integration (Contentful, Sanity, WordPress)", "E-commerce & payment gateway integration", "Hosting, security & ongoing maintenance"],
    outcome: "A fast, search-ready site your team can update without a developer.",
  },
  {
    icon: <Database className="h-8 w-8" />,
    title: "Custom CRM Development",
    tag: "Key Differentiator",
    whatIsIt: "A CRM built around your sales stages, data and team, instead of adapting your process to Salesforce or HubSpot defaults. When the system matches how people work, they actually use it.",
    howWeDoIt: "We map your sales process from first lead to post-sale, then build only the fields, automations, dashboards and integrations you need.",
    features: ["Sales pipeline built to your exact stages", "Custom fields, objects & data architecture", "Automated task assignment & follow-up reminders", "Custom reporting dashboards & KPI tracking", "Role-based access control & permissions", "Third-party integrations (email, phone, billing)"],
    outcome: "A CRM your sales team adopts because it fits how they already sell.",
  },
  {
    icon: <ServerCog className="h-8 w-8" />,
    title: "Custom Software Development",
    tag: null,
    whatIsIt: "An application built for one operational problem, internal tools, workflow automation or a customer-facing platform, where packaged software doesn't fit.",
    howWeDoIt: "Structured discovery, then an architecture built to scale and stay maintainable. Agile sprints with regular demos let you shape the product as it's built.",
    features: ["Business process automation & workflow tools", "Internal dashboard & admin systems", "API development & third-party integrations", "Cloud infrastructure (AWS, Google Cloud, Azure)", "Database design & optimisation", "Documentation, training & ongoing support"],
    outcome: "Fewer manual steps, fewer errors and software that grows with you.",
  },
  {
    icon: <MonitorSmartphone className="h-8 w-8" />,
    title: "Web Application Development",
    tag: null,
    whatIsIt: "Browser-based software people log into: project tools, booking systems, customer portals, SaaS products. Unlike a website, users work with live data.",
    howWeDoIt: "Modern front ends (React, Vue, Next.js) on solid back-end APIs, with real-time features where needed and tested on every screen size.",
    features: ["React / Next.js / Vue.js front-end development", "Real-time features (live updates, notifications)", "Authentication, user roles & permissions", "Progressive Web App (PWA) capability", "Scalable cloud deployment & DevOps", "Ongoing feature development & support"],
    outcome: "A secure, responsive app that works on every device.",
  },
  {
    icon: <LayoutTemplate className="h-8 w-8" />,
    title: "Web Design & UI/UX",
    tag: null,
    whatIsIt: "UI is how a product looks; UX is how easy it is to use. Good design removes friction, which lifts conversion and lowers support costs.",
    howWeDoIt: "User research first, then wireframes and clickable prototypes you can test before any code. Final designs ship with a developer-ready design system.",
    features: ["User research & persona development", "Wireframing & interactive Figma prototypes", "Design system & component library creation", "Accessibility compliance (WCAG 2.1 AA)", "Usability testing & iteration", "Developer handoff with detailed specifications"],
    outcome: "Interfaces tested with real users before development starts.",
  },
];

const templateVsCustom = [
  {
    category: "Flexibility",
    template: "Limited to what the template allows; workarounds get costly",
    custom: "Built to your requirements",
  },
  {
    category: "Performance",
    template: "Unused features add weight and slow pages down",
    custom: "Lean code, only what you need",
  },
  {
    category: "Security",
    template: "Popular templates share vulnerabilities and are common targets",
    custom: "Bespoke codebase, security reviewed",
  },
  {
    category: "Scalability",
    template: "Hits a ceiling as you grow; migrating later is expensive",
    custom: "Designed to scale from day one",
  },
  {
    category: "Ownership",
    template: "Dependent on the template vendor's ecosystem",
    custom: "You own every line of code",
  },
  {
    category: "Brand Differentiation",
    template: "Looks like thousands of other sites",
    custom: "Distinct to your brand",
  },
];

const differentiators = [
  { icon: <Cpu className="h-6 w-6" />, title: "Senior Engineers Only", desc: "Projects are led by developers with 8+ years' experience. No juniors on client work." },
  { icon: <Lock className="h-6 w-6" />, title: "Security First", desc: "OWASP-aligned practices, penetration testing and regular security audits from day one." },
  { icon: <ZapIcon className="h-6 w-6" />, title: "Built for speed", desc: "We target 'Good' Core Web Vitals on every project, faster sites convert and rank better." },
  { icon: <RefreshCw className="h-6 w-6" />, title: "Long-Term Partnership", desc: "Maintenance, new features and technical advice continue after launch." },
];

const webTimeline: TimelinePhase[] = [
  { label: "Day 1", title: "Foundations & Sprint Zero", items: [
    "Kick-off workshop and signed-off discovery doc",
    "Design system + brand audit completed",
    "Architecture, hosting and tooling decisions locked",
    "Backlog prioritised in your project workspace",
    "Security review of any existing assets",
  ]},
  { label: "Day 30", title: "Working software in your hands", items: [
    "Wireframes and interactive Figma prototype shipped",
    "Core back-end models, APIs and auth in staging",
    "First user-tested screens reviewed with you",
    "CI/CD pipeline and preview environments live",
    "Fortnightly demos scheduled",
  ]},
  { label: "Day 90", title: "Launched, measured, iterating", items: [
    "Production release with monitoring and analytics",
    "Performance tuned to Core Web Vitals 'Good'",
    "Hand-off documentation and admin training delivered",
    "First post-launch retro with quantified KPIs",
    "Roadmap of the next 90 days agreed",
  ]},
];

const webTiers: TierItem[] = [
  { name: "Marketing Site", range: "Fixed-scope project", cadence: "fixed-scope project", tagline: "A brand or product website on a modern headless stack.", includes: [
    "5–25 pages, fully bespoke design",
    "CMS so your team can edit confidently",
    "Performance and SEO baked in from day one",
    "Analytics + lead-tracking wired into your CRM",
  ]},
  { name: "Custom Application", range: "Fixed-scope project", cadence: "fixed-scope project", tagline: "A web app, internal tool or customer portal built around your workflows.", includes: [
    "Discovery, UX, design and build",
    "Auth, roles, dashboards and reporting",
    "API integrations with your existing stack",
    "30-day post-launch warranty included",
  ], featured: true },
  { name: "Product Partnership", range: "Monthly retainer", cadence: "monthly · 6-month minimum", tagline: "An embedded engineering team for products that ship every sprint.", includes: [
    "Dedicated senior pod (PM + 2 engs + designer)",
    "Two-week sprint cadence with live demos",
    "On-call cover for critical incidents",
    "Quarterly architecture and roadmap reviews",
  ]},
];

const webGuarantees: Guarantee[] = [
  { icon: <FileCheck className="h-5 w-5" />, title: "Fixed scopes, no surprises", desc: "Every project ships against a written scope. Extra work is confirmed in writing first." },
  { icon: <Lock className="h-5 w-5" />, title: "Code & accounts in your name", desc: "GitHub, hosting, domains and third-party services are yours from kick-off." },
  { icon: <Shield className="h-5 w-5" />, title: "Security baseline included", desc: "OWASP-aligned review, dependency scanning and secure auth are standard, not extras." },
  { icon: <Repeat className="h-5 w-5" />, title: "30-day post-launch warranty", desc: "Anything that doesn't work as scoped in the first month after launch, we fix free." },
];

const webFaqs: FAQItem[] = [
  { q: "How long does a typical project take?", a: "A marketing site usually takes 6–10 weeks; a custom web application 3–6 months. We commit to a timeline in writing after discovery and report progress weekly." },
  { q: "Do you build on WordPress, Webflow, or other no-code platforms?", a: "When they're the right tool. Webflow or headless WordPress often suits simple brochure sites; custom workflows, integrations or scale call for a bespoke build." },
  { q: "What happens if my requirements change mid-project?", a: "Changes within the original scope are free. Anything that grows the scope is quoted in writing first, so you decide before extra work starts." },
  { q: "Will I be locked into your hosting or your team forever?", a: "No. You own all code, accounts and credentials from day one, and we provide a full hand-off pack free if you move on." },
  { q: "Who actually does the work, you, or offshore juniors?", a: "Senior in-house engineers. Every project is led by someone with 8+ years' experience, and you meet them before kick-off. We don't outsource client work." },
  { q: "What does ongoing maintenance cost after launch?", a: "Most clients take a small monthly retainer for hosting, updates, security patches, monitoring and minor enhancements. It's optional and quoted on your usage." },
  { q: "Can you take over an existing build from another agency?", a: "Yes, often. We start with a paid technical audit so you know the state of the codebase before committing further." },
];

const process = [
  { num: "01", title: "Discovery & Scoping", desc: "A requirements workshop covering goals, user journeys, constraints and success metrics. You get a scope document and fixed-price proposal before we start." },
  { num: "02", title: "Design & Architecture", desc: "Every screen designed in Figma and approved before development. The technical spec and database design are documented." },
  { num: "03", title: "Agile Development", desc: "Two-week sprints, each ending in a live demo, so you shape the product as it's built." },
  { num: "04", title: "Launch & Support", desc: "QA, user acceptance testing and a managed launch, then monitoring, fixes and ongoing development." },
];

export default function WebSoftwarePage() {
  return (
    <div className="min-h-screen bg-black">
      <SeoHead
        title="Custom Web & Software Development Company"
        description="Custom websites, web applications, bespoke CRMs and business software built by senior engineers, fixed-scope proposals, code you own, and support after launch."
        path="/web-software"
        jsonLd={serviceJsonLd({
          name: "Web & Software Development Services",
          description:
            "Custom websites, web applications, bespoke CRMs and business software built by senior engineers, fixed-scope proposals, code you own, and support after launch.",
          path: "/web-software",
          serviceType: "Software Development",
        })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Web & Software Development"
          title="Custom web and"
          titleAccent="software development."
          subtitle="Websites, CRMs, web apps and software built around how your business actually works."
        />

        <Chapter
          id="what-is"
          n="01"
          label="What is custom development?"
          title={["The difference between fitting in", { text: "and standing out.", className: "opacity-60" }]}
          surface="paper"
          layout="sticky"
        >
          <Prose lede="Custom development means your website, CRM or application is built from the ground up around your goals, users and workflows.">
            <p>
              Off-the-shelf tools make you adapt to the software. Custom software adapts to you.
            </p>
          </Prose>
          <div className="mt-16">
            <KeyList
              title="Our technology capabilities"
              intro="Chosen for each project's needs."
              items={[
                { k: "Front-End", v: "React, Next.js, Vue.js, TypeScript, Tailwind CSS" },
                { k: "Back-End", v: "Node.js, Python, Express, FastAPI, REST & GraphQL APIs" },
                { k: "Databases", v: "PostgreSQL, MySQL, MongoDB, Redis, Supabase" },
                { k: "Cloud & DevOps", v: "AWS, Google Cloud, Vercel, Docker, CI/CD pipelines" },
                { k: "CMS", v: "Contentful, Sanity, Strapi, WordPress (headless)" },
                { k: "Payments", v: "Stripe, PayPal, Square, custom billing logic" },
              ]}
            />
          </div>
        </Chapter>

        <Chapter
          id="compare"
          n="02"
          label="Making the case"
          title={["Custom vs. off-the-shelf:", "the real comparison."]}
          intro="Templates cost less upfront. Here is what they cost later."
        >
          <Comparison
            headers={["Category", "Template / Off-the-Shelf", "Custom Built (Nyxgen IT)"]}
            rows={templateVsCustom.map((r) => [r.category, r.template, r.custom] as [string, string, string])}
            oursColumn={2}
          />
        </Chapter>

        <Chapter
          id="services"
          n="03"
          label="Our services, in depth"
          title={["What we build", { text: "& how we build it.", className: "opacity-60" }]}
          intro="What each service is and how we deliver it."
          surface="paper"
        >
          <DeepDive
            items={services.map((s) => ({
              title: s.title,
              tag: s.tag ?? undefined,
              blocks: [
                { label: "What is it?", text: s.whatIsIt },
                { label: "How we do it", text: s.howWeDoIt },
              ],
              features: s.features,
              outcome: s.outcome,
            }))}
          />
        </Chapter>

        <Chapter
          id="different"
          n="04"
          label="Why choose Nyxgen IT"
          title={["The Nyxgen IT", "difference."]}
          intro="What you can expect at every stage."
        >
          <IndexList items={differentiators} columns={2} />
        </Chapter>

        <Chapter id="process" n="05" label="How we work" title={["Our development", { text: "process.", className: "opacity-60" }]} surface="paper">
          <Steps items={process} />
        </Chapter>

        <Chapter
          id="deliverables"
          n="06"
          label="Sample deliverables"
          title={["What you", { text: "receive.", className: "text-foreground/60" }]}
          intro="The documents, files and code delivered in a typical engagement."
        >
          <SampleDeliverables items={webDeliverables} />
        </Chapter>

        <Chapter
          id="timeline"
          n="07"
          label="What you get, by when"
          title={["The first", { text: "90 days.", className: "opacity-60" }]}
          intro="Concrete deliverables at every milestone."
          surface="paper"
        >
          <DeliverableTimeline phases={webTimeline} />
        </Chapter>

        <Chapter
          id="engage"
          n="08"
          label="How we engage, what's included"
          title={["Three ways", { text: "to work with us.", className: "text-foreground/60" }]}
          intro="Final scope is confirmed after a free discovery session."
        >
          <InvestmentTiers
            tiers={webTiers}
            note="Hosting, third-party services and content production are billed at cost, never marked up."
          />
        </Chapter>

        <Chapter
          id="promises"
          n="09"
          label="Risk removed"
          title={["Our promises,", "in writing."]}
          intro="As much of the risk as possible sits on our side, in the contract."
          surface="accent"
        >
          <GuaranteeStrip items={webGuarantees} />
        </Chapter>

        <Chapter
          id="faq"
          n="10"
          label="Frequently asked"
          title={["Common", { text: "questions.", className: "text-foreground/60" }]}
          layout="sticky"
        >
          <FAQAccordion items={webFaqs} />
        </Chapter>

        <section className="surface-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <RelatedLinks
              eyebrow="Continue exploring"
              heading="Related services & resources."
              items={[
                { label: "AI Integration", href: "/ai-integration", desc: "Build AI into the product, agents, automations and evaluation." },
                { label: "Digital & Social Marketing", href: "/digital-marketing", desc: "Bring qualified traffic to what you've just launched." },
                { label: "HubSpot / Salesforce / Marketo", href: "/hubspot-crm", desc: "Connect the new build to your CRM and revenue operations." },
                { label: "Customer Support", href: "/customer-support", desc: "Multi-channel support and AI agents after launch." },
                { label: "Web & software tech stack", href: "/tech-stack", desc: "TypeScript, Next.js, Hydrogen, Postgres, AWS, Vercel and more." },
                { label: "Blog", href: "/blog", desc: "Practice notes, including a year of AI-led web development." },
                { label: "Contact us", href: "/contact", desc: "Send us the brief, we reply within one business day." },
              ]}
            />
          </div>
        </section>

        <PageContact
          n="11"
          title="Tell us what you're building."
          subtitle="We'll reply with a clear scope, timeline and fixed-price proposal."
          word="Let's build"
        />
      </main>
      <Footer />
    </div>
  );
}
