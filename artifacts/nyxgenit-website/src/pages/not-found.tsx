import { Link } from "wouter";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { SplitReveal, SectionIndex } from "@/components/nyx/Type";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-black text-foreground">
      <SeoHead
        title="Page not found"
        description="The page you're looking for doesn't exist or has moved."
        path="/404"
        noIndex
      />
      <Navbar />
      <main id="main" className="relative overflow-hidden pt-36 md:pt-48 pb-24 md:pb-32 min-h-[88svh] flex flex-col">
        <div
          className="pointer-events-none select-none absolute -right-[4vw] bottom-[-6vw] font-bold leading-[0.8] tracking-[-0.03em] text-[clamp(14rem,40vw,40rem)]"
          style={{ color: "var(--chapter)" }}
          aria-hidden="true"
        >
          404
        </div>
        <div className="relative mx-auto w-full max-w-[1440px] px-5 md:px-10">
          <SectionIndex>Page not found</SectionIndex>
          <SplitReveal
            as="h1"
            trigger="load"
            delay={0.15}
            className="mt-8 nyx-display-lg max-w-[12ch]"
            lines={["Off the", { text: "map.", className: "text-foreground/62" }]}
          />
          <p className="mt-10 nyx-lede text-foreground/75 max-w-lg">
            The page you're looking for doesn't exist or has moved. Let's get you back on the path.
          </p>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button variant="primary" size="xl" asChild>
              <Link href="/">
                Back to home
                <ArrowUpRight />
              </Link>
            </Button>
            <Link href="/services" className="inline-flex min-h-11 items-center font-bold text-[17px]">
              <span className="nyx-link">Explore services</span>
            </Link>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex min-h-11 items-center gap-2 text-[17px] text-foreground/60 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous page
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
