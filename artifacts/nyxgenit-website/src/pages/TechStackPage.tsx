import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, KeyList, IndexList, PageContact } from "@/components/nyx/Sections";

type Tool = { name: string; note: string };
type Capability = {
  name: string;
  desc: string;
  serviceHref?: string;
  tools: Tool[];
};

const capabilities: Capability[] = [
  {
    name: "Web & Software",
    desc: "Typed, monitored production software, handed over with documentation the next engineer can use.",
    serviceHref: "/web-software",
    tools: [
      { name: "TypeScript", note: "Default for every front- and back-end project." },
      { name: "React + Next.js", note: "App Router, RSC where it earns its keep." },
      { name: "Remix / Hydrogen", note: "Commerce and content-heavy storefronts." },
      { name: "Node.js", note: "API services, edge handlers, background jobs." },
      { name: "Python", note: "Data, scripting, and AI-adjacent service code." },
      { name: "PostgreSQL", note: "Default relational store. Prisma or Drizzle ORM." },
      { name: "Redis", note: "Caching, queues, rate-limiting, session." },
      { name: "Vite", note: "Modern bundling for SPAs and dashboards." },
      { name: "Tailwind CSS", note: "Design-system-first styling at scale." },
      { name: "Storybook", note: "Component documentation as a testing surface." },
    ],
  },
  {
    name: "CRM & Revenue Ops",
    desc: "Implementations, migrations and administration on the major CRM platforms, with documented data models and training.",
    serviceHref: "/hubspot-crm",
    tools: [
      { name: "HubSpot", note: "Marketing, Sales, Service, Operations Hubs." },
      { name: "Salesforce", note: "Sales Cloud, Service Cloud, Flow, Apex when needed." },
      { name: "Marketo", note: "Engagement programmes and lead lifecycle." },
      { name: "Pardot / Account Engagement", note: "B2B nurture and ABM workflows." },
      { name: "Zapier", note: "Lightweight inter-system orchestration." },
      { name: "n8n", note: "Self-hosted workflow automation for sensitive data." },
      { name: "Make.com", note: "Visual integration for non-engineering ops." },
      { name: "Twilio Segment", note: "Customer data unification across the stack." },
    ],
  },
  {
    name: "Marketing, Analytics & Lifecycle",
    desc: "Measurement, paid media, lifecycle and content tools, connected to dashboards leadership actually reads.",
    serviceHref: "/digital-marketing",
    tools: [
      { name: "GA4 + Server-side GTM", note: "Trustworthy measurement in a post-cookie world." },
      { name: "Google Ads", note: "Search, Demand Gen, P-Max with proper budget guardrails." },
      { name: "Meta Ads", note: "Facebook + Instagram with creative testing cadence." },
      { name: "TikTok Ads", note: "Where the ICP genuinely lives there." },
      { name: "LinkedIn Ads", note: "B2B ABM and conversation ads." },
      { name: "Klaviyo", note: "DTC lifecycle, flows, and SMS." },
      { name: "Customer.io", note: "Behavioural lifecycle for SaaS." },
      { name: "Looker Studio + Looker", note: "Executive dashboards and modelled metrics." },
      { name: "Hotjar / Microsoft Clarity", note: "Behavioural insight without ad-tech baggage." },
      { name: "Ahrefs / Semrush", note: "SEO research and rank tracking." },
    ],
  },
  {
    name: "AI & Data",
    desc: "Applied AI under a published responsible-AI policy, with monitoring, evaluation and an off switch you control.",
    serviceHref: "/ai-integration",
    tools: [
      { name: "OpenAI", note: "GPT-4o-class general capability behind our own evals." },
      { name: "Anthropic Claude", note: "Long-context reasoning and policy-respecting use." },
      { name: "Google Gemini", note: "Multimodal and Google-Workspace-resident workloads." },
      { name: "Open-source LLMs", note: "Llama and Mistral when residency or cost demands it." },
      { name: "LangChain / LlamaIndex", note: "Retrieval and agent orchestration." },
      { name: "Pinecone / pgvector", note: "Vector storage matched to client data residency." },
      { name: "Weights & Biases", note: "Experiment tracking and evaluation runs." },
      { name: "dbt + Snowflake / BigQuery", note: "Modelled data foundations under analytics and AI." },
    ],
  },
  {
    name: "Cloud, DevOps & Platform",
    desc: "Deployed on the cloud you already use, with infrastructure as code and monitoring from day one.",
    tools: [
      { name: "AWS", note: "Default for production workloads with compliance needs." },
      { name: "Google Cloud", note: "When BigQuery, Vertex AI, or Workspace integration leads." },
      { name: "Cloudflare", note: "Edge, Workers, R2, Zero Trust." },
      { name: "Vercel", note: "Front-of-stack deployment for Next.js and Hydrogen." },
      { name: "GitHub Actions", note: "CI / CD with required-checks and environment gates." },
      { name: "Terraform", note: "Infrastructure as code, reviewed in PRs." },
      { name: "Docker", note: "Reproducible local and production environments." },
      { name: "Datadog / Sentry", note: "Logs, traces, errors, and synthetics." },
    ],
  },
  {
    name: "Security, Privacy & Governance",
    desc: "A security and privacy baseline on every engagement. We don't ship without it.",
    tools: [
      { name: "Snyk / Dependabot", note: "Dependency CVE monitoring and auto-remediation." },
      { name: "1Password Business", note: "Secret management and shared credentials." },
      { name: "Vanta / Drata", note: "SOC 2 / ISO evidence collection where relevant." },
      { name: "OneTrust", note: "Cookie banners and DPA workflows for regulated clients." },
      { name: "OWASP ZAP / Burp", note: "Pre-launch security baselines." },
      { name: "Cloudflare WAF", note: "Edge-level protection for public surfaces." },
    ],
  },
];

const principles = [
  "We pick boring, supported defaults, and reach for novelty only when it earns its keep.",
  "Every production system has at least two of our engineers who could deploy it cold tomorrow.",
  "Infrastructure is reviewed in PRs. Nothing important lives only in someone's terminal history.",
  "We deploy into your cloud account, not ours, on every long-running engagement.",
  "Documentation, runbooks, and architecture diagrams are deliverables, not afterthoughts.",
];

export default function TechStackPage() {
  return (
    <div className="min-h-screen w-full bg-black font-sans text-foreground">
      <SeoHead
        title="Our Tech Stack, Web, CRM, Marketing & AI Tools"
        description="The languages, frameworks, CRM platforms, marketing tools, AI models and cloud services Nyxgen IT uses, and why we choose each one."
        path="/tech-stack"
      jsonLd={webPageJsonLd({ path: "/tech-stack", name: "Our Tech Stack, Web, CRM, Marketing & AI Tools", description: "The languages, frameworks, CRM platforms, marketing tools, AI models and cloud services Nyxgen IT uses, and why we choose each one.", type: "WebPage" })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Tech Stack"
          title="The tools we trust."
          titleAccent="And how we use them."
          subtitle="The platforms, languages and frameworks we use, and why we choose each one."
          ctaLabel="Bring us a stack question"
          scrollLabel="See the stack"
        />

        {capabilities.map((cap, i) => (
          <Chapter
            key={cap.name}
            id={`cap-${i + 1}`}
            n={String(i + 1).padStart(2, "0")}
            label="Capability"
            title={[cap.name]}
            intro={cap.desc}
            surface={i % 2 === 0 ? "paper" : "black"}
            layout="sticky"
          >
            <KeyList items={cap.tools.map((t) => ({ k: t.name, v: t.note }))} />
            {cap.serviceHref && (
              <Link href={cap.serviceHref} className="mt-10 inline-flex min-h-11 items-center gap-2 font-bold text-[17px]" data-cursor="link">
                <span className="nyx-link">See the service</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </Chapter>
        ))}

        <Chapter
          id="principles"
          n="07"
          label="Engineering principles"
          title={["How we", { text: "hold the bar.", className: "opacity-60" }]}
          surface="accent"
        >
          <IndexList items={principles.map((p, i) => ({ title: `Principle 0${i + 1}`, desc: p }))} />
        </Chapter>

        <PageContact n="08" title="Have a stack question?" subtitle="Bring us the constraint, the legacy system or the half-made decision. We'll tell you what we'd do and why." word="Stack" />
      </main>
      <Footer />
    </div>
  );
}
