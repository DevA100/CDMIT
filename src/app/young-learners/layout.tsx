import { SiteShell } from "@/components/layout/site-shell";

export default function YoungLearnersLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell division="young-learners" enrolHref="/young-learners/enrol">{children}</SiteShell>;
}
