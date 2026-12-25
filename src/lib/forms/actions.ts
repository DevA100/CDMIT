"use server";

import { z } from "zod";
import { deliver } from "./deliver";
import type { FormKind, FormState } from "./types";

const text = (m: string) => z.string().trim().min(1, m).max(200);
const email = z.string().trim().email("Enter a valid email address");
const optionalText = z.string().trim().max(2000).optional();
const agree = (m: string) => z.string().optional().refine((v) => v === "on", m);

async function run(kind: FormKind, schema: z.ZodType<Record<string, unknown>>, fd: FormData): Promise<FormState> {
  const raw = Object.fromEntries(fd.entries());
  if (raw.website) return { status: "success", message: "Thank you. Your submission has been received." }; // honeypot
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { status: "error", errors, message: "Please check the highlighted fields." };
  }
  return deliver(kind, parsed.data);
}

const enquirySchema = z.object({
  name: text("Enter your name"),
  email,
  topic: text("Choose a topic"),
  message: text("Enter a message").pipe(z.string().max(2000)),
  consent: agree("Please confirm you agree to the privacy notice"),
});

const professionalSchema = z.object({
  name: text("Enter your full name"),
  email,
  phone: text("Enter a phone or WhatsApp number"),
  country: text("Enter your country"),
  programme: text("Choose a programme"),
  background: optionalText,
  consent: agree("Please confirm you agree to the privacy notice"),
});

const guardianSchema = z.object({
  guardianName: text("Enter the parent or guardian name"),
  email,
  phone: text("Enter a phone or WhatsApp number"),
  relationship: text("Enter your relationship to the child"),
  country: text("Enter your country"),
  childFirstName: text("Enter the child first name"),
  ageGroup: text("Choose an age group"),
  programme: text("Choose a programme"),
  isGuardian: agree("Registration must be completed by a parent or guardian"),
  consent: agree("Please confirm you agree to the privacy notice"),
});

export async function submitEnquiry(_: FormState, fd: FormData) {
  return run("enquiry", enquirySchema, fd);
}
export async function submitProfessionalEnrolment(_: FormState, fd: FormData) {
  return run("professional-enrolment", professionalSchema, fd);
}
export async function submitGuardianRegistration(_: FormState, fd: FormData) {
  return run("guardian-registration", guardianSchema, fd);
}
