import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SectionHead } from "./SectionHead";

/** Questions and answers from the nyxgenit.com home page (em dashes replaced). */
const FAQS: FAQItem[] = [
  {
    q: "What actually makes Nyxgen IT different from a typical agency?",
    a: "Most agencies do one thing: paid ads, or websites, or CRM. We do all of them, under one strategy, with one accountable team. That means your marketing, your tech, your CRM and your AI all pull in the same direction instead of fighting each other through three separate Slack channels.",
  },
  {
    q: "What size businesses do you work with?",
    a: "We're a strong fit for ambitious businesses spending meaningfully on growth, typically $2M–$100M in revenue. Smaller, and you may be better served by a freelancer. Much larger, and you'll have an in-house team we can support but won't replace.",
  },
  {
    q: "How do you usually engage with new clients?",
    a: "Three shapes: a fixed-scope sprint to ship one outcome, a monthly retainer to grow an existing channel, or an embedded partnership where we act as your full digital team. We recommend the shape that fits the problem on our first call, never a one-size-fits-all package.",
  },
  {
    q: "How quickly can we get started?",
    a: "Kick-off usually lands within 1–2 weeks of contract signature, sometimes faster for urgent work. Tell us your deadline up front and we'll be honest about whether we can hit it, and what the trade-offs would be if we tried.",
  },
  {
    q: "Will I be locked in?",
    a: "Project work has no ongoing commitment. Retainers run for a 6-month minimum (so we can actually deliver compounding results), then go month-to-month with a calendar month's notice. You own all code, accounts, content and data from day one, no exceptions.",
  },
  {
    q: "Do you guarantee specific results, like leads, rankings or revenue?",
    a: "We commit to a process, an honest forecast based on your category, and full transparency on every dollar spent. Anyone promising guaranteed leads or rankings in marketing is either lying or about to disappear. We won't insult you with that, and you should be sceptical of anyone who does.",
  },
];

/** 10, FAQ: one answer open at a time. */
export function Faq() {
  return (
    <section id="faq" className="nyx-section relative bg-[#0b0b0f] text-[#faf7f2]" aria-labelledby="faq-title">
      <div className="nyx-wrap grid grid-cols-12 gap-x-6 gap-y-10 md:gap-y-14">
        {/* Full width: the display heading is far wider than a side column and would run over the questions. */}
        <div className="col-span-12">
          <SectionHead n="10" label="FAQ" id="faq-title" lines={["The questions", { text: "everyone asks first.", className: "text-white/60" }]} />
        </div>
        <FAQAccordion items={FAQS} className="col-span-12 lg:col-span-8 lg:col-start-5" />
      </div>
    </section>
  );
}
