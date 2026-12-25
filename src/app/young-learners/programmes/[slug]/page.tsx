import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammeDetail } from "@/components/programme/programme-detail";
import { getProgramme, youngLearnerProgrammes } from "@/data/programmes";

export function generateStaticParams() {
  return youngLearnerProgrammes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/young-learners/programmes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgramme("young-learners", slug);
  return p ? { title: `${p.name} for Young Learners` } : {};
}

export default async function YoungLearnerProgrammePage({ params }: PageProps<"/young-learners/programmes/[slug]">) {
  const { slug } = await params;
  const p = getProgramme("young-learners", slug);
  if (!p) notFound();
  return <ProgrammeDetail programme={p} />;
}
