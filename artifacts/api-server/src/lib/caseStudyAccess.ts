import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Signed access pass for unlocked case studies, kept in an HttpOnly cookie scoped to /api/case-studies.
 * The payload lists the unlocked slugs, an expiry and the lead id (so downloads can be tied to the lead
 * in the logs without logging personal details). Tampering breaks the HMAC; nothing in the browser can
 * mint or extend a pass.
 */
export const ACCESS_COOKIE = "nyx_cs";
export const ACCESS_TTL_MS = 24 * 60 * 60_000;

export interface AccessPass {
  /** Unlocked slugs. */
  s: string[];
  /** Expiry, ms since epoch. */
  e: number;
  /** Lead id of the latest unlock. */
  l: string;
}

let devSecret: string | undefined;

/** CASE_STUDY_SECRET (32+ chars), else derived from SMTP_PASS / ENQUIRY_KEY. Production with neither returns null: the gate stays shut. */
export function accessSecret(env = process.env): string | null {
  const s = env["CASE_STUDY_SECRET"];
  if (s && s.length >= 32) return s;
  // No own secret: derive one from the contact form's existing server keys (hashed, so they never leave the server).
  const keys = [env["SMTP_PASS"], env["ENQUIRY_KEY"]].filter(Boolean).join("|");
  if (keys.length >= 12) return createHash("sha256").update(`nyx-case-studies|${keys}`).digest("hex");
  if (env["NODE_ENV"] === "production") return null;
  // shortcut: a per-process secret in development only; passes don't survive a restart, which is fine locally.
  return (devSecret ??= randomBytes(32).toString("hex"));
}

const mac = (data: string, secret: string) => createHmac("sha256", secret).update(data).digest("base64url");

export function signPass(pass: AccessPass, secret: string): string {
  const data = Buffer.from(JSON.stringify(pass)).toString("base64url");
  return `${data}.${mac(data, secret)}`;
}

/** The pass when the signature holds, or null. Expiry is the caller's check, so it can tell "expired" from "locked". */
export function readPass(token: string | undefined, secret: string): AccessPass | null {
  if (!token || token.length > 4096) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const want = Buffer.from(mac(data, secret));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const p = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as AccessPass;
    if (!Array.isArray(p.s) || typeof p.e !== "number" || typeof p.l !== "string") return null;
    return p;
  } catch {
    return null;
  }
}

/** One cookie's value from a Cookie header. */
export function cookieValue(header: string | undefined, name: string): string | undefined {
  for (const part of (header ?? "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return undefined;
}

export type LeadInput = {
  slug: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  interest?: string;
  marketing: boolean;
  page?: string;
  referrer?: string;
  utm: Record<string, string>;
};

export const INTERESTS = ["Google Ads / PPC", "SEO", "Social media marketing", "Web & software", "CRM & automation", "White-label partnership", "Other"];
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;

/**
 * Validates the unlock form. Returns the clean lead or the first problem, worded for the visitor.
 * Spam checks: a hidden field people never fill (`website`) and a form opened at least 2.5 s before sending.
 */
export function parseLead(body: unknown, slugs: string[]): { lead: LeadInput } | { error: string; spam?: true } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const str = (k: string, max: number) => (typeof b[k] === "string" ? (b[k] as string).trim().slice(0, max + 1) : "");
  if (str("website", 200)) return { error: "Submission refused.", spam: true };
  if (typeof b["elapsed"] !== "number" || b["elapsed"] < 2500) return { error: "That was quick. Please check the form and send it again.", spam: true };

  const slug = str("slug", 80);
  if (!slugs.includes(slug)) return { error: "Unknown case study." };
  const name = str("name", 100);
  if (name.length < 2 || name.length > 100) return { error: "Please enter your full name." };
  const email = str("email", 254).toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return { error: "Please enter a valid email address." };
  const phone = str("phone", 24);
  if (phone && !/^\+?[\d\s-]{6,22}$/.test(phone)) return { error: "Please enter a phone number with digits only." };
  const company = str("company", 120);
  const role = str("role", 80);
  if (company.length > 120 || role.length > 80) return { error: "Please shorten company or role." };
  const interest = str("interest", 60);
  if (interest && !INTERESTS.includes(interest)) return { error: "Please pick an area of interest from the list." };

  const utmSrc = (b["utm"] && typeof b["utm"] === "object" ? b["utm"] : {}) as Record<string, unknown>;
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) if (typeof utmSrc[k] === "string" && utmSrc[k]) utm[k] = (utmSrc[k] as string).slice(0, 120);

  return {
    lead: {
      slug,
      name,
      email,
      marketing: b["marketing"] === true,
      utm,
      ...(phone && { phone }),
      ...(company && { company }),
      ...(role && { role }),
      ...(interest && { interest }),
      ...(str("page", 300) && { page: str("page", 300).slice(0, 300) }),
      ...(str("referrer", 500) && { referrer: str("referrer", 500).slice(0, 500) }),
    },
  };
}
