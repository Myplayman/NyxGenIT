import { Chapter, Prose, KeyList, IndexList, StatBand, DeepDive, Steps, Comparison, PageContact } from "@/components/nyx/Sections";
import { SeoHead } from "@/components/shared/SeoHead";
import { serviceJsonLd } from "@/lib/seo";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { RelatedLinks } from "@/components/shared/RelatedLinks";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Brain, Bot, Zap, BarChart3, Settings, GraduationCap,
  CheckCircle2, ArrowRight, Users, ShieldCheck, Lightbulb, Eye,
  Lock
} from "lucide-react";
import { DeliverableTimeline, type TimelinePhase } from "@/components/shared/DeliverableTimeline";
import { InvestmentTiers, type TierItem } from "@/components/shared/InvestmentTiers";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SampleDeliverables, type Deliverable } from "@/components/shared/SampleDeliverables";

const aiDeliverables: Deliverable[] = [
  { icon: <Lightbulb className="h-5 w-5" />, name: "AI Readiness Assessment", format: "PDF · ~25 pages", desc: "An audit of your data, tools, processes and team capability against an AI maturity model, with gaps ranked by urgency." },
  { icon: <Brain className="h-5 w-5" />, name: "Use-Case Opportunity Map", format: "Workshop output + scorecard", desc: "8–12 candidate use cases scored on value, feasibility, data readiness and risk, with the top 1–3 fully scoped." },
  { icon: <ShieldCheck className="h-5 w-5" />, name: "Responsible-AI Policy Pack", format: "DOCX policy + decision matrix", desc: "A starter policy for data handling, model choice, human checkpoints, escalation, retention and approvals." },
  { icon: <Bot className="h-5 w-5" />, name: "Production AI Workflow", format: "Code in your repo + runbook", desc: "The deployed capability, code, prompts, evaluation suite and a runbook for monitoring, shutdown, retraining and incidents." },
  { icon: <BarChart3 className="h-5 w-5" />, name: "Cost & Quality Dashboard", format: "Dashboard URL + alerts", desc: "Live tracking of token usage, latency, accuracy, refusals and cost per task, with alerts you control." },
  { icon: <GraduationCap className="h-5 w-5" />, name: "Team Enablement Pack", format: "Recorded sessions + playbook", desc: "Role-based training plus a supervision playbook so your team can run the AI without us." },
];

const positioningPoints = [
  {
    icon: <Users className="h-7 w-7" />,
    title: "Human Strategy. AI Power.",
    desc: "Every AI system is designed, directed and refined by experienced people who understand your business and customers.",
  },
  {
    icon: <ShieldCheck className="h-7 w-7" />,
    title: "Accountable Outcomes",
    desc: "A dedicated team is accountable for the results, not just the outputs.",
  },
  {
    icon: <Lightbulb className="h-7 w-7" />,
    title: "AI Where It Helps. Human Where It Matters.",
    desc: "We use AI where it improves speed, accuracy or scale. Strategy, creativity and judgment stay human.",
  },
  {
    icon: <Eye className="h-7 w-7" />,
    title: "Full Transparency",
    desc: "We tell you where and how AI is used in your work. Nothing is automated without your knowledge.",
  },
];

const services = [
  {
    icon: <Bot className="h-8 w-8" />,
    title: "AI Chatbot & Virtual Assistant Development",
    whatIsIt: "Chatbots trained on your own knowledge base that answer questions, qualify leads, book meetings and handle support around the clock, in any language.",
    howWeDoIt: "We train the bot on your products, FAQs and brand voice using models such as GPT and Claude, connect it to your website, CRM and helpdesk, then monitor and retrain it as your business changes.",
    features: [
      "Custom LLM training on your business knowledge base",
      "Lead qualification & meeting booking automation",
      "Multi-channel deployment (website, WhatsApp, Messenger)",
      "CRM & helpdesk integration (HubSpot, Salesforce, Zendesk)",
      "Conversation analytics & continuous improvement",
      "Human escalation workflows for complex queries",
    ],
    outcome: "Routine questions answered instantly; your team handles the conversations that need a person.",
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "AI-Powered Marketing & Personalisation",
    whatIsIt: "AI that uses your customer data to predict behaviour, personalise content and adjust ad targeting in real time.",
    howWeDoIt: "We build predictive segments from your CRM, personalise email content and subject lines, and use machine-learning bidding on Google and Meta. Our marketers set strategy and review every AI output.",
    features: [
      "Predictive lead scoring & customer segmentation",
      "AI-personalised email content & subject lines",
      "Machine-learning ad bid optimisation (Google, Meta)",
      "Dynamic website personalisation by visitor segment",
      "AI-assisted content generation with human editorial review",
      "Predictive customer lifetime value & churn modelling",
    ],
    outcome: "More relevant campaigns, with people reviewing every AI-generated asset.",
  },
  {
    icon: <Settings className="h-8 w-8" />,
    title: "AI Workflow Automation",
    whatIsIt: "Automation that reads unstructured information, documents, emails, images, speech, and handles tasks that used to need a person's judgment.",
    howWeDoIt: "We find your high-volume, repetitive workflows, invoice extraction, email triage, intent classification, and build pipelines across your tools, with human review wherever accountability matters.",
    features: [
      "Intelligent document processing (contracts, invoices, forms)",
      "Email triage & auto-routing by intent and priority",
      "AI-powered data extraction & database enrichment",
      "Image & content moderation automation",
      "Approval workflow automation with AI pre-screening",
      "Integration with existing systems (CRM, ERP, HRIS)",
    ],
    outcome: "Less manual admin in the workflows we automate, with human checkpoints kept.",
  },
  {
    icon: <Brain className="h-8 w-8" />,
    title: "Custom AI API Integration",
    whatIsIt: "Adding AI capabilities, language understanding, speech-to-text, image generation, sentiment analysis, to the software you already use, via API.",
    howWeDoIt: "We assess your stack, then integrate the right APIs, OpenAI, Anthropic, Google Gemini, Stability AI, AWS Bedrock, with error handling, cost controls, rate limiting and security.",
    features: [
      "OpenAI GPT-4 / Anthropic Claude integration",
      "Google Gemini & Vertex AI integration",
      "AWS Bedrock & Azure OpenAI deployment",
      "Stability AI / DALL-E image generation integration",
      "Speech-to-text & text-to-speech (Whisper, ElevenLabs)",
      "AI model cost management & usage monitoring",
    ],
    outcome: "Smarter tools without changing how your team works.",
  },
  {
    icon: <BarChart3 className="h-8 w-8" />,
    title: "AI Analytics & Business Intelligence",
    whatIsIt: "Machine learning on your business data to spot anomalies, forecast outcomes and recommend actions, not just report the past.",
    howWeDoIt: "We connect your CRM, marketing, finance and analytics data and deploy models that forecast sales, flag at-risk customers and catch underperforming campaigns early.",
    features: [
      "Sales & revenue forecasting models",
      "Customer churn prediction & retention scoring",
      "Marketing attribution across all channels",
      "Anomaly detection & early-warning alerts",
      "Natural language querying of your business data",
      "Executive dashboard design & delivery",
    ],
    outcome: "Earlier warning on churn, forecasts and wasted spend.",
  },
  {
    icon: <GraduationCap className="h-8 w-8" />,
    title: "AI Strategy, Readiness & Team Training",
    whatIsIt: "Working out where AI will genuinely help your business and where it won't: data readiness, high-value use cases, tool selection and a roadmap your team can follow.",
    howWeDoIt: "A structured readiness assessment, prioritisation workshops and a practical roadmap, plus training so your team works well alongside the tools.",
    features: [
      "AI readiness assessment across all business functions",
      "Use case identification & ROI prioritisation workshop",
      "AI vendor & tool selection guidance",
      "12-month AI adoption roadmap",
      "Role-specific AI tool training for your team",
      "Ongoing AI governance & ethics framework",
    ],
    outcome: "A prioritised roadmap and a team ready to use it.",
  },
];

const aiTimeline: TimelinePhase[] = [
  { label: "Day 1", title: "Readiness, opportunities, guardrails", items: [
    "AI readiness audit across data, tools and processes",
    "High-ROI use-case shortlist with effort vs. impact",
    "Responsible-AI guardrails and approval policy drafted",
    "Stakeholder interviews and change-management plan",
    "First proof-of-concept selected and scoped",
  ]},
  { label: "Day 30", title: "First proof-of-concept in your hands", items: [
    "Live proof-of-concept inside your environment",
    "Human-in-the-loop review checkpoints in place",
    "Cost monitoring and rate-limits configured",
    "Quality, accuracy and safety baselines measured",
    "Go / no-go decision framework agreed",
  ]},
  { label: "Day 90", title: "Production, measured, governed", items: [
    "Production deployment with monitoring and alerting",
    "Team trained on supervising the AI in their daily work",
    "Adoption and ROI tracked against the business case",
    "12-month AI roadmap delivered to leadership",
    "Quarterly responsible-AI review scheduled",
  ]},
];

const aiTiers: TierItem[] = [
  { name: "AI Readiness Sprint", range: "Fixed 4-week sprint", cadence: "fixed 4-week engagement", tagline: "Readiness assessment, opportunity map and a 12-month roadmap.", includes: [
    "Data and tooling audit",
    "Use-case shortlist with ROI estimates",
    "Responsible-AI policy starter pack",
    "Executive readout and roadmap deck",
  ]},
  { name: "Build a Use-Case", range: "Fixed-scope project", cadence: "fixed-scope project", tagline: "One production AI capability, chatbot, automation, integration or analytics.", includes: [
    "Discovery plus responsible-AI design",
    "Build, test and integrate with your stack",
    "Human-in-the-loop review workflows",
    "30-day post-launch tuning included",
  ], featured: true },
  { name: "Embedded AI Pod", range: "Monthly retainer", cadence: "monthly · 6-month minimum", tagline: "Ongoing AI engineering and operations, supervised by senior practitioners.", includes: [
    "Solutions architect + AI engineer + reviewer",
    "Two-week delivery sprints with live demos",
    "Cost and quality monitoring dashboards",
    "Quarterly responsible-AI audit",
  ]},
];

const aiGuarantees: Guarantee[] = [
  { icon: <Eye className="h-5 w-5" />, title: "Human-in-the-loop by default", desc: "Every workflow has a defined human checkpoint. You decide where automation stops." },
  { icon: <ShieldCheck className="h-5 w-5" />, title: "Responsible-AI baseline", desc: "Bias, privacy, security and accuracy are reviewed and documented before anything reaches a customer." },
  { icon: <Lock className="h-5 w-5" />, title: "Your data stays yours", desc: "We never train shared models on your data. Retention and PII handling follow your policy." },
  { icon: <BarChart3 className="h-5 w-5" />, title: "Cost & quality monitoring", desc: "Token usage, accuracy, latency and refusals are tracked from launch, with real cost per task." },
];

const aiFaqs: FAQItem[] = [
  { q: "Will an AI replace my team?", a: "No. AI works best removing repetitive, low-judgment work so people can focus on what needs a person. Headcount usually stays the same; output goes up." },
  { q: "Whose AI models do you use, and can we choose?", a: "OpenAI, Anthropic, Google Gemini, AWS Bedrock, Azure OpenAI and open-source models, depending on the use case. The choice is yours, including vendors you rule out." },
  { q: "How do you handle data privacy and security?", a: "Vendor settings follow your policy: training opt-out, regional data residency, retention controls and PII redaction. Sensitive workloads run in your own cloud." },
  { q: "What happens when the AI gets it wrong?", a: "Every workflow has a human checkpoint, escalation paths, quality monitoring and a kill switch. Errors are logged and used to improve the system." },
  { q: "How quickly can we have a working proof-of-concept?", a: "Usually 3–6 weeks. We keep the first one small so you can test real output before committing to a full build." },
  { q: "What does AI cost to run, beyond your fees?", a: "Token and inference costs go directly to the model vendor on your account and depend on volume. We monitor and alert on overruns and never mark up usage." },
  { q: "Can you train our team to do this themselves?", a: "Yes, and we prefer it. We train by role, document every system and hand over to internal owners as confidence grows." },
];

const aiStats = [
  { value: "3–6 wks", label: "to a working proof of concept for most use cases" },
  { value: "4 wks", label: "for a full AI readiness assessment and roadmap" },
  { value: "Every", label: "workflow ships with a defined human checkpoint" },
  { value: "0%", label: "markup on model and infrastructure costs" },
];

const humanVsAiOnly = [
  { aspect: "Strategy & Direction", nyxgen: "People design every programme", aiOnly: "Automated, often missing business context" },
  { aspect: "Creative Quality", nyxgen: "People create; AI assists", aiOnly: "Generic output without brand nuance" },
  { aspect: "Accountability", nyxgen: "A named team owns results", aiOnly: "Outputs, but no accountability" },
  { aspect: "Customisation", nyxgen: "Tailored to your business and audience", aiOnly: "Same template for every customer" },
  { aspect: "Error Checking", nyxgen: "People review all AI output", aiOnly: "Errors can go live unreviewed" },
  { aspect: "Long-term Value", nyxgen: "Improves as strategy and AI work together", aiOnly: "Plateaus without strategy" },
];

export default function AiIntegrationPage() {
  return (
    <div className="min-h-screen bg-black">
      <SeoHead
        title="AI Integration & Automation Services"
        description="AI chatbots, workflow automation, marketing personalisation, OpenAI/Anthropic/Gemini integration and AI strategy, with people overseeing every system."
        path="/ai-integration"
        jsonLd={serviceJsonLd({
          name: "AI Integration Services",
          description:
            "AI chatbots, workflow automation, marketing personalisation, OpenAI/Anthropic/Gemini integration and AI strategy, with people overseeing every system.",
          path: "/ai-integration",
          serviceType: "AI Consulting",
        })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="AI Integration & Automation"
          title="AI integration,"
          titleAccent="led by people."
          subtitle="Chatbots, automation, API integrations and AI strategy across your marketing, software, CRM and operations, with experienced people overseeing every system."
        />

        <section className="surface-accent py-16 md:py-24" style={{ ["--mark" as string]: "#000", ["--mark-text" as string]: "#000" }}>
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <StatBand items={aiStats} />
          </div>
        </section>

        <Chapter
          id="approach"
          n="01"
          label="Our approach to AI"
          title={["AI where it helps.", { text: "People where it matters.", className: "opacity-60" }]}
          surface="paper"
          layout="sticky"
        >
          <Prose
            lede={
              <>
                AI is a powerful tool, not a replacement for expertise.
              </>
            }
          >
            <p>
              Every system we build is designed by strategists, supervised by practitioners and measured against your
              business results. People stay in charge of strategy, creativity and accountability.
            </p>
          </Prose>
          <div className="mt-16">
            <IndexList items={positioningPoints} />
          </div>
        </Chapter>

        <Chapter
          id="compare"
          n="02"
          label="The critical difference"
          title={["Human-led AI vs.", { text: "AI-only platforms.", className: "text-foreground/60" }]}
          intro="Where fully automated tools fall short."
        >
          <Comparison
            headers={["Aspect", "Nyxgen IT (AI + Human)", "AI-Only Platforms"]}
            rows={humanVsAiOnly.map((r) => [r.aspect, r.nyxgen, r.aiOnly] as [string, string, string])}
            oursColumn={1}
          />
        </Chapter>

        <Chapter
          id="services"
          n="03"
          label="Our AI services, in depth"
          title={["What we build", { text: "& how we deploy it.", className: "opacity-60" }]}
          intro="Six service areas: what each is and how we deliver it."
          surface="paper"
        >
          <DeepDive
            items={services.map((s) => ({
              title: s.title,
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
          id="deliverables"
          n="04"
          label="Sample deliverables"
          title={["What you", { text: "receive.", className: "text-foreground/60" }]}
          intro="Documents and code that show your leadership, auditors and team exactly what's running and why."
        >
          <SampleDeliverables items={aiDeliverables} />
        </Chapter>

        <Chapter
          id="timeline"
          n="05"
          label="What you get, by when"
          title={["The first", { text: "90 days.", className: "opacity-60" }]}
          intro="Real output within the first month, with human checks at every stage."
          surface="paper"
        >
          <DeliverableTimeline phases={aiTimeline} />
        </Chapter>

        <Chapter
          id="engage"
          n="06"
          label="How we engage, what's included"
          title={["Three ways to start", { text: "with AI, responsibly.", className: "text-foreground/60" }]}
          intro="Final scope is confirmed after a free discovery session."
        >
          <InvestmentTiers
            tiers={aiTiers}
            note="Model and infrastructure costs are paid directly to the vendor from your account, never marked up."
          />
        </Chapter>

        <Chapter
          id="promises"
          n="07"
          label="Responsible-AI promises"
          title={["Our AI promises,", "in writing."]}
          intro="Someone is always accountable for safety, quality and cost."
          surface="accent"
        >
          <GuaranteeStrip items={aiGuarantees} />
        </Chapter>

        <Chapter
          id="faq"
          n="08"
          label="Frequently asked"
          title={["Common", { text: "questions.", className: "text-foreground/60" }]}
          layout="sticky"
        >
          <FAQAccordion items={aiFaqs} />
        </Chapter>

        <section className="surface-paper py-24 md:py-32">
          <div className="mx-auto max-w-[1440px] px-5 md:px-10">
            <RelatedLinks
              eyebrow="Continue exploring"
              heading="Related services & resources."
              items={[
                { label: "Web & Software Development", href: "/web-software", desc: "AI-led web app and software development." },
                { label: "Customer Support", href: "/customer-support", desc: "AI agents that answer from your knowledge base and hand off to people." },
                { label: "Digital & Social Marketing", href: "/digital-marketing", desc: "SEO and AI-search visibility in Google, ChatGPT and other answer engines." },
                { label: "HubSpot / Salesforce / Marketo", href: "/hubspot-crm", desc: "AI lead scoring, enrichment and automation on your CRM." },
                { label: "AI tech stack", href: "/tech-stack", desc: "OpenAI, Claude, Gemini, open-source models, vector stores and evals." },
                { label: "Blog, Responsible AI", href: "/blog", desc: "Our approach to responsible AI." },
                { label: "Contact us", href: "/contact", desc: "Send us the brief, we reply within one business day." },
              ]}
            />
          </div>
        </section>

        <PageContact
          n="09"
          title="Where could AI help you?"
          subtitle="A free AI readiness call to find the most useful opportunities in your business."
        />
      </main>
      <Footer />
    </div>
  );
}
