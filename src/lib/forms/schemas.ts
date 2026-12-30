import { isPossiblePhoneNumber } from "libphonenumber-js";
import { z } from "zod";

/** Netlify form names. Make.com routes each submission to its spreadsheet by this name. */
export type FormName = "professional-application" | "general-enquiry" | "children-registration" | "cdmit-newsletter";

const text = (m: string) => z.string().trim().min(1, m).max(200);
/** International number from the phone field, for example "+234 704 395 5397". */
const phone = z
  .string()
  .trim()
  .min(1, "Enter a phone or WhatsApp number")
  .refine((v) => isPossiblePhoneNumber(v), "Enter a valid phone number for the selected country code");
const email = z.string().trim().email("Enter a valid email address");
const optionalText = z.string().trim().max(2000).optional();
/** Required tick box. Not optional: an unticked box is simply absent from the submission. */
const agree = (m: string) => z.string().refine((v) => v === "on", m);
const privacy = "Please confirm you agree to the privacy notice";

export const enquirySchema = z.object({
  name: text("Enter your name"),
  email,
  phone,
  topic: text("Choose a topic"),
  message: z.string().trim().min(1, "Enter a message").max(2000),
  consent: agree(privacy),
});

export const professionalSchema = z.object({
  name: text("Enter your full name"),
  email,
  phone,
  country: text("Enter your country"),
  programme: text("Choose a programme"),
  ageGroup: text("Choose your age range"),
  background: optionalText,
  consent: agree(privacy),
});

export const guardianSchema = z.object({
  guardianName: text("Enter the parent or guardian name"),
  relationship: text("Enter your relationship to the child"),
  email,
  phone,
  country: text("Enter your country"),
  childFirstName: text("Enter the child first name"),
  ageGroup: text("Choose an age group"),
  programme: text("Choose a programme"),
  isGuardian: agree("Registration must be completed by a parent or guardian"),
  consent: agree(privacy),
});

export const newsletterSchema = z.object({
  firstName: text("Enter your first name"),
  email,
  interests: optionalText,
  marketingConsent: agree("Please tick the box to receive CDMIT email updates"),
});

const schemas: Record<FormName, z.ZodObject<z.ZodRawShape>> = {
  "general-enquiry": enquirySchema,
  "professional-application": professionalSchema,
  "children-registration": guardianSchema,
  "cdmit-newsletter": newsletterSchema,
};

/**
 * Spreadsheets treat a cell that starts with = + - @ as a formula. A phone number such as "+234 704..."
 * therefore shows #ERROR!, and a malicious message such as "=HYPERLINK(...)" could run as a formula.
 * Every value is made safe before it leaves the website.
 */
const FORMULA_START = /^[=+\-@\t\r]/;
export const sheetSafe = (v: string) => (FORMULA_START.test(v) ? `'${v}` : v);

/** "+234 704 395 5397" becomes "(+234) 704 395 5397": same information, but never starts with "+". */
export const sheetPhone = (v: string) => {
  const m = v.match(/^\+(\d{1,3})\s+(.+)$/);
  return m ? `(+${m[1]}) ${m[2]}` : v;
};

export type Prepared =
  | { ok: true; payload: Record<string, string> }
  | { ok: false; errors: Record<string, string>; order: string[] };

/** Validates raw form values and returns the flat, spreadsheet-ready payload (checked boxes become "Yes"). */
export function prepare(form: FormName, raw: Record<string, string>): Prepared {
  const schema = schemas[form];
  // Browsers omit unticked boxes and unselected dropdowns entirely, so default every expected field to "".
  const values: Record<string, string> = {};
  for (const key of Object.keys(schema.shape)) values[key] = raw[key] ?? "";
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0] ?? "form")] ??= issue.message;
    return { ok: false, errors, order: Object.keys(schema.shape) };
  }
  const payload: Record<string, string> = {};
  for (const key of Object.keys(schema.shape)) {
    const v = (parsed.data as Record<string, unknown>)[key];
    const text = v === "on" ? "Yes" : typeof v === "string" ? v : "";
    payload[key] = sheetSafe(key === "phone" ? sheetPhone(text) : text);
  }
  return { ok: true, payload };
}
