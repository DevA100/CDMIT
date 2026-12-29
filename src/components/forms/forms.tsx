"use client";

import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ageGroups, professionalProgrammes, programmesFor, youngLearnerProgrammes } from "@/data/programmes";
import type { FormName } from "@/lib/forms/schemas";
import { useFormSubmission } from "@/lib/forms/use-form-submission";
import { CheckField, Honeypot, SelectField, TextAreaField, TextField } from "./fields";

const SUCCESS_BOX = "border border-navy-900 bg-white p-6";

function Shell({ formName, submitLabel, children }: { formName: FormName; submitLabel: string;
  children: (e: Record<string, string>) => React.ReactNode }) {
  const { state, pending, onSubmit } = useFormSubmission(formName);
  if (state.status === "success") {
    return (
      <div role="status" className={SUCCESS_BOX}>
        <p className="text-h3">{state.message}</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} noValidate aria-busy={pending} className="relative space-y-6">
      {state.status === "error" && (
        <p role="alert" className="border border-red-700 bg-white p-4 text-sm font-medium text-red-700">
          {state.message}
        </p>
      )}
      <Honeypot />
      {children(state.errors ?? {})}
      <Button type="submit" size="lg" disabled={pending}>{pending ? "Sending" : submitLabel}</Button>
    </form>
  );
}

const consentText = "I agree that CDMIT may use these details to respond to this request.";
const guardianConsentText = "I agree that CDMIT may use these details, including my child’s first name and age group, to process this registration and contact me about it.";

/** Adult age bands for the professional application. */
const professionalAgeGroups = ["18–24", "25–34", "35–44", "45 and above"];

export function EnquiryForm() {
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
          <TextField label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel"
            hint="Include the country code." error={e.phone} />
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
  const slug = useSearchParams().get("programme");
  const preselected = professionalProgrammes.find((p) => p.slug === slug)?.name;
  return (
    <Shell formName="professional-application" submitLabel="Submit application">
      {(e) => (
        <>
          <TextField label="Full name" name="name" required autoComplete="name" error={e.name} />
          <TextField label="Email" name="email" type="email" required autoComplete="email" error={e.email} />
          <TextField label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel"
            hint="Include the country code." error={e.phone} />
          <TextField label="Country" name="country" required autoComplete="country-name" error={e.country} />
          <SelectField label="Age group" name="ageGroup" required error={e.ageGroup}
            options={professionalAgeGroups.map((a) => ({ value: a, label: a }))} />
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
            <TextField label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel"
              hint="Include the country code." error={e.phone} />
            <TextField label="Country" name="country" required autoComplete="country-name" error={e.country} />
          </fieldset>
          <fieldset className="space-y-6">
            <legend className="text-h3 mb-4">Child</legend>
            <TextField label="Child first name" name="childFirstName" required
              hint="First name only. We do not ask for photos or other personal details here." error={e.childFirstName} />
            <SelectField label="Age group" name="ageGroup" required error={e.ageGroup}
              options={ageGroups.map((a) => ({ value: a.label, label: a.label }))} />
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
