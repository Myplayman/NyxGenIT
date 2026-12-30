import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Chapter, Prose, IndexList, KeyList, Steps, PageContact } from "@/components/nyx/Sections";

const values = [
  { name: "Honesty over hype", desc: "We'll talk you out of work that won't pay back and recommend competitors when they fit better." },
  { name: "Diagnose before prescribe", desc: "Every brief gets a written diagnosis first, even small ones, even when it costs us the sale." },
  { name: "Senior people on the work", desc: "The people who pitch the work do the work. No hand-off to a junior team after kick-off." },
  { name: "Make ourselves replaceable", desc: "Every engagement leaves documentation, training and tooling so your team can run it without us." },
];

const story = [
  { year: "2021", title: "Founded in Punjab, India.", desc: "A founder-led studio in SAS Nagar, started by a strategist and an engineer who wanted CRM, marketing and engineering under one plan. Remote-first from day one." },
  { year: "2022", title: "First long-running CRM and marketing retainers.", desc: "Long-term clients in B2B SaaS and professional services, with a quality team across strategy, build and operations." },
  { year: "2023", title: "Practice expands across CRM, paid and SEO.", desc: "Certified HubSpot, Salesforce and Marketo work added alongside performance marketing and content." },
  { year: "2024", title: "Responsible-AI practice opens.", desc: "A formal AI practice, built on human review, evaluation first and published policy templates." },
  { year: "Last 12 months", title: "Deep on AI-led web development.", desc: "Bespoke web apps and software with AI built into the product from the start." },
];

const howWeWork = [
  { step: "01", title: "Diagnose", desc: "A written diagnosis before any commercial conversation, the real problem, named first." },
  { step: "02", title: "Design", desc: "Scope, deliverables, milestones, success criteria and risks, agreed openly. No contract surprises." },
  { step: "03", title: "Deliver", desc: "Senior practitioners, weekly demos and monthly business reviews." },
  { step: "04", title: "Hand over", desc: "Documentation, training and runbooks, so your team can run it after we leave." },
];

const certifications = [
  "HubSpot Solutions Partner",
  "Salesforce Consulting Partner",
  "Google Partner, Premier",
  "Meta Business Partner",
];

const locations = [
  { city: "Sahibzada Ajit Singh Nagar, Punjab, India", role: "HQ · E-259, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 140307, India · Remote worldwide" },
  { city: "Remote worldwide", role: "Strategy, engineering, CRM, marketing & AI, async-first" },
];

/** Team photos in public/team: `<src>.webp` and a small `<src>-sm.webp`. The first one runs full width. */
const teamPhotos = [
  { src: "office-1", alt: "Six of the NyxGen team around the Christmas tree in the office" },
  { src: "office-2", alt: "The team lined up in the office corridor, some in Santa hats" },
  { src: "office-3", alt: "The team on both sides of the decorated Christmas tree" },
  { src: "office-4", alt: "The team by the tree, one of them making peace signs" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-black font-sans text-foreground">
      <SeoHead
        title="About Nyxgen IT | Digital Agency in Mohali, Punjab"
        description="Nyxgen IT is a senior, remote-first marketing and software team founded in 2021 in Mohali, Punjab. Our history, principles and way of working."
        path="/about"
      jsonLd={webPageJsonLd({ path: "/about", name: "About Nyxgen IT | Digital Agency in Mohali, Punjab", description: "Nyxgen IT is a senior, remote-first marketing and software team founded in 2021 in Mohali, Punjab. Our history, principles and way of working.", type: "AboutPage" })}
      />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="About Nyxgen IT"
          title="A quality team."
          titleAccent="Work that proves it."
          subtitle="NyxGen Transitions, trading as Nyxgen IT: a senior team taking on fewer engagements and doing them properly. Founded in 2021 in Punjab, India; remote-first."
          ctaLabel="Talk to the team"
          scrollLabel="Our story"
        />

        <Chapter
          id="story"
          n="01"
          label="Our story"
          title={["Four years of small,", { text: "deliberate steps.", className: "text-foreground/62" }]}
          intro="Independent, and grown one senior hire at a time."
          surface="paper"
        >
          <IndexList items={story.map((s) => ({ title: `${s.year}, ${s.title}`, desc: s.desc }))} />
        </Chapter>

        <Chapter
          id="values"
          n="02"
          label="What we believe"
          title={["Four principles that decide", { text: "what we say yes to.", className: "text-foreground/62" }]}
        >
          <IndexList items={values.map((v) => ({ title: v.name, desc: v.desc }))} columns={2} />
        </Chapter>

        <Chapter
          id="how"
          n="03"
          label="How we work"
          title={["A four-stage rhythm,", { text: "every engagement.", className: "text-foreground/62" }]}
          surface="accent"
        >
          <Steps items={howWeWork.map((s) => ({ title: s.title, desc: s.desc, num: s.step }))} />
        </Chapter>

        <Chapter
          id="team-photos"
          n="04"
          label="Our team"
          title={["The people", { text: "behind NyxGen.", className: "text-foreground/62" }]}
          intro="Christmas at the office, 2026."
        >
          <ul className="grid gap-4 sm:grid-cols-3 md:gap-6" data-reveal="stagger">
            {teamPhotos.map((p, i) => (
              <li key={p.src} className={i === 0 ? "sm:col-span-3" : ""}>
                <img
                  src={`/team/${p.src}-sm.webp`}
                  srcSet={`/team/${p.src}-sm.webp ${i === 0 ? "800w" : "500w"}, /team/${p.src}.webp ${i === 0 ? "1800w" : "1000w"}`}
                  sizes={i === 0 ? "94vw" : "(min-width: 640px) 31vw, 94vw"}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  className={`block w-full rounded-[var(--radius-xl)] object-cover ${i === 0 ? "aspect-[16/9]" : "aspect-[10/9]"}`}
                />
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter
          id="where"
          n="05"
          label="Locations & credentials"
          title={["Where we sit,", { text: "what we hold.", className: "text-foreground/62" }]}
          layout="sticky"
        >
          <div className="space-y-16">
            <KeyList
              title="Locations"
              intro="Remote-first. We meet in person when it matters."
              items={locations.map((l) => ({ k: l.city, v: l.role }))}
            />
            <KeyList
              title="Certifications & partnerships"
              intro="Annually re-audited. Certificates available on request under NDA."
              items={certifications.map((c) => ({ k: c, v: "Certified" }))}
            />
          </div>
        </Chapter>

        <PageContact n="06" title="Want a quality team on your side?" subtitle="Tell us what you're trying to achieve. A senior person will reply within one business day." word="Hello" />
      </main>
      <Footer />
    </div>
  );
}
