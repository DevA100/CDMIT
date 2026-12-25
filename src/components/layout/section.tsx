import { cn } from "@/lib/utils";
import { Container } from "./container";

type Tone = "paper" | "tint" | "navy";

const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  tint: "bg-tint text-ink",
  navy: "surface-navy",
};

export function Section({
  tone = "paper",
  className,
  containerClassName,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { tone?: Tone; containerClassName?: string }) {
  return (
    <section className={cn("py-16 md:py-24", tones[tone], className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
