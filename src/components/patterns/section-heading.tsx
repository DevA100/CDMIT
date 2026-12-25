import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

/** Asymmetric heading: label and title on the left, supporting copy on the right at lg+. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
}) {
  return (
    <header className={cn("grid gap-6 lg:grid-cols-12 lg:gap-12", className)}>
      <div className="lg:col-span-7">
        {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
        <h2 id={id} className="text-h2">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-lead text-ink-muted lg:col-span-5 lg:self-end [.surface-navy_&]:text-navy-100">
          {description}
        </p>
      )}
    </header>
  );
}
