import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProgrammeGrid } from "@/components/programme/programme-card";
import { Button } from "@/components/ui/button";
import { departments } from "@/data/departments";
import { professionalProgrammes } from "@/data/programmes";

export const metadata: Metadata = {
  title: "Professional Development",
  description: "Technology, digital business and professional development programmes for students, graduates, career switchers, professionals and entrepreneurs.",
};

export default function ProfessionalPage() {
  return (
    <>
      <section className="border-b border-line pb-16 pt-12 md:pb-24 md:pt-20">
        <Container>
          <h1 className="text-display max-w-5xl">Professional Development</h1>
          <p className="text-lead mt-6 max-w-2xl text-ink-muted">
            Build skills, advance your career and create opportunities. Programmes for university students, graduates,
            career switchers, working professionals and aspiring entrepreneurs.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/professional/programmes">Explore Professional Programmes <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="secondary"><Link href="/professional/enrol">Apply now</Link></Button>
          </div>
        </Container>
      </section>
      {departments.map((d, i) => (
        <Section key={d.id} tone={i % 2 ? "tint" : "paper"} aria-labelledby={d.id} className="py-14 md:py-20">
          <div className="mb-10 grid gap-3 border-b border-ink pb-6 lg:grid-cols-12 lg:gap-12">
            <h2 id={d.id} className="text-h2 lg:col-span-6">{d.name}</h2>
            <p className="text-ink-muted lg:col-span-6">{d.description}</p>
          </div>
          <ProgrammeGrid programmes={professionalProgrammes.filter((p) => p.departmentId === d.id)} />
        </Section>
      ))}
    </>
  );
}
