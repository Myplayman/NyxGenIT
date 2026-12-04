export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  bullets: string[];
  icon: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "digital-marketing",
    title: "Digital & Social Marketing",
    tagline:
      "Paid, organic and creative working as one revenue engine — not three siloed channels.",
    bullets: [
      "Performance media on Google, Meta, LinkedIn",
      "Brand-led organic social and content",
      "Creative production tuned to channel",
    ],
    icon: "trending-up",
  },
  {
    slug: "lead-generation",
    title: "B2B / B2C Lead Generation",
    tagline:
      "Pipeline you can forecast — qualified leads handed to sales with full context.",
    bullets: [
      "Outbound playbooks, intent data, ABM",
      "Landing pages and lead-magnets that convert",
      "CRM-first attribution end-to-end",
    ],
    icon: "target",
  },
  {
    slug: "ai-seo",
    title: "AI SEO / AEO / GEO",
    tagline:
      "Win the new search surfaces — Google, ChatGPT, Perplexity and AI Overviews.",
    bullets: [
      "Topical authority and entity SEO",
      "Answer-engine and generative optimisation",
      "Programmatic, durable content systems",
    ],
    icon: "search",
  },
  {
    slug: "web-software",
    title: "Web & Software Development",
    tagline:
      "Marketing-grade websites and product-grade software, shipped by the same team.",
    bullets: [
      "High-converting marketing sites",
      "Internal tools, dashboards and portals",
      "Mobile and full-stack product builds",
    ],
    icon: "code",
  },
  {
    slug: "ai-automation",
    title: "AI Integration & Automation",
    tagline:
      "Pragmatic AI inside your real workflows — not demos and slideware.",
    bullets: [
      "Workflow agents and copilots",
      "Document and inbox automations",
      "RAG, vector and evaluation stacks",
    ],
    icon: "cpu",
  },
  {
    slug: "crm",
    title: "HubSpot / Salesforce / Marketo",
    tagline:
      "CRMs that sales and marketing actually use — clean data, sane processes.",
    bullets: [
      "Implementations and migrations",
      "Lifecycle, scoring and revenue ops",
      "Reporting that survives a board meeting",
    ],
    icon: "layers",
  },
  {
    slug: "lead-closing",
    title: "Lead Closing",
    tagline:
      "Trained closers working your pipeline — paid per outcome, not per hour.",
    bullets: [
      "Inbound and outbound call teams",
      "Discovery, demo and follow-up cadence",
      "Pay-per-closed-deal models available",
    ],
    icon: "phone-call",
  },
  {
    slug: "customer-support",
    title: "Customer Support",
    tagline:
      "24/7 multilingual support staffed by people, supercharged by AI.",
    bullets: [
      "Email, chat and voice support",
      "AI-assisted first-response",
      "Tiered escalation and reporting",
    ],
    icon: "headphones",
  },
];

export interface ContactInfoItem {
  kind: "email" | "phone" | "location";
  title: string;
  value: string;
  href: string | null;
  detail: string;
}

/** The studio inbox: contact info, the contact form's email fallback and the email button all use it. */
export const STUDIO_EMAIL = "info@nyxgenit.com";

export const CONTACT_INFO: ContactInfoItem[] = [
  {
    kind: "email",
    title: "General enquiries",
    value: STUDIO_EMAIL,
    href: `mailto:${STUDIO_EMAIL}`,
    detail: "We reply within one business day.",
  },
  {
    kind: "email",
    title: "Sales",
    value: STUDIO_EMAIL,
    href: `mailto:${STUDIO_EMAIL}`,
    detail: "New projects, scoping and proposals.",
  },
  {
    kind: "phone",
    title: "India",
    value: "+91 7009956389",
    href: "tel:+917009956389",
    detail: "WhatsApp & call — IST business hours.",
  },
  {
    kind: "phone",
    title: "United States",
    value: "+1 7073546709",
    href: "tel:+17073546709",
    detail: "Call & SMS — US business hours.",
  },
  {
    kind: "location",
    title: "HQ — Punjab, India",
    value: "SAS Nagar, Punjab 140307",
    href: null,
    detail: "Phase 8B, Sector 62/74. Remote worldwide.",
  },
];

export const SLA_PROMISES = [
  {
    icon: "clock",
    title: "Reply within 1 business day",
    desc: "Every enquiry is read by a senior strategist — never a bot.",
  },
  {
    icon: "calendar",
    title: "Call slot held within 48 hours",
    desc: "If we're a fit, we hold a free 30-minute strategy slot for you.",
  },
  {
    icon: "shield",
    title: "NDA signed before details shared",
    desc: "We'll counter-sign your NDA before going deeper.",
  },
  {
    icon: "lock",
    title: "No spammy follow-up",
    desc: "If we're not the right fit, we say so once and stop.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "You send us a note",
    desc: "Use the form or drop us an email. A few sentences about your goals is plenty to start.",
  },
  {
    step: "02",
    title: "We reply with real thinking",
    desc: "Inside one business day, you get a thoughtful reply from a senior strategist — not a templated 'thanks for your interest'.",
  },
  {
    step: "03",
    title: "Free call, then a written plan",
    desc: "On the 30-minute call we listen, ask sharp questions, and follow up with a scoped proposal within five working days.",
  },
];
