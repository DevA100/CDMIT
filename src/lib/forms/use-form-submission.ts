"use client";

import { useRef, useState } from "react";
import { prepare, type FormName } from "./schemas";
import { errorMessage, newSubmissionId, submitToNetlify, successMessage } from "./submit";
import { idleState, type FormState } from "./types";

/**
 * Shared submit behaviour for every website form:
 * validate, block double submits, send to Netlify, and report success only when it was accepted.
 */
export function useFormSubmission(form: FormName, options: { onSuccess?: () => void } = {}) {
  const [state, setState] = useState<FormState>(idleState);
  const [pending, setPending] = useState(false);
  const locked = useRef(false);
  const submissionId = useRef<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (locked.current) return; // duplicate click or Enter key while a submission is in flight or done

    const fd = new FormData(e.currentTarget);
    const raw: Record<string, string> = {};
    for (const key of new Set(Array.from(fd.keys()))) raw[key] = fd.getAll(key).map(String).join(", ");

    if (raw["bot-field"]) {
      // Honeypot filled: a bot. Pretend success and send nothing.
      locked.current = true;
      setState({ status: "success", message: successMessage });
      return;
    }

    const result = prepare(form, raw);
    if (!result.ok) {
      setState({ status: "error", errors: result.errors, message: "Please check the highlighted fields." });
      return;
    }

    locked.current = true;
    setPending(true);
    submissionId.current ??= newSubmissionId();
    const accepted = await submitToNetlify(form, { ...result.payload, submission_id: submissionId.current });
    setPending(false);

    if (accepted) {
      setState({ status: "success", message: successMessage });
      options.onSuccess?.();
    } else {
      locked.current = false; // allow a retry; the same submission_id is reused
      setState({ status: "error", message: errorMessage });
    }
  }

  return { state, pending, onSubmit };
}
