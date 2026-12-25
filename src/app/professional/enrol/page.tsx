import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfessionalEnrolForm } from "@/components/forms/forms";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = { title: "Apply: Professional Development" };

export default function ProfessionalEnrolPage() {
  return (
    <Container className="max-w-3xl py-14 md:py-20">
      <h1 className="text-h1 mb-10">Apply</h1>
      <Suspense><ProfessionalEnrolForm /></Suspense>
    </Container>
  );
}
