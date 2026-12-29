"use client";

import { Loader2, TriangleAlert } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CountryCode } from "libphonenumber-js";
import { Button } from "@/components/ui/button";
import { ageGroups, professionalProgrammes, programmesFor, youngLearnerProgrammes } from "@/data/programmes";
import type { FormName } from "@/lib/forms/schemas";
import { useFormSubmission } from "@/lib/forms/use-form-submission";
import { scrollToCenter } from "@/lib/forms/ux";
import { CountryField, PhoneField } from "./country-phone";
import { SuccessDialog, SuccessTick } from "./success";
import { CheckField, Honeypot, RadioPills, SelectField, TextAreaField, TextField } from "./fields";

function Shell({ formName, submitLabel, children }: { formName: FormName; submitLabel: string;
  children: (e: Record<string, string>) => React.ReactNode }) {
  const { state, pending, onSubmit } = useFormSubmission(formName);
  const [dialogClosed, setDialogClosed] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const sendError = useRef<HTMLDivElement>(null);
  const fieldErrors = state.errors;

  // Bring the result into view. The visitor may be far below the top of the form.
  useEffect(() => {
    if (state.status === "success") scrollToCenter(panel.current);
    if (state.status === "error" && !fieldErrors) scrollToCenter(sendError.current);
  }, [state.status, fieldErrors]);

  if (state.status === "success") {
    return (
      <>
        <div ref={panel} role="status" tabIndex={-1} className="flex items-start gap-5 border border-navy-900 bg-white p-6 outline-none">
          <SuccessTick className="size-12 shrink-0" />
          <div>
            <p className="text-h3">Submission received</p>
            <p className="mt-2 text-ink-muted">{state.message}</p>
          </div>
        </div>
        {!dialogClosed && (
          <SuccessDialog message={state.message ?? ""} onClose={() => { setDialogClosed(true); panel.current?.focus({ preventScroll: true }); }} />
        )}
      </>
    );
  }
  return (
    <form onSubmit={onSubmit} noValidate aria-busy={pending} className="relative space-y-6">
      {fieldErrors && (
        <p role="alert" className="flex items-center gap-3 border border-red-700 bg-white p-4 text-sm font-medium text-red-700">
          <TriangleAlert aria-hidden className="size-5 shrink-0" />{state.message}
        </p>
      )}
      <Honeypot />
      {children(fieldErrors ?? {})}
      <div>
        <Button type="submit" size="lg" disabled={pending} className="min-w-48">
          {pending ? (<><Loader2 aria-hidden className="animate-spin motion-reduce:animate-none" />Sending</>) : submitLabel}
        </Button>
        <span role="status" className="sr-only">{pending ? "Sending your submission" : ""}</span>
      </div>
      {state.status === "error" && !fieldErrors && (
        <div ref={sendError} role="alert" className="flex gap-3 border border-red-700 bg-white p-4 text-sm font-medium text-red-700">
          <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          <p>{state.message}</p>
        </div>
      )}
    </form>
  );
}

const consentText = "I agree that CDMIT may use these details to respond to this request.";
const guardianConsentText = "I agree that CDMIT may use these details, including my child’s first name and age group, to process this registration and contact me about it.";

/** Adult age bands for the professional application. */
const professionalAgeGroups = ["18–24", "25–34", "35–44", "45 and above"];

export function EnquiryForm() {
  const iso: CountryCode | undefined = undefined; // the enquiry form has no country field, so the code stays on its default
  const sp = useSearchParams();
  const division = sp.get("division") === "young-learners" ? "young-learners" : "professional";
  const prog = programmesFor(division).find((p) => p.slug === sp.get("programme"));
  const intent = sp.get("intent");
  const message = prog
    ? intent === "fee" ? `I would like to request the programme fee for ${prog.name}.`
      : intent === "duration" ? `I would like to know the duration of ${prog.name}.`
      : `I would like to enquire about ${prog.name}.`
    : undefined;
  return (
    <Shell formName="general-enquiry" submitLabel="Send enquiry">
      {(e) => (
        <>
          <TextField label="Full name" name="name" required autoComplete="name" error={e.name} />
          <TextField label="Email" name="email" type="email" required autoComplete="email" error={e.email} />
          <PhoneField error={e.phone} suggestedIso={iso} />
          <SelectField label="Topic" name="topic" required error={e.topic}
            defaultValue={prog ? (division === "young-learners" ? "Young Learners" : "Professional Development") : undefined}
            options={[
              { value: "Professional Development", label: "Professional Development" },
              { value: "Young Learners", label: "Young Learners" },
              { value: "Something else", label: "Something else" },
            ]} />
          <TextAreaField label="Message" name="message" required error={e.message} defaultValue={message} />
          <CheckField name="consent" label={consentText} error={e.consent} />
        </>
      )}
    </Shell>
  );
}

export function ProfessionalEnrolForm() {
  const [iso, setIso] = useState<CountryCode>();
  const slug = useSearchParams().get("programme");
  const preselected = professionalProgrammes.find((p) => p.slug === slug)?.name;
  return (
    <Shell formName="professional-application" submitLabel="Submit application">
      {(e) => (
        <>
          <TextField label="Full name" name="name" required autoComplete="name" error={e.name} />
          <TextField label="Email" name="email" type="email" required autoComplete="email" error={e.email} />
          <PhoneField error={e.phone} suggestedIso={iso} />
          <CountryField error={e.country} onSelect={setIso} />
          <RadioPills legend="Age range" name="ageGroup" required error={e.ageGroup} options={professionalAgeGroups} />
          <SelectField label="Programme" name="programme" required error={e.programme} defaultValue={preselected}
            options={professionalProgrammes.map((p) => ({ value: p.name, label: p.name }))} />
          <TextAreaField label="Your background" name="background" rows={4}
            hint="Optional. Current role, study or experience." error={e.background} />
          <CheckField name="consent" label={consentText} error={e.consent} />
        </>
      )}
    </Shell>
  );
}

export function GuardianRegistrationForm() {
  const [iso, setIso] = useState<CountryCode>();
  const slug = useSearchParams().get("programme");
  const preselected = youngLearnerProgrammes.find((p) => p.slug === slug)?.name;
  return (
    <Shell formName="children-registration" submitLabel="Submit registration">
      {(e) => (
        <>
          <fieldset className="space-y-6">
            <legend className="text-h3 mb-4">Parent or guardian</legend>
            <TextField label="Full name" name="guardianName" required autoComplete="name" error={e.guardianName} />
            <TextField label="Relationship to the child" name="relationship" required error={e.relationship} />
            <TextField label="Email" name="email" type="email" required autoComplete="email" error={e.email} />
            <PhoneField error={e.phone} suggestedIso={iso} />
            <CountryField error={e.country} onSelect={setIso} />
          </fieldset>
          <fieldset className="space-y-6">
            <legend className="text-h3 mb-4">Child</legend>
            <TextField label="Child first name" name="childFirstName" required
              hint="First name only. We do not ask for photos or other personal details here." error={e.childFirstName} />
            <RadioPills legend="Age group" name="ageGroup" required error={e.ageGroup} options={ageGroups.map((a) => a.label)} />
            <SelectField label="Programme" name="programme" required error={e.programme} defaultValue={preselected}
              options={youngLearnerProgrammes.map((p) => ({ value: p.name, label: p.name }))} />
          </fieldset>
          <CheckField name="isGuardian" label="I am the parent or legal guardian of this child." error={e.isGuardian} />
          <CheckField name="consent" label={guardianConsentText} error={e.consent} />
        </>
      )}
    </Shell>
  );
}
