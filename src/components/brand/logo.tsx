import Image from "next/image";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

/**
 * Official CDMIT logo (includes the "Learn. Build. Lead." tagline).
 * The supplied file is a raster on white; multiply-blending lets it sit on off-white.
 * It must NOT be placed on navy. A reversed SVG is required for dark surfaces.
 */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/cdmit-logo.png"
      alt={`${site.name} — ${site.tagline}`}
      width={1176}
      height={403}
      priority={priority}
      className={cn("h-auto w-40 mix-blend-multiply", className)}
    />
  );
}
