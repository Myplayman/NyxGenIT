import { CONTACT } from "@/lib/brand";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { openBooking } from "@/lib/popups";
import { CalendlyEmbed } from "@/components/shared/CalendlyEmbed";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, KeyList, Steps, PageContact } from "@/components/nyx/Sections";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { GuaranteeStrip, type Guarantee } from "@/components/shared/GuaranteeStrip";
import { Clock, Calendar, ShieldCheck, Lock, MapPin } from "lucide-react";

const contactInfo = [
  {
    title: "General enquiries",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    desc: "We reply within one business day.",
  },
  {
    title: "Sales",
    value: CONTACT.salesEmail,
    href: `mailto:${CONTACT.salesEmail}`,
    desc: "New projects, scoping, proposals.",
  },
  {
    title: "Technical assistance",
    value: "shubham@nyxgenit.com",
    href: "mailto:shubham@nyxgenit.com",
    desc: "Direct line to the founder for technical questions.",
  },
  {
    title: "India",
    value: "+91 7009956389",
    href: "tel:+917009956389",
    desc: "WhatsApp & call, IST business hours.",
  },
  {
    title: "United States",
    value: "+1 7073546709",
    href: "tel:+17073546709",
    desc: "Call & SMS, US business hours.",
  },
  {
    title: "HQ, Punjab, India",
    value: "E-259, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 140307",
    href: null,
    desc: "Remote worldwide.",
  },
];

const faqs: FAQItem[] = [
  { q: "How quickly can you get started?", a: "Usually within 1–2 weeks of signing, sooner for urgent work. Tell us your deadline and we'll say honestly whether it's realistic." },
  { q: "Do you work with small businesses or only enterprises?", a: "Mostly growing businesses with $2M–$100M in revenue, plus fast-growing startups with a clear budget. Fit depends on goals and budget more than headcount." },
  { q: "What does a typical engagement look like?", a: "A free 30-minute call, then a fixed-price proposal. Marketing usually runs as a month-to-month retainer with no long-term contract; technology and CRM work is scoped per deliverable." },
  { q: "Do you offer ongoing support after launch?", a: "Yes. Most move to a small retainer for maintenance, optimisation and advice. It's optional." },
  { q: "Where are you based, and what time zones do you cover?", a: "Our HQ is in SAS Nagar (Mohali), Punjab, India, and the team is remote-first. Between our India and US lines we cover business hours from Asia-Pacific to North America, and your account lead works in your time zone." },
  { q: "Will I sign an NDA and a clear contract?", a: "Yes. We sign your NDA before you share anything sensitive, and every engagement runs under a written agreement covering IP, confidentiality and termination." },
  { q: "How do you bill?", a: "Projects: 40% at kick-off, 60% on completion. Retainers: monthly in advance, in USD by bank transfer or card. Local-currency invoices on request." },
  { q: "What if we just want a second opinion, not a full project?", a: "That's fine. Many long-term clients started with a paid two-hour audit or strategy session, with no obligation to continue." },
];

const slaPromises: Guarantee[] = [
  { icon: <Clock className="h-5 w-5" />, title: "Reply within 1 business day", desc: "A senior strategist reads and answers every enquiry within one working day, often the same day." },
  { icon: <Calendar className="h-5 w-5" />, title: "Call slot held within 48 hours", desc: "If we're a fit, we offer a free 30-minute call within 48 hours, at a time that suits you." },
  { icon: <ShieldCheck className="h-5 w-5" />, title: "NDA signed before details shared", desc: "We'll sign your NDA before you share sensitive plans, code or data." },
  { icon: <Lock className="h-5 w-5" />, title: "No spammy follow-up", desc: "If we're not the right fit, we say so once and stop. No chase emails or calls." },
];

const whatHappensNext = [
  { step: "01", title: "You send us a note", desc: "Use the form, email us or book a call. A few sentences about your goals is enough." },
  { step: "02", title: "We reply with real thinking", desc: "Within one business day, a senior strategist replies personally. If it's a fit, we suggest a 30-minute call." },
  { step: "03", title: "Free call, then a written plan", desc: "We listen, ask questions and share initial ideas. If you want to proceed, a scoped proposal follows within five working days." },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <SeoHead
        title="Contact Nyxgen IT | Book a Free Strategy Call"
        description="Book a free 30-minute strategy call or send us a message. We reply within one business day. Offices in Mohali, Punjab, with phone lines for India and the US."
        path="/contact"
      jsonLd={webPageJsonLd({ path: "/contact", name: "Contact Nyxgen IT | Book a Free Strategy Call", description: "Book a free 30-minute strategy call or send us a message. We reply within one business day. Offices in Mohali, Punjab, with phone lines for India and the US.", type: "ContactPage" })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Contact"
          title="Contact"
          titleAccent="Nyxgen IT."
          subtitle="Tell us about your goals. We reply within one business day."
          ctaLabel="Book a call"
          ctaHref="/contact#book"
          scrollLabel="Reach us directly"
        />

        <Chapter
          id="book"
          n="01"
          label="Book a call"
          title={["Pick a time.", { text: "We'll bring ideas.", className: "text-foreground/60" }]}
          intro="A free 30-minute call with a senior strategist, booked straight into both calendars."
          layout="sticky"
        >
          {/* Phones: the calendar right here (a popup is too cramped); larger screens open it in a popup. */}
          <div className="nyx-glass-card overflow-hidden md:hidden">
            <CalendlyEmbed height={700} />
          </div>
          <div className="nyx-glass-card p-8 sm:p-10 hidden md:flex flex-col items-start gap-6">
            <p className="text-[19px] text-foreground/80 leading-relaxed">
              30 minutes · free · no obligation. Pick a day and time in a popup, it lands straight in both our calendars.
            </p>
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex items-center rounded-full bg-[#ff671e] px-8 py-4 text-[19px] font-bold text-black transition-colors hover:bg-white"
            >
              Pick a time
            </button>
          </div>
        </Chapter>

        <PageContact
          n="02"
          word="Hello"
          title="Tell us what you're trying to achieve."
          subtitle="Send us a few details and we'll arrange your free strategy session."
        />

        <Chapter
          id="direct"
          n="03"
          label="Reach us directly"
          title={["Prefer to", { text: "talk it through?", className: "text-foreground/62" }]}
          intro="Email, call or WhatsApp us during IST or US business hours."
          surface="paper"
          layout="sticky"
        >
          <KeyList
            items={contactInfo.map((c) => ({ k: c.title, v: `${c.value}, ${c.desc}` }))}
          />
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[17px] font-bold">
            {contactInfo
              // general and sales share one inbox: list each address once
              .filter((c, i, all) => c.href && all.findIndex((x) => x.href === c.href) === i)
              .map((c) => (
                <li key={c.title}>
                  <a href={c.href as string} className="nyx-link break-all">{c.value}</a>
                </li>
              ))}
          </ul>
        </Chapter>

        <section className="relative bg-black" aria-label="Map of Nyxgen IT headquarters">
          <div className="relative h-[420px] md:h-[520px] overflow-hidden">
            <iframe
              title="Nyxgen IT HQ location"
              src="https://maps.google.com/maps?q=E-259,+Phase+8B,+Industrial+Area,+Sector+74,+Sahibzada+Ajit+Singh+Nagar,+Punjab+140307&output=embed&z=18"
              className="w-full h-full border-0 grayscale contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="absolute top-4 left-4 md:top-8 md:left-10 bg-black text-foreground px-5 py-4 flex items-start gap-3 max-w-xs">
              <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-[#ff671e]" />
              <div>
                <p className="nyx-label text-foreground/68 mb-1">HQ, India</p>
                <p className="text-sm font-bold leading-snug">
                  E-259, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 140307
                </p>
              </div>
            </div>
          </div>
        </section>

        <Chapter
          id="next"
          n="04"
          label="What happens next"
          title={["Three steps.", { text: "No surprises.", className: "text-foreground/62" }]}
          intro="What happens after you get in touch."
        >
          <Steps items={whatHappensNext.map((s) => ({ title: s.title, desc: s.desc, num: s.step }))} />
        </Chapter>

        <Chapter id="promises" n="05" label="Our reply promises" title={["How we treat", "every first message."]} surface="accent">
          <GuaranteeStrip items={slaPromises} />
        </Chapter>

        <Chapter
          id="faq"
          n="06"
          label="FAQs"
          title={["Common", { text: "questions.", className: "text-foreground/62" }]}
          layout="sticky"
        >
          <FAQAccordion items={faqs} />
        </Chapter>
      </main>
      <Footer />
    </div>
  );
}
