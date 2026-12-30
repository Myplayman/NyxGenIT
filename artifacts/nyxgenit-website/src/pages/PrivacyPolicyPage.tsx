import { CONTACT } from "@/lib/brand";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalHero } from "@/components/nyx/Legal";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <SeoHead
        title="Privacy Policy"
        description="How Nyxgen IT collects, uses and protects personal data, with GDPR and India DPDP coverage."
        path="/privacy-policy"
      jsonLd={webPageJsonLd({ path: "/privacy-policy", name: "Privacy Policy", description: "How Nyxgen IT collects, uses and protects personal data, with GDPR and India DPDP coverage.", type: "WebPage" })}
      />
      <Navbar />
      <main id="main">
      <LegalHero title="Privacy Policy" updated="30 December 2026" />

      <section className="bg-black"><div className="nyx-legal mx-auto max-w-[1000px] px-5 md:px-10 py-16 md:py-24">
        <div className="prose prose-stone max-w-none space-y-10 text-foreground">

          <section>
            <h2 className="text-2xl font-bold mb-4">1. Who We Are</h2>
            <p className="text-muted-foreground leading-relaxed">
              This Privacy Policy applies to NyxGen Transitions (trading as NyxGen IT) ("we", "us", "our"). We provide digital marketing, web and software development, CRM implementation, and AI integration services.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              For privacy enquiries, contact us at: <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. What Information We Collect</h2>
            <p className="text-muted-foreground mb-4">We collect the following categories of personal information:</p>
            <div className="space-y-4">
              {[
                { title: "Contact & Enquiry Data", desc: "When you submit a contact form or email us: your name, email address, phone number, company name, and the content of your message." },
                { title: "Service Delivery Data", desc: "Information required to deliver contracted services, which may include access credentials, business data, marketing assets, and customer data you share with us as a data processor." },
                { title: "Website Analytics Data", desc: "How visitors use our website, including pages visited, time on site, browser type, referral source, clicks, scrolling and mouse movement, collected via cookies and analytics tools (see our Cookie Policy). What you type into our forms is hidden from these tools." },
                { title: "Communication Records", desc: "Records of correspondence between us, including emails, meeting notes, and call summaries, for the purpose of delivering our services and maintaining accurate records." },
              ].map((item, i) => (
                <div key={i} className="border-l-4 border-primary/30 pl-6">
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">We use your personal information for the following purposes:</p>
            <ul className="space-y-2 text-muted-foreground">
              {[
                "To respond to your enquiries and provide quotations for services",
                "To deliver contracted services as agreed in our engagement",
                "To send you relevant service updates and information (only with your consent)",
                "To comply with our legal and contractual obligations",
                "To improve our website and services based on aggregated usage analytics",
                "To protect our legal rights and those of our clients",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-4">
              We do <strong className="text-foreground">not</strong> sell, rent, or trade your personal information to any third party for their own marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Legal Basis for Processing (GDPR)</h2>
            <p className="text-muted-foreground mb-4">Where applicable under the GDPR, we process your personal data on the following legal bases:</p>
            <ul className="space-y-3 text-muted-foreground">
              <li><strong className="text-foreground">Contractual necessity:</strong> Processing required to fulfil our service contracts.</li>
              <li><strong className="text-foreground">Legitimate interests:</strong> Responding to enquiries, improving our services, and maintaining business records.</li>
              <li><strong className="text-foreground">Consent:</strong> Marketing communications and analytics (which you may withdraw at any time).</li>
              <li><strong className="text-foreground">Legal obligation:</strong> Complying with applicable laws and regulations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Third-Party Service Providers</h2>
            <p className="text-muted-foreground mb-4">We share your data only with trusted third-party processors who assist us in operating our business:</p>
            <ul className="space-y-2 text-muted-foreground">
              <li><strong className="text-foreground">Email infrastructure:</strong> For sending and receiving business communications.</li>
              <li><strong className="text-foreground">CRM platforms:</strong> HubSpot and/or Salesforce for managing client relationships.</li>
              <li><strong className="text-foreground">Analytics:</strong> Google Analytics, Google Ads, Meta Pixel and Microsoft Clarity, to understand how our website and adverts perform.</li>
              <li><strong className="text-foreground">Project management:</strong> Tools used internally to manage project delivery.</li>
            </ul>
            <p className="text-muted-foreground mt-4">All third-party processors are bound by data processing agreements and are required to maintain appropriate security standards.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Data Retention</h2>
            <p className="text-muted-foreground leading-relaxed">
              We retain contact and enquiry data for up to 3 years after your last interaction with us. Client engagement records are retained for 7 years to comply with financial and legal obligations. Analytics data is kept for the periods set by Google, Meta and Microsoft. You may request deletion of your personal data at any time (subject to our legal obligations).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
            <p className="text-muted-foreground mb-4">You have the following rights regarding your personal data:</p>
            <ul className="space-y-2 text-muted-foreground">
              {[
                "Right of access, to receive a copy of the personal data we hold about you",
                "Right of rectification, to correct inaccurate or incomplete data",
                "Right of erasure, to request deletion of your data (where no legal obligation to retain exists)",
                "Right to restrict processing, to limit how we use your data",
                "Right to data portability, to receive your data in a structured, machine-readable format",
                "Right to object, to processing based on legitimate interests",
                "Right to withdraw consent, at any time, for consent-based processing",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-4">
              To exercise any of these rights, email us at <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a>. We will respond within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We implement appropriate technical and organisational measures to protect your personal data, including encryption in transit and at rest, access controls, and regular security reviews. However, no system is completely secure, and we cannot guarantee the absolute security of data transmitted via the internet.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Changes to This Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify active clients of material changes via email. The "Last updated" date at the top of this page reflects the most recent revision.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              For any privacy-related questions or to exercise your rights, contact us at:<br />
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
