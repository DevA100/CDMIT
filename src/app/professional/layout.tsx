import { SiteShell } from "@/components/layout/site-shell";

export default function ProfessionalLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell division="professional" enrolHref="/professional/enrol">{children}</SiteShell>;
}
