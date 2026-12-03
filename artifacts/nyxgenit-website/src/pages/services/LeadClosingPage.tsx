import { SeoHead } from "@/components/shared/SeoHead";
import { Chapter, Prose, KeyList, IndexList, StatBand, DeepDive, Steps, Comparison, PageContact } from "@/components/nyx/Sections";
import { serviceJsonLd } from "@/lib/seo";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  PhoneCall, Headphones, Target, ListChecks, Handshake, BarChart3,
  ShieldCheck, Calendar, Lock, Repeat,
} from "lucide-react";
import { DeliverableTimeline, type TimelinePhase } from "@/components/shared/DeliverableTimeline";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SampleDeliverables, type Deliverable } from "@/components/shared/SampleDeliverables";

const services = [
  {
    icon: <Target className="h-8 w-8" />,
    title: "Outbound Dialler & List Calling",
    desc: "We call your existing lists or new prospect data at the right cadence, with voicemail, email and SMS follow-up until we get a clear yes or no.",
    features: ["Cadenced multi-touch dialler (call + email + SMS)", "Caller ID warm-up and spam-flag monitoring", "Local-presence numbers per region", "Recorded calls with searchable transcripts"],
  },
  {
    icon: <ListChecks className="h-8 w-8" />,
    title: "Discovery & Qualification (BANT/MEDDIC)",
    desc: "Interested leads get a structured qualification call, written up in your CRM, so only sales-ready opportunities reach your reps.",
    features: ["Custom qualification framework per ICP", "Pain, budget, authority and timing captured", "Disqualification reasons logged for marketing feedback", "CRM-ready note pasted into the right object"],
  },
  {
    icon: <Handshake className="h-8 w-8" />,
    title: "Meeting Booking & Hand-off",
    desc: "Qualified leads are booked into your reps' calendars with an agenda, qualification notes, a recording and the reason the meeting is worth taking.",
    features: ["Native calendar integration (Google / Microsoft)", "Pre-meeting brief sent to the AE", "Reschedule and no-show recovery flow", "Show-rate dashboard with weekly review"],
  },
  {
    icon: <BarChart3 className="h-8 w-8" />,
    title: "Pipeline Reporting & Feedback Loop",
    desc: "Weekly dial-to-meeting and meeting-to-opportunity ratios, used to tighten the script, list and qualification bar with your sales team.",
    features: ["Weekly metrics: dials, contacts, meetings, opps", "Win/loss feedback fed back into the script", "Cohort tracking by source / campaign", "Monthly business review with your sales lead"],
  },
];

const lcDeliverables: Deliverable[] = [
  { icon: <PhoneCall className="h-5 w-5" />, name: "Calling Playbook", format: "Notion site + scripts", desc: "Voicemail scripts, openers, objection handling, qualification framework and hand-off template, yours, refreshed monthly." },
  { icon: <ListChecks className="h-5 w-5" />, name: "ICP & List Strategy", format: "PDF + workbook", desc: "Your ideal customer profile, list sources, suppression rules and reasons to call, agreed before any dialling." },
  { icon: <Handshake className="h-5 w-5" />, name: "Booked Meetings, In-CRM", format: "HubSpot / Salesforce records", desc: "Each booked meeting is a complete CRM record: contact, account, qualification notes, recording and source." },
  { icon: <BarChart3 className="h-5 w-5" />, name: "Weekly Pipeline Report", format: "Dashboard + 30-min review", desc: "Dials, contact rate, meetings booked, show rate and meeting-to-opportunity conversion, with next week's priorities." },
];

const lcTimeline: TimelinePhase[] = [
  { label: "Day 1", title: "Onboard & calibrate", items: [
    "ICP, qualification framework and scripts written",
    "List sources signed off and first lists pulled",
    "CRM, dialler and number provisioning live",
    "Practice calls and hand-off rehearsals with your AEs",
    "Weekly cadence with sales lead agreed",
  ]},
  { label: "Day 30", title: "Live, learning fast", items: [
    "Daily dial cadence in production",
    "First cohort of meetings booked and reviewed",
    "Script and qualification bar tightened weekly",
    "Show-rate and recovery flow tuned",
    "Mid-month KPI review delivered",
  ]},
  { label: "Day 90", title: "Compounding hand-off", items: [
    "Cost-per-meeting trending down month-on-month",
    "Win/loss feedback rewritten into the script",
    "Top-performing list sources scaled with confidence",
    "Quarterly review with a 12-month plan",
    "Repeatable playbook documented end-to-end",
  ]},
];

const lcGuarantees: Guarantee[] = [
  { icon: <ShieldCheck className="h-5 w-5" />, title: "Qualified, or it's not a meeting", desc: "If a booked meeting doesn't meet the agreed bar, it doesn't count and isn't billed." },
  { icon: <Calendar className="h-5 w-5" />, title: "30-day exit", desc: "After the minimum term, the engagement runs month to month on a calendar month's notice." },
  { icon: <Lock className="h-5 w-5" />, title: "Your CRM, your numbers", desc: "Contacts, calls, recordings and outcomes live in your CRM and dialler accounts, not ours." },
  { icon: <Repeat className="h-5 w-5" />, title: "Compliance-first", desc: "TCPA, GDPR and DNC compliance built into the dialler setup, with documented suppression and consent." },
];

const lcFaqs: FAQItem[] = [
  { q: "Do you work cold lists or only inbound leads?", a: "Both: inbound leads that need qualifying before sales sees them, and outbound to cold lists matched to your ideal customer." },
  { q: "What does 'qualified' actually mean?", a: "We agree the bar with your sales leaders in week one, usually a BANT or MEDDIC variant. Meetings below the bar don't count." },
  { q: "Whose dialler and CRM do you use?", a: "Yours, HubSpot, Salesforce, Pipedrive and others. We set up a dialler or use yours, and you see every recording and transcript." },
  { q: "How do you handle compliance?", a: "Every list is scrubbed for TCPA, GDPR and DNC, consent is recorded, calling windows follow local rules and suppression is documented. We won't call a list we can't call compliantly." },
  { q: "Can you handle multilingual or international calling?", a: "Yes, mainly English across North America, the UK, EU and APAC, with local numbers. Other languages by arrangement." },
  { q: "How do you bill?", a: "A monthly retainer covering people, dialler, numbers and reporting. We avoid pay-per-meeting because it rewards booking poor meetings." },
];

export default function LeadClosingPage() {
  return (
    <div className="min-h-screen bg-black">
      <SeoHead
        title="Outbound Appointment Setting & Lead Qualification"
        description="An outbound calling team that qualifies your leads against agreed criteria and books sales-ready meetings into your CRM. TCPA, GDPR and DNC compliant."
        path="/lead-closing"
        jsonLd={serviceJsonLd({
          name: "B2B Lead Generation & Lead Closing",
          description:
            "An outbound calling team that qualifies your leads against agreed criteria and books sales-ready meetings into your CRM. TCPA, GDPR and DNC compliant.",
          path: "/lead-closing",
          serviceType: "Sales Development",
        })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Lead Closing"
          title="Outbound that earns"
          titleAccent="the next meeting."
          subtitle="A senior outbound team that calls your lists, qualifies every lead and books only sales-ready meetings into your CRM."
        />

        <Chapter
          id="what-we-do"
          n="01"
          label="What we do"
          title={["Dial. Qualify.", { text: "Book. Hand off.", className: "opacity-60" }]}
          intro="A complete outbound function, without hiring one in-house."
          surface="paper"
        >
          <DeepDive
            items={services.map((s) => ({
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
          intro="Written, owned documentation, so the process survives any team change."
        >
          <SampleDeliverables items={lcDeliverables} />
        </Chapter>

        <Chapter
          id="timeline"
          n="03"
          label="What you get, by when"
          title={["The first", { text: "90 days.", className: "opacity-60" }]}
          surface="paper"
        >
          <DeliverableTimeline phases={lcTimeline} />
        </Chapter>

        <Chapter id="promises" n="04" label="Risk removed" title={["Our promises,", "in writing."]} surface="accent">
          <GuaranteeStrip items={lcGuarantees} />
        </Chapter>

        <Chapter
          id="faq"
          n="05"
          label="Frequently asked"
          title={["Common", { text: "questions.", className: "text-foreground/60" }]}
          layout="sticky"
        >
          <FAQAccordion items={lcFaqs} />
        </Chapter>

        <section className="surface-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <RelatedLinks
              eyebrow="Continue exploring"
              heading="Related services."
              items={[
                { label: "Customer Support", href: "/customer-support", desc: "Voice, email, SMS and AI-agent support, with 24/7 cover available." },
                { label: "Digital & Social Marketing", href: "/digital-marketing", desc: "B2B and B2C lead generation and SEO to fill the top of the funnel." },
                { label: "HubSpot / Salesforce / Marketo", href: "/hubspot-crm", desc: "The CRM your meetings are booked into, set up properly." },
                { label: "AI Integration", href: "/ai-integration", desc: "AI agents that triage and qualify alongside the human team." },
                { label: "Tech Stack", href: "/tech-stack", desc: "The diallers, CRM, transcription and analytics we work with." },
                { label: "Blog", href: "/blog", desc: "Monthly practice notes from the team." },
              ]}
            />
          </div>
        </section>

        <PageContact n="06" title="Let your reps focus on closing." subtitle="Tell us your ideal customer and pipeline goals. We'll reply with an outbound plan and an honest forecast." />
      </main>
      <Footer />
    </div>
  );
}
