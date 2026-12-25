export type FormKind = "enquiry" | "professional-enrolment" | "guardian-registration";

export interface FormState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
}

export const idleState: FormState = { status: "idle" };
