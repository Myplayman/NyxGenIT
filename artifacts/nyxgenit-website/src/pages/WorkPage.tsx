import { SeoHead } from "@/components/shared/SeoHead";
import { ServiceHero } from "@/components/shared/ServiceHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ResultsBand, WorkGrid } from "@/components/work/Work";
import { FinalCta } from "@/components/home/FinalCta";
import { webPageJsonLd } from "@/lib/seo";

const TITLE = "Our Work: Case Studies";
const DESC = "Case studies from Nyxgen IT: corporate websites, apps, CRM and digital marketing projects, with the results they delivered.";

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0f] text-foreground">
      <SeoHead title={TITLE} description={DESC} path="/work" jsonLd={webPageJsonLd({ path: "/work", name: TITLE, description: DESC, type: "CollectionPage" })} />
      <Navbar />
      <main id="main">
        <ServiceHero
          eyebrow="Our work"
          title="Results we're"
          titleAccent="proud of."
          subtitle="NyxGen's own projects and numbers. Client names stay private; the work and the results are real."
          scrollLabel="See the case studies"
          ctaLabel="Book a free discovery call"
        />
        <section className="surface-paper nyx-section" aria-label="Case studies">
          <div className="nyx-wrap">
            <WorkGrid />
            <div className="mt-16 md:mt-24" data-reveal="up">
              <ResultsBand />
            </div>
          </div>
        </section>
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
