import { Chapter, Prose, KeyList, IndexList, StatBand, DeepDive, Steps, Comparison, PageContact } from "@/components/nyx/Sections";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SiHubspot, SiSalesforce } from "react-icons/si";
import {
  Zap, CheckCircle2, ArrowRight, Settings, GitBranch, GraduationCap,
  HeartHandshake, Upload, Users, BarChart3, Mail, TrendingUp,
  Award, Lock, Network, Shield
} from "lucide-react";
import { DeliverableTimeline, type TimelinePhase } from "@/components/shared/DeliverableTimeline";
import { InvestmentTiers, type TierItem } from "@/components/shared/InvestmentTiers";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SampleDeliverables, type Deliverable } from "@/components/shared/SampleDeliverables";

const crmDeliverables: Deliverable[] = [
  { icon: <Settings className="h-5 w-5" />, name: "Platform Audit Report", format: "PDF · ~30 pages", desc: "Pipelines, fields, automations, integrations and data quality in your current HubSpot, Salesforce or Marketo setup, with a prioritised fix list." },
  { icon: <GitBranch className="h-5 w-5" />, name: "Data Model & Pipeline Blueprint", format: "Diagram + spec doc", desc: "Objects, properties, lifecycle stages, pipelines and lead routing, signed off before anything is built." },
  { icon: <Upload className="h-5 w-5" />, name: "Migration Plan & Reconciliation Pack", format: "Workbook + log files", desc: "Field mapping, dry runs, reconciliation and post-migration counts that prove no records were lost." },
  { icon: <BarChart3 className="h-5 w-5" />, name: "Reporting & Dashboard Suite", format: "Native CRM dashboards", desc: "Role-specific dashboards for sales leaders, reps, marketing, ops and executives, fully editable and yours." },
  { icon: <HeartHandshake className="h-5 w-5" />, name: "Sales-Ops Playbook", format: "Notion site + slide deck", desc: "Lifecycle stages, scoring rules, SLAs, sales process and automation behaviour, written for any new admin." },
  { icon: <GraduationCap className="h-5 w-5" />, name: "Training & Hand-off Pack", format: "Recorded videos + admin guide", desc: "Training videos for sales, marketing and admins, plus an admin guide to every automation and integration." },
];

const platforms = [
  {
    icon: <SiHubspot className="text-5xl" />,
    name: "HubSpot",
    color: "from-transparent to-transparent",
    borderColor: "border-[#E4533A]/30",
    cert: "HubSpot Certified Partner",
    whatIsIt: "An all-in-one CRM covering marketing automation, sales pipeline, customer service and content, so marketing and sales work from the same records.",
    bestFor: "Best for: Growing businesses (50–5,000 employees) that want marketing and sales fully aligned under one platform.",
    services: [
      "CRM setup, custom properties & pipeline configuration",
      "Marketing Hub, email, workflows, landing pages, ads",
      "Sales Hub, sequences, meeting links, deal tracking",
      "Service Hub, ticketing, knowledge base, SLA setup",
      "Operations Hub, data sync & automation",
      "Custom reporting, dashboards & attribution",
      "HubSpot + website integration & tracking",
    ],
    keyFeature: "One contact record shows every email, site visit, call and ticket, so everyone has the full picture.",
  },
  {
    icon: <SiSalesforce className="text-5xl" />,
    name: "Salesforce",
    color: "from-transparent to-transparent",
    borderColor: "border-[#C26240]/30",
    cert: "Salesforce Certified Expert",
    whatIsIt: "The most customisable enterprise CRM, able to model almost any sales process through custom objects, Flow automation and thousands of AppExchange integrations.",
    bestFor: "Best for: Mid-market and enterprise organisations (500+ employees) with complex, multi-team sales processes and enterprise data requirements.",
    services: [
      "Sales Cloud setup & pipeline customisation",
      "Custom objects, fields & validation rules",
      "Flow automation (including Process Builder migration)",
      "AppExchange integration & management",
      "Data migration & deduplication",
      "User roles, profiles & permission sets",
      "Custom reports, dashboards & Tableau integration",
    ],
    keyFeature: "Handles anything from simple B2B pipelines to multi-territory enterprise deals with approval workflows.",
  },
  {
    icon: <Zap className="text-5xl" />,
    name: "Marketo Engage",
    color: "from-transparent to-transparent",
    borderColor: "border-[#D29A2C]/30",
    cert: "Marketo Engage Expert",
    whatIsIt: "Adobe's B2B marketing automation platform, built for lead scoring, multi-touch attribution, account-based marketing and large personalised email programmes.",
    bestFor: "Best for: Enterprise marketing teams (1,000+ employees) running complex, multi-channel demand generation with large prospect databases.",
    services: [
      "Marketo instance setup & workspace architecture",
      "Lead scoring model design & implementation",
      "Email program & engagement programme builds",
      "Landing page & form design",
      "Marketo-Salesforce native sync configuration",
      "Revenue cycle model & lifecycle stage mapping",
      "Deliverability optimisation & technical audit",
    ],
    keyFeature: "Lead scoring and lifecycle stages give marketing and sales a shared definition of 'ready', so only sales-ready leads reach reps.",
  },
];

const crmExplainer = [
  {
    icon: <Users className="h-8 w-8" />,
    title: "What Is a CRM?",
    desc: "Software that records every interaction with leads and customers, contacts, emails, calls, deal stages, tasks and notes, in one place.",
  },
  {
    icon: <Mail className="h-8 w-8" />,
    title: "What Is Marketing Automation?",
    desc: "Software that sends the right message at the right time without manual work: a guide download can trigger emails, update a lead score and alert sales.",
  },
  {
    icon: <BarChart3 className="h-8 w-8" />,
    title: "Why it matters",
    desc: "Connected marketing, sales and service data means fewer lost leads, fewer blind spots and a pipeline you can forecast.",
  },
  {
    icon: <TrendingUp className="h-8 w-8" />,
    title: "Getting it right",
    desc: "The value comes from the setup, not the licence. A well-configured CRM gets used; a poorly configured one gets ignored.",
  },
];

const whatWeDo = [
  {
    icon: <Upload className="h-6 w-6" />,
    title: "Implementation",
    desc: "Setup from scratch, configuration, custom fields, pipeline stages, permissions and integrations, live on an agreed timeline.",
  },
  {
    icon: <GitBranch className="h-6 w-6" />,
    title: "CRM Migration",
    desc: "From Zoho, Pipedrive, spreadsheets or custom systems to HubSpot or Salesforce: mapping, cleansing, de-duplication, historical import and validation, with no data lost.",
  },
  {
    icon: <Settings className="h-6 w-6" />,
    title: "Integration",
    desc: "Your CRM connected to your website, email, accounting, ERP, billing and success tools, native connectors or custom APIs.",
  },
  {
    icon: <GraduationCap className="h-6 w-6" />,
    title: "Training & Enablement",
    desc: "Role-based training for admins, reps, marketers and managers, so the system actually gets used.",
  },
  {
    icon: <HeartHandshake className="h-6 w-6" />,
    title: "Ongoing Optimisation",
    desc: "A monthly retainer for new automations, reports, integrations, data hygiene and advice as you grow.",
  },
];

const whyExpert = [
  { stat: "6–10 wks", desc: "for a typical onboarding, live and trained" },
  { stat: "8–14 wks", desc: "for a migration from a legacy CRM" },
  { stat: "0", desc: "records lost, every migration is reconciled" },
  { stat: "3", desc: "platforms, quality team" },
];

const crmTimeline: TimelinePhase[] = [
  { label: "Day 1", title: "Audit, blueprint, alignment", items: [
    "Audit of current CRM (or platform-selection workshop)",
    "Stakeholder interviews across sales, marketing, service",
    "Data model and pipeline blueprint signed off",
    "Migration plan and risk register agreed",
    "Project workspace and weekly cadence live",
  ]},
  { label: "Day 30", title: "Build & data migration", items: [
    "Pipelines, properties and automations configured",
    "Data cleansed, deduplicated and migrated to staging",
    "Integrations to email, web and finance live",
    "First reports and dashboards reviewed with you",
    "Admin training session delivered",
  ]},
  { label: "Day 90", title: "Adopted, optimised, owned", items: [
    "Production go-live with role-based training",
    "Sales-ops playbook and lifecycle stages documented",
    "First 30-day optimisation pass complete",
    "Adoption metrics tracked and shared monthly",
    "Roadmap of next-quarter automations agreed",
  ]},
];

const crmTiers: TierItem[] = [
  { name: "Onboarding", range: "Fixed 6–10 week project", cadence: "fixed 6–10 week project", tagline: "A new HubSpot, Salesforce or Marketo setup, with your team trained and live.", includes: [
    "Discovery and architecture blueprint",
    "Pipelines, automations and dashboards",
    "Data import and cleansing",
    "Role-specific training and documentation",
  ]},
  { name: "Migration & Rebuild", range: "Fixed-scope project", cadence: "fixed-scope project", tagline: "Move off a legacy CRM, or fix a broken one, without losing a record.", includes: [
    "Data audit and mapping plan",
    "Zero-loss migration with reconciliation reports",
    "Re-architected pipelines and automations",
    "Parallel-run plus managed cutover support",
  ], featured: true },
  { name: "Admin Retainer", range: "Monthly retainer", cadence: "monthly · rolling", tagline: "Ongoing CRM admin, optimisation and advice.", includes: [
    "Named admin plus part-time strategist",
    "New automations, reports and integrations",
    "Quarterly health-checks and clean-ups",
    "First-call support inside one business day",
  ]},
];

const crmGuarantees: Guarantee[] = [
  { icon: <Shield className="h-5 w-5" />, title: "Zero-loss migrations", desc: "Every migration runs in parallel with reconciliation reports. If a single record fails to import, you see it before cutover, never after." },
  { icon: <Award className="h-5 w-5" />, title: "Certified specialists", desc: "Every consultant on your account holds current HubSpot, Salesforce or Marketo certifications, and we publish them by name." },
  { icon: <Lock className="h-5 w-5" />, title: "Your tenancy, your access", desc: "We work inside your existing licences as named users, never behind a partner wall. Revoking our access takes one click, anytime." },
  { icon: <Network className="h-5 w-5" />, title: "Vendor-neutral advice", desc: "We sell expertise, not licences. If HubSpot isn't the right answer for you, we'll say so, even when it costs us a project." },
];

const crmFaqs: FAQItem[] = [
  { q: "How do you decide between HubSpot, Salesforce, and Marketo?", a: "We look at team size, deal complexity, existing tools and reporting needs in a selection workshop. We take no vendor commission, so the recommendation is about fit." },
  { q: "Can you fix a HubSpot or Salesforce instance that's already a mess?", a: "Yes, about 40% of our CRM work is fixing inherited setups. A paid audit first tells you what's worth keeping before any rebuild." },
  { q: "Will my team actually adopt the new system?", a: "Adoption is designed in: pipelines, fields and automations follow how your team already works. We train by role and measure adoption monthly." },
  { q: "How long does a typical migration take?", a: "Onboarding takes 6–10 weeks; legacy migrations 8–14 weeks depending on the data. We commit to a date in writing after discovery." },
  { q: "Can you integrate the CRM with the rest of our stack?", a: "Yes, email, web, finance (Xero, QuickBooks, NetSuite), helpdesk, billing and internal tools. Native connectors first, custom APIs where needed." },
  { q: "Do you charge for our software licences too?", a: "No. You buy licences directly from the vendor. We bill only for our time, with no licence margin." },
  { q: "What if we want to bring this in-house later?", a: "We expect you to. Every engagement includes documentation, training and a hand-off pack, and we'll train your new admin before stepping back." },
];

const process = [
  { num: "01", title: "Platform Audit", desc: "We review your current setup, or compare platforms if you're starting fresh, and list every gap and opportunity." },
  { num: "02", title: "Blueprint Design", desc: "We document the data model, custom objects, automation logic, integrations and reporting. You approve it before we build." },
  { num: "03", title: "Build & Configure", desc: "Weekly check-ins and demos. Every automation and integration is tested, and documentation is written as we go." },
  { num: "04", title: "Training & Launch", desc: "Role-based training and a managed go-live, then adoption monitoring and monthly optimisation." },
];

export default function HubspotCrmPage() {
  return (
    <div className="min-h-screen bg-black">
      <SeoHead
        title="HubSpot, Salesforce & Marketo Implementation"
        description="Certified HubSpot, Salesforce and Marketo implementation, CRM migration, integration, training and optimisation, new setups or fixing an inherited one."
        path="/hubspot-crm"
        jsonLd={serviceJsonLd({
          name: "HubSpot, Salesforce & Marketo Implementation",
          description:
            "Certified HubSpot, Salesforce and Marketo implementation, CRM migration, integration, training and optimisation, new setups or fixing an inherited one.",
          path: "/hubspot-crm",
          serviceType: "CRM Consulting",
        })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="HubSpot · Salesforce · Marketo"
          title="HubSpot, Salesforce"
          titleAccent="and Marketo experts."
          subtitle="Certified implementation, migration, integration and ongoing optimisation of your CRM and marketing automation."
        />

        <Chapter
          id="foundations"
          n="01"
          label="The foundations"
          title={["Understanding CRM &", { text: "marketing automation.", className: "opacity-60" }]}
          intro="What these tools do, and why setup matters as much as the platform."
          surface="paper"
        >
          <IndexList items={crmExplainer} />
        </Chapter>

        <Chapter
          id="expert"
          n="02"
          label="The expert imperative"
          title={["What expert", "implementation looks like."]}
          intro="A CRM is only as good as its setup. Our typical timelines:"
          surface="accent"
        >
          <StatBand items={whyExpert.map((w) => ({ value: w.stat, label: w.desc }))} />
        </Chapter>

        <Chapter
          id="platforms"
          n="03"
          label="Platform expertise, in depth"
          title={["Three platforms.", { text: "Dedicated team for all services.", className: "text-foreground/60" }]}
          intro="What each platform is, who it suits and what we do on it."
        >
          <DeepDive
            items={platforms.map((p) => ({
              title: p.name,
              kicker: p.cert,
              blocks: [
                { label: "What is it?", text: p.whatIsIt },
                { label: "Best for", text: p.bestFor.replace(/^Best for:\s*/, "") },
                { label: "Key capability", text: p.keyFeature },
              ],
              featuresLabel: "What we do for you",
              features: p.services,
            }))}
          />
        </Chapter>

        <Chapter
          id="services"
          n="04"
          label="Our services"
          title={["End-to-end", { text: "CRM services.", className: "opacity-60" }]}
          intro="From first setup to ongoing optimisation."
          surface="paper"
        >
          <IndexList items={whatWeDo} columns={2} />
        </Chapter>

        <Chapter id="process" n="05" label="Our process" title={["Our process,", { text: "step by step.", className: "text-foreground/60" }]}>
          <Steps items={process} />
        </Chapter>

        <Chapter
          id="deliverables"
          n="06"
          label="Sample deliverables"
          title={["What you", { text: "receive.", className: "opacity-60" }]}
          intro="Written, owned documentation, so the knowledge doesn't leave with a consultant."
          surface="paper"
        >
          <SampleDeliverables items={crmDeliverables} />
        </Chapter>

        <Chapter
          id="timeline"
          n="07"
          label="What you get, by when"
          title={["The first", { text: "90 days.", className: "text-foreground/60" }]}
          intro={'A predictable implementation cadence with concrete deliverables at every milestone. No black-box months, no "ten weeks of configuration" with nothing to show.'}
        >
          <DeliverableTimeline phases={crmTimeline} />
        </Chapter>

        <Chapter
          id="engage"
          n="08"
          label="How we engage, what's included"
          title={["Onboarding, migration", { text: "or ongoing admin.", className: "opacity-60" }]}
          intro="Final scope is confirmed after a free discovery session."
          surface="paper"
        >
          <InvestmentTiers
            tiers={crmTiers}
            note="You buy software licences directly from the vendor. We never resell or mark them up."
          />
        </Chapter>

        <Chapter
          id="promises"
          n="09"
          label="Risk removed"
          title={["Our promises,", "in writing."]}
          intro="Commitments built into every CRM contract."
          surface="accent"
        >
          <GuaranteeStrip items={crmGuarantees} />
        </Chapter>

        <Chapter
          id="faq"
          n="10"
          label="Frequently asked"
          title={["Common", { text: "questions.", className: "text-foreground/60" }]}
          layout="sticky"
        >
          <FAQAccordion items={crmFaqs} />
        </Chapter>

        <section className="surface-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <RelatedLinks
              eyebrow="Continue exploring"
              heading="Related services & resources."
              items={[
                { label: "Lead Closing", href: "/lead-closing", desc: "Outbound calling with qualified meetings booked straight into your CRM." },
                { label: "Digital & Social Marketing", href: "/digital-marketing", desc: "B2B and B2C demand generation feeding your pipeline." },
                { label: "AI Integration", href: "/ai-integration", desc: "AI lead scoring, enrichment and automation on top of your CRM." },
                { label: "Customer Support", href: "/customer-support", desc: "Multi-channel support and AI agents aligned with Service Hub." },
                { label: "CRM tech stack", href: "/tech-stack", desc: "HubSpot, Salesforce, Marketo and Segment, what we choose, and when." },
                { label: "Blog", href: "/blog", desc: "Practice notes, including what we find in inherited setups." },
                { label: "Contact us", href: "/contact", desc: "Send us the brief, we reply within one business day." },
              ]}
            />
          </div>
        </section>

        <PageContact
          n="11"
          title="Let's fix your CRM."
          subtitle="Starting fresh, fixing an existing setup or migrating, tell us where you are."
        />
      </main>
      <Footer />
    </div>
  );
}
