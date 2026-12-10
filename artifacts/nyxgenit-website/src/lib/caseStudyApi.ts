/** Browser side of the case study gate. The server decides access; nothing here can unlock a report. */
export interface ReportKpi { label: string; value: string; change?: string; good?: boolean }
export interface ReportChart { title: string; bars: { label: string; value: number; display: string }[]; note: string }
export interface ReportTable { title: string; columns: string[]; rows: string[][]; note?: string }
export interface Report {
  slug: string; name: string; period: string; comparison: string; market: string; channel: string;
  summary: string[]; context: string; kpis: ReportKpi[]; tables: ReportTable[]; charts: ReportChart[];
  findings: { title: string; body: string }[]; nextSteps: string[]; notes: string[];
}

export type ReportState = { status: "unlocked"; report: Report } | { status: "locked" | "expired" | "error" };

/** Custom analytics events (Plausible). Never carries personal details. */
export const track = (event: string, slug: string) => window.plausible?.(event, { props: { case_study: slug } });

export async function fetchReport(slug: string): Promise<ReportState> {
  try {
    const res = await fetch(`/api/case-studies/${slug}/report`, { credentials: "same-origin", cache: "no-store" });
    if (res.ok) return { status: "unlocked", report: (await res.json()).report };
    const body = await res.json().catch(() => ({}));
    return { status: body.error === "expired" ? "expired" : res.status === 401 ? "locked" : "error" };
  } catch {
    return { status: "error" };
  }
}

/** First-touch campaign parameters, kept for the session so the lead carries its source. */
export function utmParams(): Record<string, string> {
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
  try {
    const saved = JSON.parse(sessionStorage.getItem("nyx-utm") || "null");
    if (saved) return saved;
    const q = new URLSearchParams(window.location.search);
    const found = Object.fromEntries(keys.filter((k) => q.get(k)).map((k) => [k, q.get(k)!.slice(0, 120)]));
    sessionStorage.setItem("nyx-utm", JSON.stringify(found));
    return found;
  } catch {
    return {};
  }
}

export async function unlock(body: Record<string, unknown>): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const res = await fetch("/api/case-studies/unlock", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify(body) });
    if (res.ok) return { ok: true };
    const b = await res.json().catch(() => ({}));
    return { ok: false, message: b.detail || "Something went wrong. Please try again." };
  } catch {
    return { ok: false, message: "We couldn't reach our server. Check your connection and try again." };
  }
}

/** Downloads the PDF through the gate. Returns an error message, or null on success. */
export async function downloadPdf(slug: string, file: string): Promise<string | null> {
  try {
    const res = await fetch(`/api/case-studies/${slug}/pdf`, { credentials: "same-origin", cache: "no-store" });
    if (res.status === 401) return "Your access has expired. Unlock the report again to download it.";
    if (!res.ok) return "The download failed. Please try again.";
    const url = URL.createObjectURL(await res.blob());
    const a = Object.assign(document.createElement("a"), { href: url, download: file });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    track("Case study PDF download", slug);
    return null;
  } catch {
    return "The download failed. Check your connection and try again.";
  }
}
