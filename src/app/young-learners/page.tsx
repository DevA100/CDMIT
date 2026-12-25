import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/icons";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProgrammeGrid } from "@/components/programme/programme-card";
import { Button } from "@/components/ui/button";
import { YlPlayground } from "@/components/young-learners/playground";
import { FloatingShapes } from "@/components/young-learners/shapes";
import { pathways, youngLearnerProgrammes } from "@/data/programmes";
import { contact, statements, whatsappUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Technology for Young Minds",
  description: "Technology education for children aged 7–15: Scratch coding, games, animation and digital storytelling. Registration is completed by a parent or guardian.",
};

export default function YoungLearnersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-tint pb-16 pt-12 md:pb-24 md:pt-20">
        <FloatingShapes className="opacity-40" />
        <Container className="relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-eyebrow">Young Learners · Ages 7–15</p>
            <h1 className="text-display mt-6">Technology for Young Minds</h1>
            <p className="text-h2 mt-4 text-ink-muted">Imagine. Create. Code.</p>
            <p className="text-lead mt-6 max-w-xl text-ink-muted">
              Give children the opportunity to explore technology, develop creative thinking and build their first games,
              animations and digital projects.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/young-learners/enrol">Register your child <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="secondary"><Link href="#programmes">Explore Children’s Programmes</Link></Button>
            </div>
            <p className="mt-6 font-medium">Registration is completed by a parent or guardian.</p>
          </div>
          <div className="lg:col-span-5"><YlPlayground /></div>
        </Container>
      </section>

      <Section aria-labelledby="pathways">
        <h2 id="pathways" className="text-h1 mb-10">Two learning pathways</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {pathways.map((p) => (
            <li key={p.id} className="rounded-card border-2 border-gold-500 bg-white p-8">
              <p className="text-eyebrow text-ink-muted">{p.ages}</p>
              <h3 className="text-h2 mt-4">{p.name}</h3>
              <p className="mt-4 text-lead text-ink-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="tint" id="programmes" aria-labelledby="programmes-h" className="scroll-mt-20">
        <h2 id="programmes-h" className="text-h1 mb-10">Children’s programmes</h2>
        <ProgrammeGrid programmes={youngLearnerProgrammes} />
      </Section>

      <Section aria-labelledby="parents">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="parents" className="text-h1 lg:col-span-5">For parents and guardians</h2>
          <ul className="space-y-6 text-lg lg:col-span-7">
            <li><span className="font-medium">Registration. </span>A parent or guardian completes every registration.</li>
            <li><span className="font-medium">Privacy. </span>Children’s information is never shown publicly on this website.</li>
            <li><span className="font-medium">Flexible learning. </span>{statements.delivery}</li>
            <li><span className="font-medium">Certificate. </span>{statements.certificate}</li>
            <li className="flex flex-wrap gap-3 pt-2">
              <Button asChild><Link href="/young-learners/enrol">Register your child</Link></Button>
              <Button asChild variant="secondary"><a href={whatsappUrl("Hello CDMIT, I am a parent and would like to ask about Young Learners.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Ask on WhatsApp</a></Button>
              <Button asChild variant="ghost"><a href={`mailto:${contact.email}`}>{contact.email}</a></Button>
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}
