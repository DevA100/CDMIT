import type { Metadata } from "next";
import { Suspense } from "react";
import { GuardianRegistrationForm } from "@/components/forms/forms";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = { title: "Register your child" };

export default function YoungLearnersEnrolPage() {
  return (
    <Container className="max-w-3xl py-14 md:py-20">
      <h1 className="text-h1">Register your child</h1>
      <p className="mb-10 mt-4 text-ink-muted">Registration must be completed by a parent or legal guardian.</p>
      <Suspense><GuardianRegistrationForm /></Suspense>
    </Container>
  );
}
