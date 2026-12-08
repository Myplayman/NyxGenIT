import { CONTACT } from "@/lib/brand";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalHero } from "@/components/nyx/Legal";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <SeoHead
        title="Terms of Service"
        description="The terms for every Nyxgen IT engagement: scope, payment, IP ownership, confidentiality, termination and liability."
        path="/terms-of-service"
      jsonLd={webPageJsonLd({ path: "/terms-of-service", name: "Terms of Service", description: "The terms for every Nyxgen IT engagement: scope, payment, IP ownership, confidentiality, termination and liability.", type: "WebPage" })}
      />
      <Navbar />
      <main id="main">
      <LegalHero title="Terms of Service" updated="1 May 2025" />

      <section className="bg-black"><div className="nyx-legal mx-auto max-w-[1000px] px-5 md:px-10 py-16 md:py-24">
        <div className="prose prose-stone max-w-none space-y-10 text-foreground">

          <section>
            <h2 className="text-2xl font-bold mb-4">1. Agreement to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms of Service ("Terms") constitute a legally binding agreement between you ("Client") and NyxGen Transitions (trading as NyxGen IT) ("NyxGen IT", "we", "us"). By engaging our services, signing a proposal, or making payment, you agree to be bound by these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Services</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              NyxGen IT provides digital marketing, web and software development, CRM implementation, AI integration, and related consulting services as described in individual Statements of Work (SOW) or proposals. Each engagement is governed by a SOW which, together with these Terms, forms the complete agreement between the parties.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to subcontract elements of our services to qualified third parties while retaining full accountability for delivery quality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Payment Terms</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li><strong className="text-foreground">Invoices</strong> are issued in accordance with the payment schedule specified in your SOW. Standard payment terms are 14 days from invoice date.</li>
              <li><strong className="text-foreground">Project deposits</strong> are required before project commencement and are non-refundable except as specified in our Refund Policy.</li>
              <li><strong className="text-foreground">Retainer fees</strong> are invoiced monthly in advance and are due on the first business day of each month.</li>
              <li><strong className="text-foreground">Late payments</strong> attract interest at 2% per month on the outstanding balance. NyxGen IT reserves the right to pause services on accounts more than 21 days overdue.</li>
              <li><strong className="text-foreground">Third-party costs</strong> (advertising spend, platform licences, stock assets) are charged at cost with no markup unless otherwise agreed in writing.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Upon receipt of full payment for a project or deliverable, NyxGen IT assigns all intellectual property rights in the deliverable to the Client. Until full payment is received, NyxGen IT retains all IP rights.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              NyxGen IT retains the right to use anonymised descriptions of completed projects in our portfolio and marketing materials unless otherwise agreed in writing.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Any pre-existing intellectual property, tools, frameworks, or methodologies used in the delivery of services remain the property of NyxGen IT. The Client receives a perpetual, non-exclusive licence to use such materials as incorporated in the delivered work.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Client Responsibilities</h2>
            <p className="text-muted-foreground mb-4">The Client agrees to:</p>
            <ul className="space-y-2 text-muted-foreground">
              {[
                "Provide accurate and complete information required for service delivery",
                "Provide timely feedback and approvals within agreed review periods (typically 5 business days)",
                "Ensure appropriate access to platforms, accounts, and systems required for service delivery",
                "Obtain all necessary rights and permissions for materials provided to NyxGen IT",
                "Comply with all applicable laws in connection with their use of our services",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Confidentiality</h2>
            <p className="text-muted-foreground leading-relaxed">
              Both parties agree to keep confidential all non-public information received from the other party in connection with this engagement. This obligation survives termination of the agreement for a period of 3 years. Neither party will disclose confidential information to third parties without the other party's prior written consent, except as required by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Warranties & Representations</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              NyxGen IT warrants that services will be delivered with reasonable skill and care in accordance with the agreed specification. We do not warrant specific marketing results, search rankings, advertising performance, or business outcomes, as these are influenced by many factors outside our control.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Services are provided "as is" to the extent permitted by applicable law. All implied warranties not expressly stated herein are excluded to the maximum extent permitted by law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To the maximum extent permitted by law, NyxGen IT's total liability to the Client for any claim arising from this agreement shall not exceed the total fees paid by the Client in the three months immediately preceding the event giving rise to the claim.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              NyxGen IT shall not be liable for any indirect, consequential, incidental, special, or punitive damages, including loss of profits, loss of data, or business interruption, even if advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Termination</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li><strong className="text-foreground">Retainer engagements</strong> may be terminated by either party with 30 days' written notice. Fees for the notice period remain payable.</li>
              <li><strong className="text-foreground">Project engagements</strong> may be terminated by the Client with written notice; fees for work completed to the date of termination remain payable in full.</li>
              <li><strong className="text-foreground">NyxGen IT</strong> may terminate immediately if the Client breaches these Terms and fails to remedy the breach within 10 business days of written notice.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms are governed by the laws of Australia. Any dispute arising from these Terms shall first be subject to good-faith negotiation. If unresolved after 30 days, the parties agree to mediation before commencing litigation. Courts of competent jurisdiction in Australia shall have exclusive jurisdiction over any dispute.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact</h2>
            <p className="text-muted-foreground">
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
