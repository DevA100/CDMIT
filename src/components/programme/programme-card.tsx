import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getDepartment } from "@/data/departments";
import { statements } from "@/data/site";
import type { Programme } from "@/types/programme";

export const programmeHref = (p: Programme) =>
  p.division === "professional" ? `/professional/programmes/${p.slug}` : `/young-learners/programmes/${p.slug}`;

export const enquiryHref = (p: Programme, intent: "fee" | "duration" | "general" = "general") =>
  `/contact?division=${p.division}&programme=${p.slug}&intent=${intent}`;

/** Confirmed fields only. Anything unconfirmed is simply not shown on cards. */
export function ProgrammeCard({ programme: p }: { programme: Programme }) {
  const dept = p.departmentId ? getDepartment(p.departmentId)?.name : "Young Learners";
  const facts: string[] = [];
  if (p.level.status === "supplied") facts.push(p.level.value.join(", "));
  if (p.duration.status === "supplied") facts.push(p.duration.value.label);
  facts.push(statements.deliveryShort);
  if (p.tuition.status === "supplied") facts.push(p.tuition.value);

  return (
    <Card interactive className="flex h-full flex-col p-0">
      <div className="flex flex-1 flex-col p-6">
        <Badge className="self-start">{dept}</Badge>
        <h3 className="text-h3 mt-4">{p.name}</h3>
        <p className="mt-3 text-ink-muted">
          {p.summary.status === "supplied" ? p.summary.value : "Programme details are available on enquiry."}
        </p>
        <ul className="mt-6 space-y-1.5 text-sm text-ink-muted">
          {facts.map((f) => (
            <li key={f} className="flex gap-2"><span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-accent" />{f}</li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line p-4">
        <Button asChild variant="link" className="w-full justify-between px-2">
          <Link href={programmeHref(p)} aria-label={`View programme: ${p.name}`}>
            View programme <ArrowRight />
          </Link>
        </Button>
      </div>
    </Card>
  );
}

export function ProgrammeGrid({ programmes }: { programmes: Programme[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {programmes.map((p) => (
        <li key={p.slug}><ProgrammeCard programme={p} /></li>
      ))}
    </ul>
  );
}
