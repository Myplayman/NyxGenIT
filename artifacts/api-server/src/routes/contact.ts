import { Router, type IRouter } from "express";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";
import { createTransport, getFromAddress, getToAddress } from "../lib/mailer";
import { logger } from "../lib/logger";
import { saveEnquiry } from "../lib/enquiries";
import { escapeHtml } from "../lib/escapeHtml";
import { rateLimiter } from "../lib/seoAudit";

const router: IRouter = Router();
const contactAllowed = rateLimiter(3, 10 * 60_000);

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: "invalid_submission",
      detail: parsed.error.issues
        .map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`)
        .join("; "),
    });
    return;
  }

  if (!contactAllowed(req.ip ?? "unknown")) {
    res.status(429).json({
      error: "rate_limited",
      detail: "You've sent several messages already. Please wait a few minutes or email us directly.",
    });
    return;
  }

  const { name, email, company, phone, service, message } = parsed.data;
  const receivedAt = new Date();

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/></head>
<body style="font-family:system-ui,sans-serif;color:#0b0b0f;max-width:600px;margin:0 auto;padding:24px">
  <h2 style="margin:0 0 24px;font-size:20px;border-bottom:2px solid #ff671e;padding-bottom:12px">
    New Contact Inquiry — NyxGen IT
  </h2>
  <table style="width:100%;border-collapse:collapse">
    <tr><td style="padding:8px 0;width:120px;font-weight:600;vertical-align:top">Name</td><td style="padding:8px 0">${escapeHtml(name)}</td></tr>
    <tr><td style="padding:8px 0;font-weight:600;vertical-align:top">Email</td><td style="padding:8px 0"><a style="color:#b83c08" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
    <tr><td style="padding:8px 0;font-weight:600;vertical-align:top">Company</td><td style="padding:8px 0">${escapeHtml(company || "—")}</td></tr>
    <tr><td style="padding:8px 0;font-weight:600;vertical-align:top">Phone</td><td style="padding:8px 0">${escapeHtml(phone || "—")}</td></tr>
    <tr><td style="padding:8px 0;font-weight:600;vertical-align:top">Service</td><td style="padding:8px 0">${escapeHtml(service)}</td></tr>
    <tr><td style="padding:8px 0;font-weight:600;vertical-align:top;border-top:1px solid #cfcdc9;padding-top:16px">Message</td><td style="padding:8px 0;border-top:1px solid #cfcdc9;padding-top:16px;white-space:pre-wrap">${escapeHtml(message)}</td></tr>
  </table>
  <p style="margin:24px 0 0;font-size:12px;color:#5f5e5e">Received: ${receivedAt.toISOString()}</p>
</body>
</html>`;

  const text = [
    "New Contact Inquiry — NyxGen IT",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Company: ${company || "—"}`,
    `Phone:   ${phone || "—"}`,
    `Service: ${service}`,
    "",
    `Message:\n${message}`,
    "",
    `Received: ${receivedAt.toISOString()}`,
  ].join("\n");

  // Email the team (one retry for a passing hiccup), then save the enquiry in the CMS either way,
  // so an enquiry is only lost if both fail.
  let emailed = false;
  for (let attempt = 1; attempt <= 2 && !emailed; attempt++) {
    try {
      await createTransport().sendMail({
        from: getFromAddress(),
        to: getToAddress(),
        replyTo: { name, address: email }, // an object, so a crafted name can't add a second address
        subject: `[NyxGen IT] New Inquiry — ${service}`,
        html,
        text,
      });
      emailed = true;
    } catch (err) {
      logger.error(
        { err, attempt, kind: "contact_submission_error" }, // no email: visitors' addresses stay out of the logs
        "Failed to send contact form email",
      );
      if (attempt === 1) await new Promise((r) => setTimeout(r, 1000));
    }
  }
  const saved = await saveEnquiry({ name, email, company, phone, service, message, emailed });
  logger.info({ kind: "contact_submission", service, emailed, saved, receivedAt: receivedAt.toISOString() }, "Contact form handled");

  if (emailed || saved) {
    res.json(SubmitContactResponse.parse({ ok: true, receivedAt }));
  } else {
    res.status(503).json({
      error: "submission_failed",
      detail: "We couldn't send your inquiry right now. Please try again or email us directly.",
    });
  }
});

export default router;
