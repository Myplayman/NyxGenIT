import { SeoHead } from "@/components/shared/SeoHead";
import { Chapter, Prose, KeyList, IndexList, StatBand, DeepDive, Steps, Comparison, PageContact } from "@/components/nyx/Sections";
import { serviceJsonLd } from "@/lib/seo";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Headphones, Mail, MessageSquare, Bot, ShieldCheck,
  Calendar, Lock, Repeat, BookOpen, BarChart3, Clock,
} from "lucide-react";
import { DeliverableTimeline, type TimelinePhase } from "@/components/shared/DeliverableTimeline";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SampleDeliverables, type Deliverable } from "@/components/shared/SampleDeliverables";

const channels = [
  {
    icon: <Headphones className="h-8 w-8" />,
    title: "Voice Support",
    desc: "Inbound and outbound calls handled by named agents using your tone of voice, recorded, transcribed and searchable in your CRM.",
    features: ["Inbound + outbound voice", "Named agents per account", "Call recording + transcripts", "Local-presence numbers per region"],
  },
  {
    icon: <Mail className="h-8 w-8" />,
    title: "Email Support",
    desc: "Tier-1 and tier-2 email against agreed SLAs, with macros, knowledge-base links and escalation rules in your helpdesk.",
    features: ["Tiered handling with clear SLAs", "Macro and template library", "Tagging + reporting per topic", "Escalation paths to your team"],
  },
  {
    icon: <MessageSquare className="h-8 w-8" />,
    title: "SMS & Chat Support",
    desc: "SMS and live chat from the same agents and playbook as voice and email, so answers are consistent everywhere.",
    features: ["SMS, WhatsApp and web chat", "Unified inbox per customer", "Hand-off to voice when needed", "Compliance with consent rules"],
  },
  {
    icon: <Bot className="h-8 w-8" />,
    title: "AI Agent Support",
    desc: "AI agents trained on your knowledge base answer tier-1 questions 24/7; named agents handle edge cases and complaints.",
    features: ["Knowledge-base grounded answers", "Confidence-based human hand-off", "Refusal & safety policy enforced", "Cost & accuracy dashboards"],
  },
];

const csDeliverables: Deliverable[] = [
  { icon: <BookOpen className="h-5 w-5" />, name: "Support Playbook", format: "Notion site", desc: "Tone of voice, macros, escalation paths, AI hand-off rules and complaint handling, yours, refreshed quarterly." },
  { icon: <BookOpen className="h-5 w-5" />, name: "Knowledge Base", format: "Helpdesk articles", desc: "A searchable knowledge base for every recurring ticket type, used by both agents and the AI." },
  { icon: <BarChart3 className="h-5 w-5" />, name: "SLA Dashboard", format: "Live dashboard URL", desc: "First-response time, resolution time, CSAT and AI deflection, live and reviewed monthly." },
  { icon: <Clock className="h-5 w-5" />, name: "Weekly Operations Review", format: "30-min meeting", desc: "Volume by channel, recurring issues, AI hand-offs and what to fix next in the product or knowledge base." },
];

const csTimeline: TimelinePhase[] = [
  { label: "Day 1", title: "Onboard & document", items: [
    "Tone-of-voice and policy playbook signed off",
    "Helpdesk, telephony and AI agent provisioned",
    "Knowledge base and macros built from existing tickets",
    "Named agents trained and shadowed on your product",
    "Cadence with your support owner agreed",
  ]},
  { label: "Day 30", title: "Live across channels", items: [
    "Voice, email, SMS and AI agent live against SLAs",
    "First weekly operations review delivered",
    "AI hand-off thresholds tuned with safety in mind",
    "Top recurring issues fed back to product",
    "First CSAT cohort reviewed",
  ]},
  { label: "Day 90", title: "Compounding ops", items: [
    "Cost per ticket trending down month-on-month",
    "AI deflection rate and CSAT both stable or improving",
    "Knowledge base re-tuned around real ticket data",
    "Quarterly review with a 12-month plan",
    "Runbooks documented end-to-end",
  ]},
];

const csGuarantees: Guarantee[] = [
  { icon: <ShieldCheck className="h-5 w-5" />, title: "SLAs in writing", desc: "First-response and resolution SLAs per channel are in the contract and reported weekly." },
  { icon: <Calendar className="h-5 w-5" />, title: "30-day exit", desc: "After the minimum term, support runs month to month on a calendar month's notice." },
  { icon: <Lock className="h-5 w-5" />, title: "Your tenancy, your data", desc: "Helpdesk, knowledge base, telephony and AI logs live in your accounts. We're admins, never owners." },
  { icon: <Repeat className="h-5 w-5" />, title: "Human-in-the-loop AI", desc: "AI hands off to a person on low confidence, complaints or any topic you rule out, never silently." },
];

const csFaqs: FAQItem[] = [
  { q: "Can you cover 24/7?", a: "Yes. Our Punjab and US teams cover business hours in most regions, and named overnight agents provide full 24/7 cover." },
  { q: "Do you replace our in-house team or augment it?", a: "Either. We can run all of support, or cover nights, weekends or a specific channel for your existing team." },
  { q: "How does the AI agent fit in?", a: "It answers tier-1 questions from your knowledge base, hands off to a person when unsure or on sensitive topics, and is monitored for cost and accuracy. Complaints always reach a person." },
  { q: "Whose helpdesk and telephony do you use?", a: "Yours, Zendesk, Intercom, HubSpot Service Hub, Freshdesk and others. We set up telephony and AI or use what you have." },
  { q: "What about compliance, GDPR, HIPAA, PCI?", a: "We design channels around your compliance needs. Recordings, transcripts and AI logs follow your retention, residency and redaction rules, and sensitive work runs in your own accounts." },
  { q: "How do you bill?", a: "A monthly retainer for agents, AI, telephony and reporting. Usage costs are passed through at cost." },
];

export default function CustomerSupportPage() {
  return (
    <div className="min-h-screen bg-black">
      <SeoHead
        title="Outsourced Customer Support Services"
        description="Outsourced customer support across voice, email, SMS, chat and AI agents, under one playbook and written SLAs. 24/7 cover available."
        path="/customer-support"
        jsonLd={serviceJsonLd({
          name: "Customer Support Services",
          description:
            "Outsourced customer support across voice, email, SMS, chat and AI agents, under one playbook and written SLAs. 24/7 cover available.",
          path: "/customer-support",
          serviceType: "Customer Support",
        })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Customer Support"
          title="Support across every"
          titleAccent="channel that matters."
          subtitle="Voice, email, SMS and AI-agent support under one playbook and one set of SLAs. AI answers routine questions; named agents handle the rest."
        />

        <Chapter
          id="what-we-do"
          n="01"
          label="Channels"
          title={["Four channels.", { text: "One playbook.", className: "opacity-60" }]}
          intro="Same tone, data and SLAs across voice, email, SMS and AI."
          surface="paper"
        >
          <DeepDive
            items={channels.map((s) => ({
              title: s.title,
              blocks: [{ label: "What it is", text: s.desc }],
              features: s.features,
            }))}
          />
        </Chapter>

        <Chapter
          id="deliverables"
          n="02"
          label="Sample deliverables"
          title={["What you", { text: "receive.", className: "text-foreground/60" }]}
          intro="Written, owned documentation, so support doesn't depend on any one agent."
        >
          <SampleDeliverables items={csDeliverables} />
        </Chapter>

        <Chapter
          id="timeline"
          n="03"
          label="What you get, by when"
          title={["The first", { text: "90 days.", className: "opacity-60" }]}
          surface="paper"
        >
          <DeliverableTimeline phases={csTimeline} />
        </Chapter>

        <Chapter id="promises" n="04" label="Risk removed" title={["Our promises,", "in writing."]} surface="accent">
          <GuaranteeStrip items={csGuarantees} />
        </Chapter>

        <Chapter
          id="faq"
          n="05"
          label="Frequently asked"
          title={["Common", { text: "questions.", className: "text-foreground/60" }]}
          layout="sticky"
        >
          <FAQAccordion items={csFaqs} />
        </Chapter>

        <section className="surface-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <RelatedLinks
              eyebrow="Continue exploring"
              heading="Related services."
              items={[
                { label: "Lead Closing", href: "/lead-closing", desc: "Outbound calling with qualified hand-off to your sales team." },
                { label: "AI Integration", href: "/ai-integration", desc: "Human-supervised AI agents and automation across your stack." },
                { label: "HubSpot / Salesforce / Marketo", href: "/hubspot-crm", desc: "CRM and Service Hub set up to fit your workflow." },
                { label: "Web & Software Development", href: "/web-software", desc: "Web apps and customer portals that reduce ticket volume." },
                { label: "Tech Stack", href: "/tech-stack", desc: "The helpdesks, telephony, AI and analytics we work with." },
                { label: "Blog", href: "/blog", desc: "Monthly practice notes from the team." },
              ]}
            />
          </div>
        </section>

        <PageContact n="06" title="Let's talk about your support." subtitle="Tell us your channels, volumes and SLAs. We'll reply with a plan and a cost model." />
      </main>
      <Footer />
    </div>
  );
}
