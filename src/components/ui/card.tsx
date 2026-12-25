import { cn } from "@/lib/utils";

/** Hairline card. Radius comes from the active division theme. */
export function Card({
  className,
  interactive,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-white p-6",
        interactive &&
          "transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-navy-900 motion-reduce:hover:translate-y-0",
        className,
      )}
      {...props}
    />
  );
}
