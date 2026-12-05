import { useId, useState } from "react";
import { Mail, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/brand";

interface NewsletterSignupProps {
  className?: string;
  variant?: "card" | "inline";
}

export function NewsletterSignup({ className = "", variant = "card" }: NewsletterSignupProps) {
  const id = useId(); // the form can show twice on one page (section and popup)
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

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
      // Mirror the existing ContactForm submission pattern: open the user's mail
      // client with a pre-filled message addressed to the studio inbox. This is
      // the same handoff the main contact form uses — no backend change.
      const subject = encodeURIComponent("Blog, newsletter subscription");
      const body = encodeURIComponent(
        `Please add me to the Nyxgen IT Blog mailing list.\n\nEmail: ${email}\n`,
      );
      window.open(`mailto:${CONTACT.email}?subject=${subject}&body=${body}`);
      setState("success");
    } catch {
      setError(`Something went wrong opening your email client. Please email ${CONTACT.email} directly.`);
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div
        className={`flex items-center gap-3 p-5 border border-white/25 bg-white/[0.05] text-foreground ${className}`}
      >
        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
        <p className="text-sm font-medium">
          Almost there, your email client should now be open with a pre-filled message. Hit send and we'll add you to the next instalment of the <em>Nyxgen IT Blog</em>.
        </p>
      </div>
    );
  }

  const wrapperClass =
    variant === "card"
      ? "nyx-glass-card p-7 md:p-8"
      : "";

  return (
    <form onSubmit={onSubmit} className={`${wrapperClass} ${className}`} noValidate>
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
            Notes on what we're shipping, the patterns we're seeing across CRM, AI and growth, and the occasional uncomfortable opinion. Unsubscribe in one click, always.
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
          className="flex-1 h-12 px-4 rounded-[6px] border border-white/35 bg-white/[0.07] text-white placeholder:text-white/62 hover:border-white/60 focus:outline-none focus:border-[#ff671e] text-[17px]"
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
          One thoughtful email a month. Unsubscribe in one click.
        </p>
      )}
    </form>
  );
}
