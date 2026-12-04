import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { submitContact, ApiError } from "@workspace/api-client-react";
import * as L from "@workspace/api-zod";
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
  phone: z.string().max(L.submitContactBodyPhoneMax, `Phone must be ${L.submitContactBodyPhoneMax} characters or fewer`).optional(),
  service: z.string().min(1, "Please select a service").max(L.submitContactBodyServiceMax),
  message: z
    .string()
    .min(L.submitContactBodyMessageMin, `Message must be at least ${L.submitContactBodyMessageMin} characters`)
    .max(L.submitContactBodyMessageMax, `Message must be ${L.submitContactBodyMessageMax} characters or fewer`),
});

type FormData = z.infer<typeof schema>;

function openMailtoFallback(data: FormData) {
  const body = [
    `Name: ${data.name}`,
    data.company ? `Company: ${data.company}` : "",
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : "",
    `Service Interested In: ${data.service}`,
    `\nMessage:\n${data.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const subject = encodeURIComponent(
    `New Inquiry from ${data.name}${data.company ? `, ${data.company}` : ""}`,
  );
  const bodyEncoded = encodeURIComponent(body);
  // Use location.href so the mailto navigation isn't treated as a popup and
  // blocked by browsers after an awaited async request.
  window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${bodyEncoded}`;
}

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
}

export function ContactForm({
  dark: _dark = false,
  title = "Let's Talk About Your Growth",
  subtitle = "Tell us about your business and we'll be in touch within one business day.",
}: ContactFormProps) {
  const uid = useId();
  const [submitted, setSubmitted] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSubmitError(null);
    try {
      await submitContact({
        name: data.name,
        email: data.email,
        service: data.service,
        message: data.message,
        ...(data.company ? { company: data.company } : {}),
        ...(data.phone ? { phone: data.phone } : {}),
      });
      setUsedFallback(false);
      setSubmitted(true);
    } catch (err) {
      // 4xx → the server rejected the payload; show the message and let the
      // visitor correct it (don't silently fall back to mailto on bad input).
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
        const detail =
          (err.data && typeof err.data === "object" && "detail" in err.data
            ? String((err.data as { detail?: unknown }).detail ?? "")
            : "") || "Please check your details and try again.";
        setSubmitError(detail);
        return;
      }

      // Otherwise (network failure, 5xx, etc.) fall back to opening the
      // visitor's email client so the message isn't lost.
      // eslint-disable-next-line no-console
      console.warn("Contact API submission failed; falling back to mailto.", err);
      openMailtoFallback(data);
      setUsedFallback(true);
      setSubmitted(true);
    }
  };

  const labelClass = "nyx-label block nyx-muted";
  const errorClass = "text-[hsl(var(--destructive))] text-sm mt-2";
  const err = (msg?: string, id?: string) =>
    msg ? (
      <p id={id} className={errorClass}>
        {msg}
      </p>
    ) : null;

  if (submitted) {
    return (
      <div role="status" className="py-12">
        <CheckCircle2 className="h-10 w-10 mb-6 text-[var(--orange)] stroke-[1.5]" aria-hidden="true" />
        <h3 className="nyx-h3 mb-3">{usedFallback ? "Almost there." : "Message sent."}</h3>
        <p className="nyx-body nyx-muted max-w-md">
          {usedFallback
            ? "We couldn't reach our inbox just now, so we opened your email client with the message ready to send. Hit Send there and we'll reply within one business day."
            : "Thanks, your enquiry is with our team. A senior strategist will reply within one business day."}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h3 className="nyx-h3 mb-2">{title}</h3>
        <p className="nyx-body nyx-muted">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor={`${uid}-name`} className={labelClass}>Full name *</label>
            <input id={`${uid}-name`} {...register("name")} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-e` : undefined} className="nyx-field" />
            {err(errors.name?.message, `${uid}-name-e`)}
          </div>
          <div>
            <label htmlFor={`${uid}-company`} className={labelClass}>Company</label>
            <input id={`${uid}-company`} {...register("company")} autoComplete="organization" className="nyx-field" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor={`${uid}-email`} className={labelClass}>Email *</label>
            <input id={`${uid}-email`} {...register("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-e` : undefined} className="nyx-field" />
            {err(errors.email?.message, `${uid}-email-e`)}
          </div>
          <div>
            <label htmlFor={`${uid}-phone`} className={labelClass}>Phone</label>
            <input id={`${uid}-phone`} {...register("phone")} type="tel" autoComplete="tel" className="nyx-field" />
          </div>
        </div>

        <div className="relative">
          <label htmlFor={`${uid}-service`} className={labelClass}>Service *</label>
          <select id={`${uid}-service`} {...register("service")} aria-invalid={!!errors.service} aria-describedby={errors.service ? `${uid}-service-e` : undefined} className="nyx-field pr-8">
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-0 bottom-4 h-4 w-4 nyx-muted" aria-hidden="true" />
          {err(errors.service?.message, `${uid}-service-e`)}
        </div>

        <div>
          <label htmlFor={`${uid}-message`} className={labelClass}>What are you trying to achieve? *</label>
          <textarea
            id={`${uid}-message`}
            {...register("message")}
            rows={4}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${uid}-message-e` : undefined}
            className="nyx-field resize-y"
          />
          {err(errors.message?.message, `${uid}-message-e`)}
        </div>

        {submitError && (
          <div role="alert" className="border-l-2 border-[hsl(var(--destructive))] pl-4 py-2 text-sm">
            {submitError}
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
            {isSubmitting ? "Sending…" : "Send enquiry"}
            {!isSubmitting && <ArrowUpRight aria-hidden="true" />}
          </Button>
          <p className="text-xs nyx-muted max-w-xs">
            If our server is unreachable, your email client opens instead so nothing is lost.
          </p>
        </div>
      </form>
    </div>
  );
}
