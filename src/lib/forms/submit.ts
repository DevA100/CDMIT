import { contact } from "@/data/site";
import type { FormName } from "./schemas";

/**
 * Netlify Forms reads the static skeleton at /public/__forms.html at deploy time, then accepts
 * POSTs to that same path. Nothing secret is involved: no webhook URL, key or credential lives
 * in the website. The Make.com webhook is configured inside Netlify, not here.
 */
const ENDPOINT = "/__forms.html";

export const successMessage = "Thank you. Your submission has been received. We will be in touch.";
export const errorMessage = `We could not send your submission right now. Please email ${contact.email} or message us on WhatsApp on ${contact.phoneDisplay}.`;

/** Resolves true only when Netlify has accepted the submission. */
export async function submitToNetlify(form: FormName, values: Record<string, string>): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    // Netlify Forms does not exist on a local dev server. Simulated for local testing only.
    await new Promise((r) => setTimeout(r, 700));
    console.info(`[forms] ${form}: simulated locally, not sent to Netlify`);
    return true;
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": form, ...values }).toString(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** One id per form instance. Retries reuse it, so Make.com can drop duplicates. */
export function newSubmissionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
