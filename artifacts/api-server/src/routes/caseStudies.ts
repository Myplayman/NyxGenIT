import { Router, type IRouter, type Request, type Response } from "express";
import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REPORTS, findReport } from "../lib/caseStudyReports";
import { ACCESS_COOKIE, ACCESS_TTL_MS, accessSecret, cookieValue, parseLead, readPass, signPass, type LeadInput } from "../lib/caseStudyAccess";
import { createTransport, getFromAddress, getToAddress } from "../lib/mailer";
import { saveEnquiry } from "../lib/enquiries";
import { escapeHtml } from "../lib/escapeHtml";
import { rateLimiter } from "../lib/seoAudit";
import { logger } from "../lib/logger";

const router: IRouter = Router();
const unlockAllowed = rateLimiter(5, 10 * 60_000);
const SLUGS = REPORTS.map((r) => r.slug);
/** Same person, same report, within 10 minutes: unlock again without a second email. */
const recent = new Map<string, number>();

// The redesigned PDFs ship beside the server, never in the website's public folder.
const pdfDir = () =>
  path.resolve(path.dirname(fileURLToPath(import.meta.url)), process.env["CASE_STUDY_PDF_DIR"] ?? "../private/case-studies");
export const pdfName = (slug: string) => `nyxgen-${slug}-case-study.pdf`;

/** Protected answers: never cached by the CDN or the browser, never indexed. */
function privateHeaders(res: Response) {
  res.set("Cache-Control", "private, no-store, max-age=0");
  res.set("X-Robots-Tag", "noindex, nofollow");
  res.set("Vary", "Cookie");
}

function setPass(req: Request, res: Response, slugs: string[], lead: string, secret: string) {
  const exp = Date.now() + ACCESS_TTL_MS;
  const token = signPass({ s: slugs, e: exp, l: lead }, secret);
  const secure = req.secure || process.env["NODE_ENV"] === "production";
  res.append(
    "Set-Cookie",
    `${ACCESS_COOKIE}=${token}; Path=/api/case-studies; Max-Age=${ACCESS_TTL_MS / 1000}; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`,
  );
  return exp;
}

type Access = { ok: true; lead: string; exp: number } | { ok: false; status: number; error: "locked" | "expired" | "unavailable" | "not_found" };

function access(req: Request, slug: string): Access {
  if (!findReport(slug)) return { ok: false, status: 404, error: "not_found" };
  const secret = accessSecret();
  if (!secret) return { ok: false, status: 503, error: "unavailable" };
  const pass = readPass(cookieValue(req.get("cookie"), ACCESS_COOKIE), secret);
  if (!pass || !pass.s.includes(slug)) return { ok: false, status: 401, error: "locked" };
  if (pass.e < Date.now()) return { ok: false, status: 401, error: "expired" };
  return { ok: true, lead: pass.l, exp: pass.e };
}

async function recordLead(lead: LeadInput, reportName: string, leadId: string): Promise<boolean> {
  const lines: [string, string | undefined][] = [
    ["Case study", reportName],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Company", lead.company],
    ["Role", lead.role],
    ["Area of interest", lead.interest],
    ["Marketing emails", lead.marketing ? "Yes, opted in" : "No"],
    ["Unlocked from page", lead.page],
    ["Referrer", lead.referrer],
    ...Object.entries(lead.utm).map(([k, v]) => [k, v] as [string, string]),
    ["Lead id", leadId],
  ];
  const shown = lines.filter(([, v]) => v);
  const text = shown.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<!DOCTYPE html><html><body style="font-family:system-ui,sans-serif;color:#1a1814;max-width:600px;margin:0 auto;padding:24px">
<h2 style="margin:0 0 20px;font-size:20px;border-bottom:2px solid #e8552e;padding-bottom:12px">Case study unlocked: ${escapeHtml(reportName)}</h2>
<table style="width:100%;border-collapse:collapse">${shown
    .map(([k, v]) => `<tr><td style="padding:6px 0;width:150px;font-weight:600;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0">${escapeHtml(v!)}</td></tr>`)
    .join("")}</table></body></html>`;

  let emailed = false;
  for (let attempt = 1; attempt <= 2 && !emailed; attempt++) {
    try {
      await createTransport().sendMail({
        from: getFromAddress(),
        to: getToAddress(),
        replyTo: { name: lead.name, address: lead.email },
        subject: `[NyxGen IT] Case study lead: ${reportName}`,
        html,
        text,
      });
      emailed = true;
    } catch (err) {
      logger.error({ err, attempt, kind: "case_study_lead_email_error" }, "Failed to email case study lead");
      if (attempt === 1) await new Promise((r) => setTimeout(r, 800));
    }
  }
  const saved = await saveEnquiry({
    name: lead.name,
    email: lead.email,
    company: lead.company,
    phone: lead.phone,
    service: `Case study: ${reportName}`,
    message: text,
    emailed,
  });
  if (emailed || saved) return true;
  // shortcut: local development with no SMTP or CMS configured still unlocks, so the flow can be tested; never in production.
  const unconfigured = !process.env["SMTP_HOST"] && !(process.env["CMS_URL"] || process.env["VITE_CMS_URL"]);
  if (process.env["NODE_ENV"] !== "production" && unconfigured) {
    logger.warn({ kind: "case_study_lead_dev_only", leadId }, "Development: lead accepted without email or CMS");
    return true;
  }
  return false;
}

router.post("/case-studies/unlock", async (req, res) => {
  privateHeaders(res);
  const secret = accessSecret();
  if (!secret) {
    logger.error({ kind: "case_study_secret_missing" }, "CASE_STUDY_SECRET is not set: case studies cannot be unlocked");
    res.status(503).json({ error: "unavailable", detail: "Reports can't be unlocked right now. Please email us and we'll send it over." });
    return;
  }
  const parsed = parseLead(req.body, SLUGS);
  if ("error" in parsed) {
    if (parsed.spam) logger.warn({ kind: "case_study_spam" }, "Case study unlock refused as spam");
    res.status(400).json({ error: "invalid_submission", detail: parsed.error });
    return;
  }
  if (!unlockAllowed(req.ip ?? "unknown")) {
    res.status(429).json({ error: "rate_limited", detail: "Several reports were requested from here already. Please wait a few minutes." });
    return;
  }
  const { lead } = parsed;
  const report = findReport(lead.slug)!;
  const now = Date.now();
  for (const [k, t] of recent) if (now - t > 10 * 60_000) recent.delete(k);
  const key = `${lead.email}|${lead.slug}`;
  const leadId = randomUUID();

  if (!recent.has(key)) {
    const recorded = await recordLead(lead, report.name, leadId);
    if (!recorded) {
      res.status(503).json({ error: "submission_failed", detail: "We couldn't record your request just now, so the report is still locked. Please try again in a minute." });
      return;
    }
    recent.set(key, now);
  }
  // Keep reports this browser had already unlocked.
  const prev = readPass(cookieValue(req.get("cookie"), ACCESS_COOKIE), secret);
  const slugs = [...new Set([...(prev && prev.e > now ? prev.s : []), lead.slug])].filter((s) => SLUGS.includes(s));
  const expiresAt = setPass(req, res, slugs, leadId, secret);
  logger.info({ kind: "case_study_unlock", slug: lead.slug, leadId, marketing: lead.marketing, utm_source: lead.utm["utm_source"] }, "Case study unlocked");
  res.json({ ok: true, slug: lead.slug, expiresAt });
});

router.get("/case-studies/:slug/report", (req, res) => {
  privateHeaders(res);
  const a = access(req, req.params.slug);
  if (!a.ok) return void res.status(a.status).json({ error: a.error });
  res.json({ report: findReport(req.params.slug), expiresAt: a.exp });
});

router.get("/case-studies/:slug/pdf", (req, res) => {
  privateHeaders(res);
  const slug = req.params.slug;
  const a = access(req, slug);
  if (!a.ok) return void res.status(a.status).json({ error: a.error });
  const file = path.join(pdfDir(), pdfName(slug));
  if (!existsSync(file)) {
    logger.error({ kind: "case_study_pdf_missing", slug }, "Case study PDF missing on the server");
    return void res.status(404).json({ error: "pdf_missing" });
  }
  logger.info({ kind: "case_study_download", slug, leadId: a.lead }, "Case study PDF downloaded");
  res.set("Content-Type", "application/pdf");
  res.set("Content-Disposition", `attachment; filename="${pdfName(slug)}"`);
  res.sendFile(file, (err) => {
    if (err && !res.headersSent) res.status(500).json({ error: "download_failed" });
  });
});

export default router;
