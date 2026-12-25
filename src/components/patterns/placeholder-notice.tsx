import { cn } from "@/lib/utils";
import type { Editable } from "@/types/editable";

/** Renders an Editable<string>: the value when supplied, an obvious "To be confirmed" marker otherwise. */
export function EditableText({ field, className }: { field: Editable<string>; className?: string }) {
  if (field.status === "supplied") return <span className={className}>{field.value}</span>;
  return (
    <span
      className={cn("rounded-control border border-dashed border-current/40 px-2 py-0.5 text-sm opacity-80", className)}
      title={field.note}
    >
      To be confirmed{field.note ? ` · ${field.note}` : ""}
    </span>
  );
}
