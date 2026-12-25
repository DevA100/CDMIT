import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammeDetail } from "@/components/programme/programme-detail";
import { getProgramme, professionalProgrammes } from "@/data/programmes";

export function generateStaticParams() {
  return professionalProgrammes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/professional/programmes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgramme("professional", slug);
  return p ? { title: p.name, description: p.summary.status === "supplied" ? p.summary.value : `${p.name} at CDMIT.` } : {};
}

export default async function ProgrammePage({ params }: PageProps<"/professional/programmes/[slug]">) {
  const { slug } = await params;
  const p = getProgramme("professional", slug);
  if (!p) notFound();
  return <ProgrammeDetail programme={p} />;
}
