import { cn } from "@/lib/utils";

/** Decorative floating geometry. Hidden from assistive tech; motion stops under reduced-motion. */
export function FloatingShapes({ className }: { className?: string }) {
  const shape = "absolute yl-float";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <span className={cn(shape, "left-[8%] top-[12%] size-8 rounded-full bg-gold-500")} style={{ "--d": "6s" } as React.CSSProperties} />
      <span className={cn(shape, "right-[12%] top-[18%] size-10 rotate-12 bg-[var(--yl-coral)]")} style={{ "--r": "12deg", "--d": "8s" } as React.CSSProperties} />
      <span className={cn(shape, "bottom-[16%] left-[18%] size-9 bg-[var(--yl-teal)]")} style={{ clipPath: "polygon(50% 0, 100% 100%, 0 100%)", "--d": "7s" } as React.CSSProperties} />
      <span className={cn(shape, "bottom-[22%] right-[10%] size-12 rounded-full border-[6px] border-[#3457d5]")} style={{ "--d": "9s" } as React.CSSProperties} />
      <span className={cn(shape, "right-[34%] top-[8%] size-4 rotate-45 bg-navy-900")} style={{ "--r": "45deg", "--d": "5.5s" } as React.CSSProperties} />
    </div>
  );
}

/** Static Scratch-style stack of code blocks used as decoration. */
export function CodeStack({ className }: { className?: string }) {
  const block = "rounded-md px-3 py-2 text-sm font-medium shadow-sm";
  return (
    <div aria-hidden className={cn("w-44 space-y-1 select-none", className)}>
      <div className={cn(block, "rounded-t-2xl bg-gold-500 text-navy-900")}>when ▶ clicked</div>
      <div className={cn(block, "bg-[#3457d5] text-white")}>repeat 10</div>
      <div className={cn(block, "ml-4 bg-[#0f766e] text-white")}>move 10 steps</div>
      <div className={cn(block, "ml-4 bg-[#c2410c] text-white")}>change score by 1</div>
    </div>
  );
}
