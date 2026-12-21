import { useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { submitContact, ApiError } from "@workspace/api-client-react";
import * as L from "@workspace/api-zod";
import { track } from "@/lib/analytics";
import { CONTACT } from "@/lib/brand";

// Limits come from the server's own rules (lib/api-zod), so the two can't drift apart; only the wording is ours.
const schema = z.object({
  name: z
    .string()
    .min(L.submitContactBodyNameMin, `Name must be at least ${L.submitContactBodyNameMin} characters`)
    .max(L.submitContactBodyNameMax, `Name must be ${L.submitContactBodyNameMax} characters or fewer`),
  company: z.string().max(L.submitContactBodyCompanyMax, `Company must be ${L.submitContactBodyCompanyMax} characters or fewer`).optional(),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(L.submitContactBodyEmailMax, `Email must be ${L.submitContactBodyEmailMax} characters or fewer`),
  phone: z.string().min(6, "Please enter your phone number").max(L.submitContactBodyPhoneMax, `Phone must be ${L.submitContactBodyPhoneMax} characters or fewer`).regex(/^\+?\d*$/, "Numbers only"),
  dial: z.string(),
  service: z.string().min(1, "Please select a service").max(L.submitContactBodyServiceMax),
  message: z
    .string()
    .min(L.submitContactBodyMessageMin, `Message must be at least ${L.submitContactBodyMessageMin} characters`)
    .max(L.submitContactBodyMessageMax, `Message must be ${L.submitContactBodyMessageMax} characters or fewer`),
});

type FormData = z.infer<typeof schema>;

/** Ready-made email and WhatsApp links carrying the enquiry, for when our server can't send it. */
function fallbackLinks(data: FormData) {
  const body = [
    `Name: ${data.name}`,
    data.company ? `Company: ${data.company}` : "",
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Service Interested In: ${data.service}`,
    `\nMessage:\n${data.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const subject = encodeURIComponent(
    `New Inquiry from ${data.name}${data.company ? `, ${data.company}` : ""}`,
  );
  const bodyEncoded = encodeURIComponent(body);
  // Links the visitor taps: phones (iPhone Safari most of all) ignore a mail app opened by script after a network wait.
  return {
    email: `mailto:${CONTACT.email}?subject=${subject}&body=${bodyEncoded}`,
    whatsapp: `https://wa.me/${CONTACT.phoneIndia.href.replace(/\D/g, "")}?text=${bodyEncoded}`,
  };
}

/** Country codes for the phone field: where our clients are (see Markets). A number typed with its own "+" wins. */
const DIAL_CODES = [
  ["+91", "India"], ["+1", "USA / Canada"], ["+44", "UK"], ["+971", "UAE"], ["+966", "Saudi Arabia"], ["+974", "Qatar"],
  ["+61", "Australia"], ["+64", "New Zealand"], ["+65", "Singapore"], ["+49", "Germany"], ["+33", "France"],
  ["+31", "Netherlands"], ["+353", "Ireland"], ["+34", "Spain"], ["+39", "Italy"], ["+27", "South Africa"],
];

/** Phone field: digits only, plus one leading "+" for the country code. Pasted spaces, dashes and letters drop out. */
export const onlyDigits = (v: string) => v.replace(/(?!^)\+|[^\d+]/g, "");

const services = [
  "Digital & Social Marketing",
  "B2B / B2C Lead Generation",
  "AI SEO / AEO / GEO",
  "Web & Software Development",
  "AI Integration & Automation",
  "HubSpot / Salesforce / Marketo",
  "Lead Closing",
  "Customer Support",
  "Other / Not Sure Yet",
];

interface ContactFormProps {
  dark?: boolean;
  title?: string;
  subtitle?: string;
  /** Booking popup: spacing follows the screen height so every field and the button show at once. */
  compact?: boolean;
  /** Runs once the enquiry is recorded. */
  onSuccess?: () => void;
}

export function ContactForm({
  dark: _dark = false,
  title = "Let's Talk About Your Growth",
  subtitle = "Tell us about your business and we'll be in touch within one business day.",
  compact = false,
  onSuccess,
}: ContactFormProps) {
  const uid = useId();
  const [submitted, setSubmitted] = useState(false);
  const [fallback, setFallback] = useState<ReturnType<typeof fallbackLinks> | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const started = useRef(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { dial: "+91" } });
  const phoneField = register("phone");

  const onSubmit = async (form: FormData) => {
    setSubmitError(null);
    const data = { ...form, phone: form.phone.startsWith("+") ? form.phone : form.dial + form.phone };
    try {
      await submitContact({
        name: data.name,
        email: data.email,
        service: data.service,
        message: data.message,
        ...(data.company ? { company: data.company } : {}),
        phone: data.phone,
      });
      setSubmitted(true);
      track("generate_lead", { lead_source: "contact_form", service: data.service });
      onSuccess?.();
    } catch (err) {
      // 4xx → the server rejected the payload; show the message and let the
      // visitor correct it (don't silently fall back to mailto on bad input).
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
        const detail =
          (err.data && typeof err.data === "object" && "detail" in err.data
            ? String((err.data as { detail?: unknown }).detail ?? "")
            : "") || "Please check your details and try again.";
        setSubmitError(detail);
        track("contact_form_error", { reason: "rejected" });
        return;
      }

      // Otherwise (network failure, 5xx): offer email and WhatsApp with the message filled in, so it isn't lost.
      // eslint-disable-next-line no-console
      console.warn("Contact API submission failed; offering email and WhatsApp instead.", err);
      setFallback(fallbackLinks(data));
      track("contact_form_error", { reason: "server_down" });
    }
  };

  const labelClass = `nyx-label block nyx-muted ${compact ? "tracking-[0.06em]" : ""}`;
  const errorClass = `text-[hsl(var(--destructive))] ${compact ? "text-xs mt-1" : "text-sm mt-2"}`;
  const fieldClass = `nyx-field ${compact ? "py-[clamp(0.3rem,1.3dvh,0.85rem)]" : ""}`;
  const chevronClass = `pointer-events-none absolute right-0 h-4 w-4 nyx-muted ${compact ? "bottom-[clamp(0.5rem,1.6dvh,1rem)]" : "bottom-4"}`;
  const pairClass = compact ? "contents" : "grid @xl:grid-cols-2 gap-6";
  const span = (cls: string) => (compact ? cls : "");
  const err = (msg?: string, id?: string) =>
    msg ? (
      <p id={id} className={errorClass}>
        {msg}
      </p>
    ) : null;

  if (submitted) {
    return (
      <div role="status" className="nyx-drop py-12">
        <CheckCircle2 className="h-10 w-10 mb-6 text-[var(--orange)] stroke-[1.5]" aria-hidden="true" />
        <h3 className="nyx-h3 mb-3">Message sent.</h3>
        <p className="nyx-body nyx-muted max-w-md">
          Thanks, your enquiry is with our team. A senior strategist will reply within one business day.
        </p>
      </div>
    );
  }

  if (fallback) {
    return (
      <div role="alert" className="nyx-drop py-12">
        <h3 className="nyx-h3 mb-3">Almost there.</h3>
        <p className="nyx-body nyx-muted mb-8 max-w-md">
          We couldn't reach our inbox just now. Your message is ready to send another way, so nothing is lost.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button asChild variant="primary" size="lg">
            {/* The details go in on tap, not in the href: analytics tools record link addresses. */}
            <a href="https://wa.me/" onClick={(e) => { e.preventDefault(); window.open(fallback.whatsapp, "_blank", "noopener"); }}>
              Send on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <a href={`mailto:${CONTACT.email}`} onClick={(e) => { e.preventDefault(); window.location.href = fallback.email; }} className="inline-flex min-h-11 items-center gap-1.5 font-bold">
            <span className="nyx-link">Send by email</span> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="@container">
      <div className={compact ? "max-lg:sr-only mb-[clamp(0.75rem,2.5dvh,2rem)] pr-12" : "mb-8"}>
        <h3 className="nyx-h3 mb-2">{title}</h3>
        <p className={`nyx-body nyx-muted ${compact ? "[@media(max-height:47rem)]:hidden" : ""}`}>{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} onChange={() => { if (!started.current) { started.current = true; track("contact_form_start"); } }} data-clarity-mask="true" className={compact ? "grid grid-cols-2 @md:grid-cols-6 gap-x-4 gap-y-[clamp(0.4rem,1.5dvh,1.5rem)]" : "space-y-6"} noValidate>
        <div className={pairClass}>
          <div className={span("@md:col-span-3")}>
            <label htmlFor={`${uid}-name`} className={labelClass}>Full name *</label>
            <input id={`${uid}-name`} {...register("name")} required autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-e` : undefined} className={fieldClass} />
            {err(errors.name?.message, `${uid}-name-e`)}
          </div>
          <div className={span("@md:col-span-3")}>
            <label htmlFor={`${uid}-company`} className={labelClass}>Company</label>
            <input id={`${uid}-company`} {...register("company")} autoComplete="organization" className={fieldClass} />
          </div>
        </div>

        <div className={pairClass}>
          <div className={span("col-span-2 @md:col-span-3")}>
            <label htmlFor={`${uid}-email`} className={labelClass}>Email *</label>
            <input id={`${uid}-email`} {...register("email")} required type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-e` : undefined} className={fieldClass} />
            {err(errors.email?.message, `${uid}-email-e`)}
          </div>
          <div className={span("col-span-2 @md:col-span-3")}>
            <label htmlFor={`${uid}-phone`} className={labelClass}>Phone *</label>
            <div className="flex items-end gap-3">
              <div className="relative shrink-0">
                <select {...register("dial")} aria-label="Country code" autoComplete="tel-country-code" className={`${fieldClass} w-[6.5rem] truncate pr-6`}>
                  {DIAL_CODES.map(([code, country]) => (
                    <option key={code} value={code}>{`${code} ${country}`}</option>
                  ))}
                </select>
                <ChevronDown className={chevronClass} aria-hidden="true" />
              </div>
              <input id={`${uid}-phone`} {...phoneField} onChange={(e) => { e.target.value = onlyDigits(e.target.value); phoneField.onChange(e); }} type="tel" inputMode="tel" autoComplete="tel-national" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${uid}-phone-e` : undefined} className={`${fieldClass} min-w-0 flex-1`} />
            </div>
            {err(errors.phone?.message, `${uid}-phone-e`)}
          </div>
        </div>

        <div className={span("col-span-full")}>
          <label htmlFor={`${uid}-service`} className={labelClass}>Service *</label>
          <div className="relative">
            <select id={`${uid}-service`} {...register("service")} required aria-invalid={!!errors.service} aria-describedby={errors.service ? `${uid}-service-e` : undefined} className={`${fieldClass} pr-8`}>
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown className={chevronClass} aria-hidden="true" />
          </div>
          {err(errors.service?.message, `${uid}-service-e`)}
        </div>

        <div className={span("col-span-2 @md:col-span-4")}>
          <label htmlFor={`${uid}-message`} className={labelClass}>What are you trying to achieve? *</label>
          <textarea
            id={`${uid}-message`}
            {...register("message")}
            required
            rows={compact ? 1 : 4}
            // Grow with the text so nothing scrolls out of sight (smooth scroll swallows scrolling inside it).
            onInput={(e) => { const t = e.currentTarget; t.style.height = "auto"; t.style.height = `${t.scrollHeight}px`; }}
            data-lenis-prevent
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${uid}-message-e` : undefined}
            className={`${fieldClass} resize-none overflow-hidden ${compact ? "block min-h-[clamp(2.25rem,9dvh,7.5rem)]" : ""}`}
          />
          {err(errors.message?.message, `${uid}-message-e`)}
        </div>

        {submitError && (
          <div role="alert" className={`border-l-2 border-[hsl(var(--destructive))] pl-4 py-2 text-sm ${span("col-span-full")}`}>
            {submitError}
          </div>
        )}

        <div className={compact ? "col-span-2 self-end" : "pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"}>
          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className={compact ? "w-full" : "w-full sm:w-auto"}>
            {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
            {isSubmitting ? "Sending…" : "Send enquiry"}
            {!isSubmitting && <ArrowUpRight aria-hidden="true" />}
          </Button>
        </div>
      </form>
    </div>
  );
}
