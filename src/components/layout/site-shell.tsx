import { WhatsAppButton } from "@/components/brand/whatsapp-button";
import { DivisionScope, type Division } from "./division-scope";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteShell({ division, enrolHref, children }: { division: Division; enrolHref: string; children: React.ReactNode }) {
  return (
    <DivisionScope division={division} className="flex min-h-screen flex-1 flex-col">
      <SiteHeader enrolHref={enrolHref} />
      <main id="main" className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppButton />
    </DivisionScope>
  );
}
