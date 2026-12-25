import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/icons";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { getDepartment } from "@/data/departments";
import { site, siteUrl, statements, whatsappUrl } from "@/data/site";
import type { Editable } from "@/types/editable";
import type { Programme } from "@/types/programme";
import { enquiryHref } from "./programme-card";

/** Renders only when the content has been confirmed; unconfirmed fields are hidden. */
function Block<T>({ id, title, field, render }: { id: string; title: string; field: Editable<T>; render: (v: T) => React.ReactNode }) {
  if (field.status !== "supplied") return null;
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-ink pt-8">
      <h2 id={`${id}-h`} className="text-h2 mb-6">{title}</h2>
      {render(field.value)}
    </section>
  );
}

const List = ({ items, cols }: { items: string[]; cols?: boolean }) => (
  <ul className={cols ? "grid gap-x-8 gap-y-2 sm:grid-cols-2" : "space-y-2"}>
    {items.map((i) => (
      <li key={i} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-accent" />{i}</li>
    ))}
  </ul>
);

const riskCopy: Record<string, string> = {
  "forex-training":
    "This programme is educational and uses simulated practice. It is not financial advice and does not promise profits or guaranteed returns. Forex trading carries a significant risk of loss.",
  "blockchain-and-cryptocurrency-training":
    "This programme is educational and includes risk and security awareness. It is not financial advice and does not promise profits or guaranteed returns. Digital assets carry a significant risk of loss.",
};

export function ProgrammeDetail({ programme: p }: { programme: Programme }) {
  const professional = p.division === "professional";
  const base = professional ? "/professional" : "/young-learners";
  const dept = p.departmentId ? getDepartment(p.departmentId)?.name : "Young Learners";
  const enrol = `${base}/enrol?programme=${p.slug}`;
  const enrolLabel = professional ? "Enrol now" : "Register your child";
  const feeSupplied = p.tuition.status === "supplied";

  const facts: [string, React.ReactNode][] = [];
  if (p.level.status === "supplied") facts.push(["Level", p.level.value.join(", ")]);
  facts.push([
    "Duration",
    p.duration.status === "supplied" ? p.duration.value.label : (
      <Link className="text-link underline-offset-4 hover:underline" href={enquiryHref(p, "duration")}>Enquire about programme duration</Link>
    ),
  ]);
  facts.push(["Delivery", statements.deliveryShort]);
  facts.push(["Certificate", "CDMIT Certificate of Completion"]);
  if (feeSupplied) facts.push(["Tuition", p.tuition.status === "supplied" ? p.tuition.value : ""]);

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.name,
    ...(p.summary.status === "supplied" ? { description: p.summary.value } : {}),
    url: `${siteUrl}${base}${professional ? "/programmes" : "/programmes"}/${p.slug}`,
    provider: { "@type": "EducationalOrganization", "@id": `${siteUrl}/#organization`, name: site.name, legalName: site.legalName },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseLd) }} />
      <div className="border-b border-line bg-tint">
        <Container className="py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
            <Link href={base} className="hover:text-link">{professional ? "Professional Development" : "Young Learners"}</Link>
            {professional && <> / <Link href={`${base}/programmes`} className="hover:text-link">Programmes</Link></>}
          </nav>
          <p className="text-eyebrow mt-8">{dept}</p>
          <h1 className="text-h1 mt-4 max-w-4xl">{p.name}</h1>
          {p.summary.status === "supplied" && <p className="text-lead mt-5 max-w-2xl text-ink-muted">{p.summary.value}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href={enrol}>{enrolLabel}</Link></Button>
            {!feeSupplied && <Button asChild size="lg" variant="secondary"><Link href={enquiryHref(p, "fee")}>Request Programme Fee</Link></Button>}
          </div>
        </Container>
      </div>

      <Container className="grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <div className="space-y-14 lg:col-span-8">
          {p.regulatedFinance && (
            <aside role="note" className="flex gap-4 border border-ink bg-white p-5">
              <ShieldAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
              <p className="text-sm">{riskCopy[p.slug]}</p>
            </aside>
          )}
          <Block id="audience" title="Who the programme is for" field={p.audience} render={(v) => <List items={v} />} />
          <Block id="learn" title="What you will learn" field={p.topics} render={(v) => <List items={v} cols />} />
          <Block id="outcomes" title={p.outcomes.status === "supplied" && p.outcomes.value.length === 1 ? "Learning outcome" : "Learning outcomes"} field={p.outcomes} render={(v) => <List items={v} />} />
          <Block id="projects" title="Practical projects" field={p.projects} render={(v) => <List items={v} />} />
          <Block id="curriculum" title="Curriculum" field={p.curriculum} render={(mods) => (
            <div className="divide-y divide-line border-y border-line">
              {mods.map((m) => (
                <details key={m.title} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                    {m.title}<span aria-hidden className="text-xl transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="pt-4"><List items={m.topics} /></div>
                </details>
              ))}
            </div>
          )} />
          <Block id="instructor" title="Instructor" field={p.instructor} render={(v) => (
            <div><p className="font-medium">{v.name}</p><p className="mt-2 text-ink-muted">{v.bio}</p></div>
          )} />

          <section aria-labelledby="after-h" className="scroll-mt-28 border-t border-ink pt-8">
            <h2 id="after-h" className="text-h2 mb-6">Certificate and practical experience</h2>
            <div className="space-y-4 text-lg">
              <p>{statements.certificate}</p>
              <p>{statements.practicalExperience}</p>
            </div>
          </section>

          <section aria-labelledby="delivery-h" className="scroll-mt-28 border-t border-ink pt-8">
            <h2 id="delivery-h" className="text-h2 mb-6">Flexible learning</h2>
            <p className="text-lg">{statements.delivery}</p>
          </section>

          <section aria-labelledby="fee-h" className="scroll-mt-28 border-t border-ink pt-8">
            <h2 id="fee-h" className="text-h2 mb-6">Tuition</h2>
            {p.tuition.status === "supplied" ? (
              <div className="space-y-3"><p className="text-h3">{p.tuition.value}</p>{p.payment.status === "supplied" && <p>{p.payment.value}</p>}</div>
            ) : (
              <>
                <p className="text-lg">Tuition is set for each programme. Contact us for the current fee.</p>
                <Button asChild className="mt-6"><Link href={enquiryHref(p, "fee")}>Request Programme Fee</Link></Button>
              </>
            )}
          </section>

          <Block id="faqs" title="Frequently asked questions" field={p.faqs} render={(v) => (
            <div className="divide-y divide-line border-y border-line">
              {v.map((f) => (
                <details key={f.question} className="py-4"><summary className="cursor-pointer font-medium">{f.question}</summary><p className="pt-3 text-ink-muted">{f.answer}</p></details>
              ))}
            </div>
          )} />
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-6 border border-ink bg-white p-6 lg:sticky lg:top-28">
            <dl className="space-y-4 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-ink-muted">{k}</dt><dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <Button asChild size="lg" className="w-full"><Link href={enrol}>{enrolLabel}</Link></Button>
            {!feeSupplied && <Button asChild variant="secondary" className="w-full"><Link href={enquiryHref(p, "fee")}>Request Programme Fee</Link></Button>}
            <Button asChild variant="ghost" className="w-full">
              <a href={whatsappUrl(`Hello CDMIT, I would like to ask about ${p.name}.`)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-4" /> Ask on WhatsApp
              </a>
            </Button>
          </div>
        </aside>
      </Container>
    </>
  );
}
