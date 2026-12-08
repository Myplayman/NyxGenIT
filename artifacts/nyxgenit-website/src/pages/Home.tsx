import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceMarquee } from "@/components/ServiceMarquee";
import { Hero } from "@/components/home/Hero";
import { Clients } from "@/components/home/Clients";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { Services } from "@/components/home/Services";
import { WhyNyxgen } from "@/components/home/WhyNyxgen";
import { WorkSection } from "@/components/home/WorkSection";
import { WorkReel } from "@/components/home/WorkReel";
import { Gallery } from "@/components/home/Gallery";
import { ClientStory } from "@/components/home/ClientStory";
import { Faq } from "@/components/home/Faq";
import { Industries } from "@/components/home/Industries";
import { Team } from "@/components/home/Team";
import { Engagement } from "@/components/home/Engagement";
import { Markets } from "@/components/home/Markets";
import { FinalCta } from "@/components/home/FinalCta";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black text-foreground">
      <SeoHead
        title="Nyxgen IT | Digital Growth Services, Software & Lead Generation"
        description="Digital marketing, custom software, CRM implementation and AI automation from one senior team. Based in India, serving clients in the US and worldwide."
        path="/"
      />
      <Navbar />
      <main id="main">
        <Hero />
        <ServiceMarquee />
        <WorkReel />
        <WhoWeAre />
        <Gallery />
        <ClientStory />
        <Clients />
        <Services />
        <WhyNyxgen />
        <WorkSection />
        <Industries />
        <Team />
        <Engagement />
        <Markets />
        <Faq />
        <FinalCta n="10" />
      </main>
      <Footer />
    </div>
  );
}
