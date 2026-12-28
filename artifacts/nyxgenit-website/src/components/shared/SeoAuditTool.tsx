import { useEffect, useId, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Loader2, RotateCcw, ShieldAlert, TriangleAlert } from "lucide-react";
import { track } from "@/lib/analytics";
import { openBooking } from "@/lib/popups";
import { Button } from "@/components/ui/button";

export type Status = "pass" | "warn" | "fail";
interface Check { id: string; name: string; status: Status; detail: string; tip: string; impact: "high" | "medium" | "low" }
interface Category { name: string; score: number; grade: string; checks: Check[] }
export interface Result {
  url: string; score: number; grade: string;
  summary: { pass: number; warn: number; fail: number };
  categories: Category[];
  priorities: (Check & { category: string })[];
  durationMs: number;
}

const FAIL = "var(--orange)";
const STATUS_COLOR: Record<Status, string> = { pass: "rgba(250,247,242,0.7)", warn: "var(--orange-300)", fail: FAIL };
const STATUS_LABEL: Record<Status, string> = { pass: "Passed", warn: "Needs work", fail: "Failing" };
const IMPACT_LABEL = { high: "High", medium: "Medium", low: "Low" } as const;

/**
 * Rounded badge in the brand orange. Three strengths so the worst things stand out:
 * solid (failing / high impact), outline (needs work / medium), soft tint (passed / low).
 */
const PILL = {
  solid: "bg-[var(--orange)] text-black border-[var(--orange)]",
  outline: "border-[var(--orange)] text-[var(--orange)]",
  soft: "bg-[var(--orange)]/12 border-transparent text-[var(--orange-300)]",
} as const;
function Pill({ tone, children, title }: { tone: keyof typeof PILL; children: ReactNode; title?: string }) {
  return (
    <span title={title} className={`inline-flex items-center whitespace-nowrap rounded-full border px-3 py-1 text-[0.75rem] font-bold uppercase leading-none tracking-[0.06em] ${PILL[tone]}`}>
      {children}
    </span>
  );
}
const statusTone = (s: Status) => (s === "fail" ? "solid" : s === "warn" ? "outline" : "soft");
const impactTone = (i: Check["impact"]) => (i === "high" ? "solid" : i === "medium" ? "outline" : "soft");
function ResultPills({ status, impact }: { status: Status; impact: Check["impact"] }) {
  return (
    <span className="flex flex-wrap gap-2">
      <Pill tone={statusTone(status)}>{STATUS_LABEL[status]}</Pill>
      {status !== "pass" && <Pill tone={impactTone(impact)} title="Impact on search ranking">{IMPACT_LABEL[impact]} impact</Pill>}
    </span>
  );
}
const gradeColor = (score: number) => (score >= 80 ? "var(--paper)" : score >= 55 ? "var(--orange-300)" : FAIL);

export const STEPS = [
  "Fetching your page",
  "Reading titles, headings & content",
  "Checking mobile & usability",
  "Timing performance",
  "Inspecting social tags",
  "Scanning security & sitemap",
  "Looking for local signals",
  "Grading everything",
];

function StatusIcon({ status }: { status: Status }) {
  const Icon = status === "pass" ? Check : status === "warn" ? TriangleAlert : ShieldAlert;
  return (
    <span className="mt-[3px] flex h-6 w-6 flex-none items-center justify-center border" style={{ borderColor: STATUS_COLOR[status], color: STATUS_COLOR[status] }}>
      <Icon className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
      <span className="sr-only">{STATUS_LABEL[status]}</span>
    </span>
  );
}

function ScoreRing({ score, grade }: { score: number; grade: string }) {
  const R = 88;
  const C = 2 * Math.PI * R;
  const color = gradeColor(score);
  return (
    <div className="relative h-[200px] w-[200px] flex-none">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
        <circle
          cx="100" cy="100" r={R} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - score / 100)}
          className="nyx-ring"
          style={{ ["--c" as string]: C }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display font-semibold text-[4.5rem] leading-none tracking-[-0.05em]" style={{ color }}>{grade}</div>
        <div className="mt-1 text-[0.9375rem] tabular-nums nyx-muted">{score} / 100</div>
      </div>
    </div>
  );
}

function CategoryCard({ cat }: { cat: Category }) {
  const [open, setOpen] = useState(false);
  const color = gradeColor(cat.score);
  const bad = cat.checks.filter((c) => c.status !== "pass").length;
  return (
    <div className="border-t border-white/15">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center gap-5 py-5 text-left group">
        <div className="w-12 flex-none font-display font-semibold text-[1.75rem] leading-none tracking-[-0.04em]" style={{ color }}>{cat.grade}</div>
        <div className="min-w-0 flex-1">
          <div className="font-display font-semibold text-[1.25rem] tracking-[-0.025em] leading-tight">{cat.name}</div>
          <div className="mt-2 h-px bg-white/15 relative">
            <span className="absolute inset-y-0 left-0 h-px" style={{ width: `${cat.score}%`, background: color }} />
          </div>
          <div className="mt-2 text-[0.9375rem] text-white/75">
            {cat.score}/100 · {bad === 0 ? "all checks passed" : `${bad} to improve`}
          </div>
        </div>
        <ChevronDown className={`h-5 w-5 flex-none nyx-muted transition-transform duration-500 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className="nyx-disclose" data-open={open} inert={!open}>
        <div>
          <ul className="pb-4">
            {cat.checks.map((k) => (
              <li key={k.id} className="flex gap-4 border-t border-white/10 py-5">
                <StatusIcon status={k.status} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <div className="text-[1.0625rem] font-semibold leading-snug text-white">{k.name}</div>
                    <ResultPills status={k.status} impact={k.impact} />
                  </div>
                  <div className="mt-1.5 break-words text-[0.9375rem] leading-relaxed text-white/75">{k.detail}</div>
                  {k.status !== "pass" && k.tip && (
                    <div className="mt-3 rounded-xl bg-white/[0.05] px-4 py-3 text-[0.9375rem] leading-relaxed text-white/90">
                      <span className="font-bold text-[var(--orange)]">Fix: </span>
                      {k.tip}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function Report({ r, onReset }: { r: Result; onReset: () => void }) {
  const host = (() => { try { return new URL(r.url).host; } catch { return r.url; } })();
  const stats: { label: string; n: number; s: Status }[] = [
    { label: "Passed", n: r.summary.pass, s: "pass" },
    { label: "To improve", n: r.summary.warn, s: "warn" },
    { label: "Failing", n: r.summary.fail, s: "fail" },
  ];
  return (
    <div className="nyx-page">
      <div className="border border-white/15 p-6 md:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <ScoreRing score={r.score} grade={r.grade} />
        <div className="min-w-0 flex-1 text-center md:text-left">
          <div className="nyx-label nyx-muted">SEO report</div>
          <h2 className="mt-2 break-all font-display font-semibold text-[clamp(1.75rem,3vw,2.75rem)] tracking-[-0.04em] leading-[1]">{host}</h2>
          <p className="mt-3 nyx-lede nyx-muted max-w-xl">
            {r.score >= 85
              ? "Strong foundations. A few refinements will push you further ahead."
              : r.score >= 65
                ? "Solid start, but there are clear gaps costing you visibility."
                : "Significant issues are holding this site back in search, the good news is they're fixable."}
          </p>
          <dl className="mt-6 flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-3">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display font-semibold text-[2rem] leading-none tabular-nums" style={{ color: STATUS_COLOR[s.s] }}>{s.n}</dd>
                <dt className="mt-1 text-[0.9375rem] text-white/75">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {r.priorities.length > 0 && (
        <div className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h3 className="nyx-h3 text-[clamp(1.5rem,2.4vw,2.25rem)]">Fix these first.</h3>
            <span className="nyx-label hidden text-white/70 sm:block">Ranked by impact</span>
          </div>
          <ol className="mt-6 grid md:grid-cols-2 gap-x-8 border-t border-white/15">
            {r.priorities.map((p, i) => (
              <li key={p.id} className="py-6 flex gap-5 border-b border-white/10">
                <div className="font-display font-semibold text-[1.75rem] leading-none text-[var(--orange)] tabular-nums">{String(i + 1).padStart(2, "0")}</div>
                <div className="min-w-0">
                  <div className="font-display font-semibold text-[1.25rem] leading-tight tracking-[-0.02em] text-white">{p.name}</div>
                  <div className="mt-2.5"><ResultPills status={p.status} impact={p.impact} /></div>
                  <div className="mt-3 text-[0.9375rem] leading-relaxed text-white/75">
                    <span className="font-semibold text-white/90">{p.category}:</span> {p.detail}
                  </div>
                  <div className="mt-3 rounded-xl bg-white/[0.05] px-4 py-3 text-[1rem] leading-relaxed text-white/90">
                    <span className="font-bold text-[var(--orange)]">Fix: </span>
                    {p.tip}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      <h3 className="nyx-h3 text-[clamp(1.5rem,2.4vw,2.25rem)] mt-14">The full breakdown.</h3>
      {/* Two independent stacks, not one two-column grid: in a grid an opened card stretches its whole row
          and leaves a blank gap in the other column. First half left, second half right, so phones keep the order. */}
      <div className="mt-6 grid gap-x-8 lg:grid-cols-2 items-start">
        {[r.categories.slice(0, Math.ceil(r.categories.length / 2)), r.categories.slice(Math.ceil(r.categories.length / 2))].map((col, i) => (
          <div key={i}>
            {col.map((c) => (
              <CategoryCard key={c.name} cat={c} />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-14 surface-paper p-8 md:p-12">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] items-end">
          <div>
            <div className="nyx-label nyx-muted">Want these fixed for you?</div>
            <h3 className="mt-3 nyx-display-md max-w-[18ch]">Turn this report into rankings.</h3>
            <p className="mt-4 nyx-lede nyx-muted max-w-xl">Book a free 30-minute call. We'll walk through your audit and show you what to fix first.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:flex-col md:items-stretch">
            <Button variant="primary" size="xl" onClick={openBooking} className="border-black/15 bg-white hover:border-[var(--orange)] hover:bg-[var(--orange)]">
              Book a free strategy call <ArrowUpRight />
            </Button>
            <Button variant="outline" size="xl" onClick={onReset}>
              <RotateCcw /> Audit another site
            </Button>
          </div>
        </div>
      </div>
      <p className="mt-6 text-sm nyx-muted">
        Single-page automated audit of {host} · completed in {(r.durationMs / 1000).toFixed(1)}s. Automated checks are a starting point, not a substitute for a full manual review.
      </p>
    </div>
  );
}


/** Shared audit state machine used by the popup and the /seo-audit page. */
export function useSeoAudit(onDone?: () => void) {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!busy) return;
    setStep(0);
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 2600);
    return () => clearInterval(t);
  }, [busy]);

  async function run(e?: { preventDefault: () => void }) {
    e?.preventDefault();
    if (busy) return;
    setError("");
    if (!url.trim()) return setError("Enter your website address, like example.com");
    setBusy(true);
    setResult(null);
    track("seo_audit_started");
    try {
      const res = await fetch("/api/seo-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setResult(data as Result);
      track("seo_audit_finished", { score: (data as Result).score });
      onDone?.();
    } catch (err) {
      track("seo_audit_failed");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  const reset = () => { setResult(null); setUrl(""); setError(""); };
  return { url, setUrl, busy, step, error, result, run, reset };
}

export function AuditForm({ audit, autoFocus = false }: { audit: ReturnType<typeof useSeoAudit>; autoFocus?: boolean }) {
  const { url, setUrl, busy, error, run } = audit;
  const id = useId(); // the page form and the popup form can both be open at once
  return (
    <form onSubmit={run} noValidate>
      <div className="group/url flex flex-col sm:flex-row sm:items-stretch gap-3 sm:gap-0 sm:rounded-full sm:border sm:border-white/30 sm:p-1.5 sm:focus-within:border-[var(--orange)] transition-colors">
        <label htmlFor={id} className="sr-only">Website address</label>
        <input
          id={id}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          autoFocus={autoFocus}
          data-autofocus={autoFocus || undefined}
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          placeholder="yourwebsite.com"
          disabled={busy}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-w-0 flex-1 rounded-full border border-white/30 bg-transparent px-5 py-3.5 text-[1.375rem] text-foreground placeholder:text-foreground/40 outline-none transition-colors focus:border-[var(--orange)] sm:border-0 sm:py-2.5"
        />
        <Button type="submit" variant="primary" size="xl" disabled={busy} className="sm:border-0">
          {busy ? <><Loader2 className="animate-spin" aria-hidden="true" /> Analysing…</> : <>Run free audit <ArrowRight aria-hidden="true" /></>}
        </Button>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-4 font-medium" style={{ color: FAIL }}>
          {error}
        </p>
      )}
    </form>
  );
}

export function AuditProgress({ step }: { step: number }) {
  return (
    <div className="border border-white/15 p-6 md:p-10" role="status" aria-live="polite">
      <div className="nyx-label nyx-muted">Audit in progress</div>
      <div className="mt-4 h-px bg-white/15 relative">
        <span className="absolute inset-y-0 left-0 h-px bg-[var(--orange)] transition-[width] duration-1000 ease-[var(--ease-nyx)]" style={{ width: `${Math.min(94, 8 + step * 12)}%` }} />
      </div>
      <ul className="mt-6 space-y-2.5">
        {STEPS.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 text-[1.0625rem] transition-opacity duration-500 ${i > step ? "opacity-30" : "opacity-100"}`}>
            {i < step ? <Check className="h-4 w-4 nyx-muted" aria-hidden="true" /> : i === step ? <Loader2 className="h-4 w-4 animate-spin text-[var(--orange)]" aria-hidden="true" /> : <span className="h-4 w-4" />}
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
