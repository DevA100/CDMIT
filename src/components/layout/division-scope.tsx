import { cn } from "@/lib/utils";

export type Division = "institution" | "professional" | "young-learners";

/** Applies a division theme (CSS variables) to everything inside it. */
export function DivisionScope({
  division,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { division: Division }) {
  return <div data-division={division} className={cn(className)} {...props} />;
}
