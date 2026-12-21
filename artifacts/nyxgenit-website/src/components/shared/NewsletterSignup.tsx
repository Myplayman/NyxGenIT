import { useId, useState } from "react";
import { Mail, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { CONTACT } from "@/lib/brand";
import { submitContact, ApiError } from "@workspace/api-client-react";

interface NewsletterSignupProps {
  className?: string;
  variant?: "card" | "inline";
}

export function NewsletterSignup({ className = "", variant = "card" }: NewsletterSignupProps) {
  const id = useId(); // the form can show twice on one page (section and popup)
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [usedEmailApp, setUsedEmailApp] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      setState("error");
      return;
    }
    setState("loading");
    try {
      await submitContact({
        name: "Blog subscriber",
        email,
        service: "Blog newsletter",
        message: "Please add me to the Nyxgen IT Blog mailing list.",
      });
      setState("success");
      track("generate_lead", { lead_source: "newsletter" });
    } catch (err) {
      if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
        const detail = err.data && typeof err.data === "object" && "detail" in err.data ? String((err.data as { detail?: unknown }).detail ?? "") : "";
        setError(detail || "Please check your email address and try again.");
        setState("error");
        return;
      }
      // Server down: hand over to the visitor's email app, like the contact form, so the signup isn't lost.
      const subject = encodeURIComponent("Blog, newsletter subscription");
      const body = encodeURIComponent(`Please add me to the Nyxgen IT Blog mailing list.

Email: ${email}
`);
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      setUsedEmailApp(true);
      setState("success");
    }
  };

  if (state === "success") {
    return (
      <div
        className={`flex items-center gap-3 p-5 border border-white/25 bg-white/[0.05] text-foreground ${className}`}
      >
        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
        <p className="text-sm font-medium">
          {usedEmailApp ? (
            <>Almost there: your email app should now be open with a pre-filled message. Hit send and we'll add you to the list. If nothing opened, email {CONTACT.email}.</>
          ) : (
            <>You're on the list. The next issue of the Nyxgen IT Blog will land in your inbox.</>
          )}
        </p>
      </div>
    );
  }

  const wrapperClass =
    variant === "card"
      ? "nyx-glass-card p-7 md:p-8"
      : "";

  return (
    <form onSubmit={onSubmit} data-clarity-mask="true" className={`${wrapperClass} ${className}`} noValidate>
      {variant === "card" && (
        <div className="mb-5">
          <div className="inline-flex items-center gap-2 nyx-label text-[#ff671e] mb-4">
            <Mail className="h-3 w-3" />
            Blog
          </div>
          <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-foreground mb-2">
            One thoughtful email a month.
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Notes on what we're shipping, the patterns we're seeing across CRM, AI and growth, and the occasional uncomfortable opinion.
          </p>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-3">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          data-autofocus
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="you@yourcompany.com"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? `${id}-error` : undefined}
          className="flex-1 h-12 px-5 rounded-full border border-white/35 bg-white/[0.07] text-white placeholder:text-white/62 hover:border-white/60 focus:outline-none focus:border-[#ff671e] text-[17px]"
          required
        />
        <Button type="submit" size="lg" disabled={state === "loading"} className="h-12">
          {state === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Subscribing
            </>
          ) : (
            "Subscribe"
          )}
        </Button>
      </div>
      {state === "error" && error && (
        <p id={`${id}-error`} className="text-xs text-destructive mt-3">
          {error}
        </p>
      )}
      {variant === "inline" && (
        <p className="text-xs text-muted-foreground mt-3">
          One thoughtful email a month.
        </p>
      )}
    </form>
  );
}
