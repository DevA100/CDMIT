import type { DepartmentId } from "@/data/departments";
import type { Editable } from "./editable";

export type DivisionSlug = "professional" | "young-learners";
export type Level = "Beginner" | "Intermediate" | "Advanced";
export type DeliveryFormat = "Live online" | "Blended" | "Self-paced";

export interface CurriculumModule {
  title: string;
  topics: string[];
}
export interface Faq {
  question: string;
  answer: string;
}

/** Every field below the identity block is Editable: it stays a visible placeholder until supplied. */
export interface Programme {
  slug: string;
  name: string;
  division: DivisionSlug;
  departmentId?: DepartmentId;
  /** Forex / cryptocurrency: shows the risk disclosure. */
  regulatedFinance?: boolean;
  summary: Editable<string>;
  skillAreas: Editable<string[]>;
  /** What learners will learn: the subjects covered. */
  topics: Editable<string[]>;
  level: Editable<Level[]>;
  duration: Editable<{ label: string; weeks: number }>;
  format: Editable<DeliveryFormat[]>;
  overview: Editable<string>;
  audience: Editable<string[]>;
  prerequisites: Editable<string[]>;
  outcomes: Editable<string[]>;
  curriculum: Editable<CurriculumModule[]>;
  tools: Editable<string[]>;
  projects: Editable<string[]>;
  instructor: Editable<{ name: string; bio: string }>;
  tuition: Editable<string>;
  payment: Editable<string>;
  faqs: Editable<Faq[]>;
}
