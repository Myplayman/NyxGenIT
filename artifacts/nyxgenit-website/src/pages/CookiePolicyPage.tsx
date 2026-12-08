import { CONTACT } from "@/lib/brand";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalHero } from "@/components/nyx/Legal";

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <SeoHead
        title="Cookie Policy"
        description="The cookies and similar technologies used on the Nyxgen IT website, what they do and how to control them."
        path="/cookie-policy"
      jsonLd={webPageJsonLd({ path: "/cookie-policy", name: "Cookie Policy", description: "The cookies and similar technologies used on the Nyxgen IT website, what they do and how to control them.", type: "WebPage" })}
      />
      <Navbar />
      <main id="main">
      <LegalHero title="Cookie Policy" updated="1 May 2025" />

      <section className="bg-black"><div className="nyx-legal mx-auto max-w-[1000px] px-5 md:px-10 py-16 md:py-24">
        <div className="space-y-10 text-foreground">

          <section>
            <h2 className="text-2xl font-bold mb-4">1. What Are Cookies?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners. Cookies do not give us access to your computer or device, they only tell us about your interactions with our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">2. Cookies We Use</h2>
            <div className="space-y-4">
              {[
                {
                  type: "Strictly Necessary Cookies",
                  purpose: "These cookies are essential for our website to function correctly. They enable core features such as security, network management, and accessibility. You cannot opt out of these cookies.",
                  examples: "Session management, security tokens, load balancing",
                  canOptOut: false,
                },
                {
                  type: "Analytics Cookies",
                  purpose: "We use Google Analytics to collect anonymised, aggregated data about how visitors interact with our website, including pages viewed, time on site, and traffic sources. This helps us understand what content is useful and improve the site. No personally identifiable information is collected via analytics cookies.",
                  examples: "Google Analytics (_ga, _gid, _gat)",
                  canOptOut: true,
                },
                {
                  type: "Preference Cookies",
                  purpose: "These cookies remember your preferences and settings to improve your experience on return visits, such as your preferred language or region.",
                  examples: "Theme preferences, UI state",
                  canOptOut: true,
                },
              ].map((cookie, i) => (
                <div key={i} className="border rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-bold text-lg">{cookie.type}</h3>
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full flex-shrink-0 ${cookie.canOptOut ? "bg-[hsl(var(--success)/0.12)] text-[hsl(var(--success))] border border-[hsl(var(--success)/0.3)]" : "bg-muted text-muted-foreground border border-border"}`}>
                      {cookie.canOptOut ? "Can opt out" : "Required"}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3 leading-relaxed">{cookie.purpose}</p>
                  <p className="text-xs text-muted-foreground"><strong className="text-foreground">Examples:</strong> {cookie.examples}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Third-Party Cookies</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Some cookies on our website are set by third-party services. We do not control these cookies. Please refer to the respective privacy policies for more information:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <strong className="text-foreground">Google Analytics:</strong>{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="text-primary hover:underline">
                  policies.google.com/privacy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. How to Manage or Disable Cookies</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You can control and manage cookies through your browser settings. Most browsers allow you to refuse or delete cookies. Note that disabling some cookies may affect the functionality of our website.
            </p>
            <div className="space-y-3 text-muted-foreground text-sm">
              {[
                { browser: "Chrome", path: "Settings → Privacy and security → Cookies and other site data" },
                { browser: "Firefox", path: "Settings → Privacy & Security → Cookies and Site Data" },
                { browser: "Safari", path: "Preferences → Privacy → Manage Website Data" },
                { browser: "Edge", path: "Settings → Privacy, search and services → Cookies and site permissions" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <strong className="text-foreground w-20 flex-shrink-0">{item.browser}:</strong>
                  <span>{item.path}</span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground text-sm mt-4">
              To opt out of Google Analytics tracking specifically, you can install the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer" className="text-primary hover:underline">
                Google Analytics Opt-out Browser Add-on
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our cookie usage. Changes will be posted on this page with an updated "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Contact</h2>
            <p className="text-muted-foreground">
              For questions about our use of cookies:<br />
              <strong className="text-foreground">NyxGen Transitions (trading as NyxGen IT)</strong><br />
              Email: <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a>
            </p>
          </section>

        </div>
      </div></section>
      </main>
      <Footer />
    </div>
  );
}
