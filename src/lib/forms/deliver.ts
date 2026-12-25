import { contact } from "@/data/site";
import type { FormKind, FormState } from "./types";

const labels: Record<FormKind, string> = {
  enquiry: "Enquiry",
  "professional-enrolment": "Professional application",
  "guardian-registration": "Young Learners registration (parent/guardian)",
};

const fallback = `We could not send your submission right now. Please email ${contact.email} or message us on WhatsApp on ${contact.phoneDisplay}.`;

/**
 * INTEGRATION POINT. Every validated submission passes through here.
 *
 * Sends an email to the academy through the Resend REST API when these environment
 * variables are set: RESEND_API_KEY, FORMS_TO_EMAIL, FORMS_FROM_EMAIL (a verified sender).
 * To use another provider or a database, replace the body of this function.
 *
 * Without configuration, development accepts the form without storing it, and production
 * returns an honest error with the direct contact details. Payloads are never logged.
 */
export async function deliver(kind: FormKind, payload: Record<string, unknown>): Promise<FormState> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.FORMS_TO_EMAIL;
  const from = process.env.FORMS_FROM_EMAIL;

  if (!key || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[forms] ${kind} accepted in development (${Object.keys(payload).length} fields, not sent)`);
      return { status: "success", message: "Thank you. Your submission has been received." };
    }
    return { status: "error", message: fallback };
  }

  const body = Object.entries(payload).map(([k, v]) => `${k}: ${String(v ?? "")}`).join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: typeof payload.email === "string" ? payload.email : undefined,
        subject: `[CDMIT website] ${labels[kind]}`,
        text: body,
      }),
    });
    if (!res.ok) return { status: "error", message: fallback };
    return { status: "success", message: "Thank you. Your submission has been received. We will be in touch." };
  } catch {
    return { status: "error", message: fallback };
  }
}
