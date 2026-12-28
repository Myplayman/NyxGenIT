import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Dialog } from "@/components/shared/Dialog";
import { Button } from "@/components/ui/button";
import { ReportCover } from "./ReportCover";
import { track } from "@/lib/analytics";
import { unlock, utmParams } from "@/lib/caseStudyApi";
import type { CaseStudyCard } from "@/lib/caseStudies";

const INTERESTS = ["Google Ads / PPC", "SEO", "Social media marketing", "Web & software", "CRM & automation", "White-label partnership", "Other"];
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;

type Errors = Partial<Record<"name" | "email" | "phone" | "form", string>>;

/**
 * Lead form for one report. The server validates, records the lead (email + CMS) and sets the access
 * cookie; only then does onUnlocked run. Spam: a hidden field and the time the form was open.
 */
export function UnlockDialog({ cs, open, onClose, onUnlocked, expired }: { cs: CaseStudyCard; open: boolean; onClose: () => void; onUnlocked: () => void; expired?: boolean }) {
  const id = useId();
  const opened = useRef(0);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    opened.current = Date.now();
    setErrors({});
    track("case_study_form_opened", { case_study: cs.slug });
  }, [open, cs.slug]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const next: Errors = {};
    if (v("name").length < 2) next.name = "Enter your full name.";
    if (!EMAIL.test(v("email"))) next.email = "Enter a valid email address, like name@company.com.";
    if (v("phone") && !/^\+?[\d\s-]{6,22}$/.test(v("phone"))) next.phone = "Use digits only, with an optional + and country code.";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setBusy(true);
    const res = await unlock({
      slug: cs.slug,
      name: v("name"),
      email: v("email"),
      phone: v("phone"),
      company: v("company"),
      role: v("role"),
      interest: v("interest"),
      marketing: f.get("marketing") === "on",
      website: v("website"),
      elapsed: Date.now() - opened.current,
      page: window.location.pathname,
      referrer: document.referrer,
      utm: utmParams(),
    });
    setBusy(false);
    if (!res.ok) return setErrors({ form: res.message });
    track("generate_lead", { lead_source: "case_study", case_study: cs.slug });
    onUnlocked();
  };

  const field = "nyx-field mt-2 w-full";
  const label = "block text-[0.875rem] font-semibold";
  const err = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${id}-${k}-e`} className="mt-1.5 text-[0.8125rem] text-[hsl(var(--destructive))]">
        {errors[k]}
      </p>
    );

  return (
    <Dialog open={open} onClose={onClose} labelledBy={`${id}-t`} className="cs-dialog max-w-[960px]">
      <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="relative hidden overflow-hidden rounded-l-[23px] bg-[var(--charcoal)] p-10 md:flex md:flex-col md:justify-between">
          <ReportCover cs={cs} className="mx-auto w-[78%]" />
          <dl className="mt-10 grid grid-cols-2 gap-4 text-[0.8125rem]">
            <div>
              <dt className="text-white/55">Report</dt>
              <dd className="mt-1 font-semibold">{cs.name}</dd>
            </div>
            <div>
              <dt className="text-white/55">Period</dt>
              <dd className="mt-1 font-semibold">{cs.period}</dd>
            </div>
          </dl>
        </div>
        <form onSubmit={submit} noValidate data-clarity-mask="true" className="p-6 pt-14 sm:p-10">
          <h2 id={`${id}-t`} className="nyx-display-md pr-10">Unlock the full case study.</h2>
          <p className="mt-4 max-w-[34rem] text-white/75">
            {expired
              ? "Your access to this report has expired. Enter your details again to reopen it."
              : "Get the complete anonymized report, with campaign insights, performance analysis and key findings, to read here or download as a PDF."}
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className={label}>Full name</label>
              <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={100} data-autofocus className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-e` : undefined} />
              {err("name")}
            </div>
            <div>
              <label htmlFor={`${id}-email`} className={label}>Work email</label>
              <input id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email" required maxLength={254} className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-e` : undefined} />
              {err("email")}
            </div>
            <div>
              <label htmlFor={`${id}-phone`} className={label}>Phone <span className="font-normal text-white/55">(optional)</span></label>
              <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={22} className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-e` : undefined} />
              {err("phone")}
            </div>
            <div>
              <label htmlFor={`${id}-company`} className={label}>Company <span className="font-normal text-white/55">(optional)</span></label>
              <input id={`${id}-company`} name="company" autoComplete="organization" maxLength={120} className={field} />
            </div>
            <div>
              <label htmlFor={`${id}-role`} className={label}>Your role <span className="font-normal text-white/55">(optional)</span></label>
              <input id={`${id}-role`} name="role" autoComplete="organization-title" maxLength={80} className={field} />
            </div>
            <div>
              <label htmlFor={`${id}-interest`} className={label}>Area of interest <span className="font-normal text-white/55">(optional)</span></label>
              <select id={`${id}-interest`} name="interest" defaultValue="" className={`${field} bg-transparent`}>
                <option value="" className="bg-[#0b0b0f]">Choose one</option>
                {INTERESTS.map((i) => (
                  <option key={i} className="bg-[#0b0b0f]">{i}</option>
                ))}
              </select>
            </div>
          </div>
          {/* Hidden from people; bots that fill every field get refused. */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor={`${id}-website`}>Website</label>
            <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="mt-6 flex cursor-pointer items-start gap-3 text-[0.875rem] text-white/80">
            <input type="checkbox" name="marketing" className="mt-1 h-4 w-4 accent-[var(--orange)]" />
            Send me occasional emails with new case studies and marketing insights. Optional, and you can unsubscribe at any time.
          </label>
          {errors.form && (
            <p role="alert" className="mt-5 rounded-[var(--radius-md)] border border-[hsl(var(--destructive))]/50 px-4 py-3 text-[0.875rem]">
              {errors.form}
            </p>
          )}
          <Button type="submit" variant="primary" size="xl" className="mt-7 w-full sm:w-auto" disabled={busy} aria-busy={busy}>
            {busy ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
            {busy ? "Unlocking" : "Unlock the report"}
            {!busy && <ArrowUpRight />}
          </Button>
          <p className="mt-5 max-w-[34rem] text-[0.8125rem] leading-relaxed text-white/60">
            We use your details to send this report and to follow up about your enquiry. We don't sell or share them. See our{" "}
            <Link href="/privacy-policy" className="nyx-link underline">privacy policy</Link>.
          </p>
        </form>
      </div>
    </Dialog>
  );
}
