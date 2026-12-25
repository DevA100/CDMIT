import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogue } from "@/components/catalogue/catalogue";
import { Container } from "@/components/layout/container";
import { ProgrammeGrid } from "@/components/programme/programme-card";
import { professionalProgrammes } from "@/data/programmes";

export const metadata: Metadata = {
  title: "Professional programmes",
  description: "Search and filter all Professional Development programmes at CDMIT.",
};

export default function ProfessionalCataloguePage() {
  return (
    <Container className="py-14 md:py-20">
      <p className="text-eyebrow mb-4 text-ink-muted">Professional Development</p>
      <h1 className="text-h1 mb-12">Programmes</h1>
      <Suspense fallback={<ProgrammeGrid programmes={professionalProgrammes} />}>
        <Catalogue programmes={professionalProgrammes} />
      </Suspense>
    </Container>
  );
}
