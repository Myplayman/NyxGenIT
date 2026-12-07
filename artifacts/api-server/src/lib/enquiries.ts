import { logger } from "./logger";

export interface Enquiry {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  message: string;
  emailed: boolean;
}

/**
 * Saves an enquiry in the CMS (Enquiries list) so it is never lost, even when the email fails.
 * Needs CMS_URL (or VITE_CMS_URL) and ENQUIRY_KEY, the same key the CMS has. Returns false when not saved.
 */
export async function saveEnquiry(e: Enquiry): Promise<boolean> {
  const cms = process.env["CMS_URL"] ?? process.env["VITE_CMS_URL"];
  const key = process.env["ENQUIRY_KEY"];
  if (!cms || !key) {
    logger.warn({ kind: "enquiry_store_unconfigured" }, "CMS_URL or ENQUIRY_KEY missing: enquiry not saved in the CMS");
    return false;
  }
  try {
    const res = await fetch(`${cms.replace(/\/$/, "")}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-enquiry-key": key },
      body: JSON.stringify(e),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return true;
    logger.error({ kind: "enquiry_store_failed", status: res.status }, "CMS refused the enquiry");
  } catch (err) {
    logger.error({ err, kind: "enquiry_store_failed" }, "Could not reach the CMS to save the enquiry");
  }
  return false;
}
