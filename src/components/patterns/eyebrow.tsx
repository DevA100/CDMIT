import { cn } from "@/lib/utils";

/** Small uppercase label with a gold marker. The marker is decorative. */
export function Eyebrow({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-eyebrow flex items-center gap-3", className)} {...props}>
      <span aria-hidden className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}
