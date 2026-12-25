import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = { title: "Enrol" };

const paths = [
  { href: "/professional/enrol", title: "Professional Development", who: "For students, graduates, career switchers, professionals and entrepreneurs applying for themselves." },
  { href: "/young-learners/enrol", title: "Young Learners", who: "For parents and guardians registering a child aged 7–15." },
];

export default function EnrolPage() {
  return (
    <Container className="py-14 md:py-20">
      <h1 className="text-h1 mb-12">Enrol</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {paths.map((p) => (
          <Link key={p.href} href={p.href} className="group border border-ink bg-white p-8 hover:bg-navy-50">
            <p className="text-h2">{p.title}</p>
            <p className="mt-3 text-ink-muted">{p.who}</p>
            <span className="mt-8 inline-flex items-center gap-2 font-medium text-link">Continue <ArrowRight className="size-4" /></span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
