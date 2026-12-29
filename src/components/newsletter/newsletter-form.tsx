"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { CheckField, Honeypot, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { useFormSubmission } from "@/lib/forms/use-form-submission";
import { scrollToCenter } from "@/lib/forms/ux";
import { cn } from "@/lib/utils";

export const interests = [
  "Technology Careers and Job Opportunities",
  "Scholarships and Learning Opportunities",
  "AI and Emerging Technologies",
  "Software Engineering and Digital Skills",
  "Business and Entrepreneurship",
  "Children’s Technology Education",
];

function InterestPills({ uid }: { uid: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {interests.map((label, i) => (
        <li key={label}>
          <label htmlFor={`${uid}-i${i}`} className="cursor-pointer">
            <input id={`${uid}-i${i}`} type="checkbox" name="interests" value={label} className="peer sr-only" />
            <span className="block border border-ink/40 bg-white px-3 py-2 text-sm transition-colors hover:border-navy-900 peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
              {label}
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}

/** The newsletter form. Used in the popup and the footer. Submits to the "cdmit-newsletter" Netlify form only. */
export function NewsletterForm({ variant = "popup", onSuccess }: { variant?: "popup" | "footer"; onSuccess?: () => void }) {
  const uid = useId().replace(/:/g, "");
  const { state, pending, onSubmit } = useFormSubmission("cdmit-newsletter", { onSuccess });
  const success = useRef<HTMLDivElement>(null);

  // The footer form sits near the bottom of a long page: make sure the confirmation is on screen.
  useEffect(() => {
    if (state.status === "success" && variant === "footer") scrollToCenter(success.current);
  }, [state.status, variant]);

  if (state.status === "success") {
    return (
      <div ref={success} role="status" className="flex gap-4 border border-navy-900 bg-white p-6">
        <CheckCircle2 aria-hidden className="mt-1 size-7 shrink-0 text-navy-900" />
        <div>
          <p className="text-h3">You’re on the list!</p>
          <p className="mt-2 text-ink-muted">
            Your next opportunity could be one email away. Watch your inbox for updates from CDMIT.
          </p>
        </div>
      </div>
    );
  }

  const e = state.errors ?? {};
  return (
    <form onSubmit={onSubmit} noValidate aria-busy={pending} className="relative space-y-5">
      {state.status === "error" && (
        <p role="alert" className="border border-red-700 bg-white p-4 text-sm font-medium text-red-700">{state.message}</p>
      )}
      <Honeypot />
      <div className={cn("grid gap-5", variant === "footer" ? "md:grid-cols-2" : "sm:grid-cols-2")}>
        <TextField id={`${uid}-first`} label="First name" name="firstName" required autoComplete="given-name" error={e.firstName} />
        <TextField id={`${uid}-email`} label="Email address" name="email" type="email" required autoComplete="email" error={e.email} />
      </div>

      {variant === "footer" ? (
        <details className="group border border-ink/30 bg-white">
          <summary className="cursor-pointer list-none px-3 py-3 text-sm font-medium">
            Areas of interest (optional) <span aria-hidden className="float-right transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="px-3 pb-4"><InterestPills uid={uid} /></div>
        </details>
      ) : (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Areas of interest <span className="font-normal text-ink-muted">(optional)</span></legend>
          <InterestPills uid={uid} />
        </fieldset>
      )}

      <CheckField
        id={`${uid}-consent`}
        name="marketingConsent"
        error={e.marketingConsent}
        label={
          <>
            I agree to receive email updates and promotional information from CDMIT. I can unsubscribe at any time.{" "}
            <Link href="/privacy" className="font-medium text-link underline underline-offset-4 hover:text-link-hover">Privacy Policy</Link>
          </>
        }
      />
      <div>
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={pending}>
          {pending ? "Sending" : "GET MY OPPORTUNITY UPDATES"}
        </Button>
        <p className="mt-3 text-sm text-ink-muted">Free updates. Useful opportunities. Unsubscribe anytime.</p>
      </div>
    </form>
  );
}
