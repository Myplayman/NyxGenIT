import { CONTACT } from "@/lib/brand";
import { webPageJsonLd } from "@/lib/seo";
import { SeoHead } from "@/components/shared/SeoHead";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { LegalHero } from "@/components/nyx/Legal";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <SeoHead
        title="Refund & Cancellation Policy"
        description="When refunds apply, how cancellations work, and the rework guarantee behind every Nyxgen IT engagement."
        path="/refund-policy"
      jsonLd={webPageJsonLd({ path: "/refund-policy", name: "Refund & Cancellation Policy", description: "When refunds apply, how cancellations work, and the rework guarantee behind every Nyxgen IT engagement.", type: "WebPage" })}
      />
      <Navbar />
      <main id="main">
      <LegalHero title="Refund & Cancellation Policy" updated="1 May 2025" note="Applies to all NyxGen Transitions / NyxGen IT services" />

      <section className="bg-black"><div className="nyx-legal mx-auto max-w-[1000px] px-5 md:px-10 py-16 md:py-24">
        <div className="space-y-10 text-foreground">

          {/* Important notice */}
          <div className="bg-[var(--orange)]/10 border border-[var(--orange)]/30 rounded-2xl p-6 flex gap-4">
            <AlertCircle className="h-6 w-6 text-[var(--orange)] flex-shrink-0 mt-1" />
            <div>
              <h2 className="nyx-callout-h font-bold text-[var(--orange-300)] mb-2">Important: Nature of Digital Services</h2>
              <p className="text-foreground/80 text-sm leading-relaxed">
                NyxGen IT provides digital and professional services, not physical products. Unlike tangible goods, digital services begin delivery immediately upon commencement and cannot be "returned." This policy reflects the nature of our work and is designed to be fair to both parties. Please read it carefully before engaging our services.
              </p>
            </div>
          </div>

          <section>
            <h2 className="text-2xl font-bold mb-6">What Is and Is Not Refundable</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-[hsl(var(--success)/0.08)] border border-[hsl(var(--success)/0.3)] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="h-6 w-6 text-[hsl(var(--success))]" />
                  <h3 className="font-bold text-[hsl(var(--success))]">Eligible for Refund</h3>
                </div>
                <ul className="space-y-3 text-foreground/80 text-sm">
                  {[
                    "Deposits cancelled within 48 hours of payment and before project kickoff, 100% refund",
                    "Pre-paid monthly retainer fees for full calendar months not yet commenced, prorated refund with 30 days' notice",
                    "Project milestones paid in advance that have not yet been started, 100% refund",
                    "Overpayments or billing errors, 100% refund within 14 days of identification",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[hsl(var(--success))] mt-1 flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-destructive/8 border border-destructive/30 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <XCircle className="h-6 w-6 text-destructive" />
                  <h3 className="font-bold text-destructive">Not Eligible for Refund</h3>
                </div>
                <ul className="space-y-3 text-foreground/80 text-sm">
                  {[
                    "Completed and delivered service milestones that have been reviewed and approved",
                    "Work in progress beyond 20% completion at time of cancellation",
                    "Third-party costs, advertising spend, platform licences, domain registrations, stock assets",
                    "Setup fees and onboarding fees once onboarding has commenced",
                    "Monthly retainer fees for the current active month",
                    "Deposits cancelled more than 48 hours after payment",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-destructive mt-1 flex-shrink-0">✗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Refund Policy by Service Type</h2>
            <div className="space-y-6">
              {[
                {
                  title: "Digital Marketing Retainers",
                  content: [
                    "Retainer agreements require 30 days' written notice to cancel.",
                    "The final month's retainer is payable in full regardless of when notice is given within that month.",
                    "Any unused pre-paid retainer fees beyond the notice period will be refunded within 14 business days.",
                    "Third-party advertising spend committed on your behalf prior to cancellation notice is not refundable.",
                  ],
                },
                {
                  title: "Custom Web & Software Development",
                  content: [
                    "Projects are broken into defined milestones as specified in your Statement of Work.",
                    "A milestone is considered 'delivered' once you have been provided with a working demonstration or deliverable for review.",
                    "Approved milestones are non-refundable.",
                    "If NyxGen IT cancels a project for reasons within our control, any uncompleted paid milestones are refunded in full.",
                    "If the Client cancels after commencement, fees are charged for work completed at the project day rate, regardless of milestone structure. Remaining prepaid amounts are refunded.",
                  ],
                },
                {
                  title: "CRM Implementation (HubSpot, Salesforce, Marketo)",
                  content: [
                    "CRM projects follow the same milestone-based structure as development projects.",
                    "Platform licence costs paid to third parties (HubSpot, Salesforce, Adobe) are not refundable by NyxGen IT, please consult the respective platform's refund policy.",
                    "Implementation work is billed against completed configuration phases; approved phases are non-refundable.",
                  ],
                },
                {
                  title: "AI Integration Projects",
                  content: [
                    "AI integration work follows the project milestone structure.",
                    "API usage costs (OpenAI, Anthropic, Google, etc.) are charged at cost and are non-refundable once consumed.",
                    "Strategy and training sessions are non-refundable once delivered.",
                    "Cancellation of AI projects follows the same 48-hour deposit rule as all other project work.",
                  ],
                },
                {
                  title: "Consulting & Strategy Sessions",
                  content: [
                    "Paid consulting sessions cancelled with less than 24 hours' notice are non-refundable.",
                    "Sessions cancelled with more than 24 hours' notice are fully refundable or can be rescheduled at no charge.",
                    "Delivered strategy documents and reports are non-refundable once received.",
                  ],
                },
              ].map((item, i) => (
                <div key={i} className="border rounded-2xl p-6">
                  <h3 className="font-bold text-lg mb-4">{item.title}</h3>
                  <ul className="space-y-2">
                    {item.content.map((point, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="text-primary mt-1 flex-shrink-0">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">How to Request a Refund</h2>
            <ol className="space-y-4 text-muted-foreground">
              {[
                `Email us at ${CONTACT.email} with the subject line: 'Refund Request, [Your Invoice Number]'`,
                "Include your full name, company name, invoice number, the service in question, and the reason for your refund request.",
                "Refund requests must be submitted within 14 days of the transaction or the date of delivery of the work in question.",
                "We will acknowledge your request within 2 business days and respond with a decision within 7 business days.",
                "Approved refunds are processed within 10 business days to your original payment method.",
              ].map((step, i) => (
                <li key={i} className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="mt-1">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Disputes</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you are dissatisfied with our services or a refund decision, we encourage you to contact us directly at <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a>. We are committed to resolving all complaints fairly and promptly. If a resolution cannot be reached through direct discussion, disputes will be escalated to mediation as outlined in our Terms of Service before any legal proceedings are initiated.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Contact</h2>
            <p className="text-muted-foreground">
              <strong className="text-foreground">NyxGen Transitions (trading as NyxGen IT)</strong><br />
              Refund enquiries: <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">{CONTACT.email}</a><br />
              Please include your invoice number in all correspondence.
            </p>
          </section>

        </div>
      </div></section>
      </main>
      <Footer />
    </div>
  );
}
