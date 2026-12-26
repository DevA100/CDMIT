import Link from "next/link";
import { ArrowDown, ArrowRight, Award, Blocks, Briefcase, ChartColumn, Code, Compass, Lightbulb, Palette, ShieldCheck, Network } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/icons";
import { CircuitBackdrop } from "@/components/home/circuit-backdrop";
import { HeroPhaseProvider, HeroStage, HeroTitle } from "@/components/home/hero";
import { Container } from "@/components/layout/container";
import { DivisionScope } from "@/components/layout/division-scope";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { CodeStack, FloatingShapes } from "@/components/young-learners/shapes";
import { YlPlayground } from "@/components/young-learners/playground";
import { departments } from "@/data/departments";
import { pathways, professionalProgrammes } from "@/data/programmes";
import { contact, site, siteUrl, statements, whatsappUrl } from "@/data/site";

const deptIcons = {
  "software-engineering": Code,
  "cybersecurity-cloud": ShieldCheck,
  "data-product-project": ChartColumn,
  "creative-media": Palette,
  "digital-business": Briefcase,
  "emerging-tech-finance": Blocks,
} as const;

const benefits = [
  { icon: Award, title: "Certificate of Completion", text: statements.certificate },
  { icon: Network, title: "Practical Experience and Internship Opportunities", text: statements.practicalExperience },
  { icon: Compass, title: "Technology Career Guidance", text: "Guidance on career pathways, portfolios, professional development, opportunities and navigating the technology industry." },
  { icon: Lightbulb, title: "Business and Entrepreneurship Guidance", text: "Exposure to business thinking, identifying opportunities, developing ideas and understanding how technology can be used to create value." },
];

/** Mobile-only styling for the story cards: a bordered card with a gold node on the quest path. */
const questCard =
  "quest-card max-lg:relative max-lg:block max-lg:border max-lg:border-navy-900 max-lg:bg-white max-lg:p-4 max-lg:shadow-[4px_4px_0_0_#f0af17] max-lg:before:absolute max-lg:before:-left-[2.1rem] max-lg:before:top-5 max-lg:before:size-3 max-lg:before:rounded-full max-lg:before:border-2 max-lg:before:border-navy-900 max-lg:before:bg-gold-500";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${siteUrl}/#organization`,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  name: site.name,
  legalName: site.legalName,
  description: site.description,
  email: contact.email,
  telephone: "+2347043955397",
  sameAs: [contact.linkedin, contact.tiktok],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden pb-16 pt-6 md:pb-24 md:pt-16">
        <CircuitBackdrop />
        <Container className="relative">
          <HeroPhaseProvider>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <HeroTitle />
                {/* Desktop: two plain paragraphs. Mobile: a quest path of story cards, same words. */}
                <div className="mt-8 max-w-xl space-y-5 text-lead text-ink-muted max-lg:ml-3 max-lg:space-y-5 max-lg:border-l-2 max-lg:border-navy-900/20 max-lg:pl-6 max-lg:text-base max-lg:text-ink">
                  <p>
                    <span className={`${questCard} max-lg:text-lg max-lg:font-medium`}>
                      At CDMIT, we go beyond teaching digital skills.
                    </span>{" "}
                    <span className={`${questCard} max-lg:mt-5`}>
                      We equip people with the knowledge, practical experience and guidance to build meaningful careers,
                      launch businesses, become technology professionals and create solutions that make a difference.
                    </span>
                  </p>
                  <p className={questCard}>
                    Whether you’re taking your first steps into technology, advancing your career or exploring
                    entrepreneurship, we’re here to help you turn your ambition into capability and opportunity.
                  </p>
                </div>
                <a href="#pathways"
                  className="relative mt-8 inline-flex items-center gap-2 font-medium text-link hover:text-link-hover max-lg:ml-3 max-lg:h-12 max-lg:w-[calc(100%-0.75rem)] max-lg:justify-center max-lg:bg-navy-900 max-lg:text-paper max-lg:hover:text-paper max-lg:shadow-[4px_4px_0_0_#f0af17]">
                  Choose your pathway <ArrowDown aria-hidden className="size-4" />
                </a>
              </div>
              <div className="order-1 px-3 sm:px-8 lg:order-2 lg:col-span-6 lg:px-6"><HeroStage /></div>
            </div>
          </HeroPhaseProvider>

          <div id="pathways" className="mt-16 grid scroll-mt-24 gap-4 md:mt-20 lg:grid-cols-12">
            <DivisionScope division="professional" className="lg:col-span-7">
              <div className="surface-navy flex h-full min-h-80 flex-col justify-between p-8 md:p-10">
                <div>
                  <p className="text-eyebrow text-gold-400">Professional Development</p>
                  <h2 className="text-h1 mt-6 max-w-xl">Build Skills. Advance Your Career. Create Opportunities.</h2>
                  <p className="mt-5 max-w-lg text-navy-100">
                    Explore technology, digital business and professional development programmes designed for university
                    students, graduates, career switchers, working professionals and aspiring entrepreneurs.
                  </p>
                </div>
                <div className="mt-10">
                  <Button asChild size="lg"><Link href="/professional/programmes">Explore Professional Programmes <ArrowRight /></Link></Button>
                </div>
              </div>
            </DivisionScope>

            <DivisionScope division="young-learners" className="lg:col-span-5">
              <div className="relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-card border-2 border-gold-500 bg-tint p-8 md:p-10">
                <FloatingShapes className="opacity-70" />
                <div className="relative">
                  <p className="text-eyebrow">Technology for Young Minds</p>
                  <h2 className="text-h1 mt-6">Imagine. Create. Thrive.</h2>
                  <p className="mt-5 max-w-md text-ink-muted">
                    Give children the opportunity to explore technology, develop creative thinking and build their first
                    games, animations and digital projects.
                  </p>
                </div>
                <div className="relative mt-10 flex items-end justify-between gap-4">
                  <Button asChild size="lg"><Link href="/young-learners">Explore Young Learners <ArrowRight /></Link></Button>
                  <CodeStack className="hidden sm:block" />
                </div>
              </div>
            </DivisionScope>
          </div>
        </Container>
      </section>

      <Section tone="tint" aria-labelledby="programmes">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 id="programmes" className="text-h1 lg:col-span-6">Explore Our Programmes</h2>
          <p className="text-lead text-ink-muted lg:col-span-6 lg:self-end">
            Develop practical skills across technology, digital innovation, creative industries and professional
            development. Choose a learning pathway that aligns with your interests and ambitions.
          </p>
        </div>
        <Reveal className="mt-12">
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {departments.map((d) => {
              const Icon = deptIcons[d.id];
              const names = professionalProgrammes.filter((p) => p.departmentId === d.id).map((p) => p.name);
              return (
                <li key={d.id}>
                  <Link href={`/professional/programmes?department=${d.id}`}
                    className="group flex h-full flex-col border border-line bg-white p-7 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-navy-900 motion-reduce:hover:translate-y-0">
                    <span className="grid size-12 place-items-center bg-navy-900 text-gold-500"><Icon aria-hidden className="size-6" /></span>
                    <h3 className="text-h3 mt-6">{d.name}</h3>
                    <p className="mt-3 text-ink-muted">{d.description}</p>
                    <p className="mt-5 text-sm text-ink-muted">{names.join(", ")}</p>
                    <span className="mt-auto flex items-center gap-2 pt-6 font-medium text-link group-hover:text-link-hover">
                      View programmes <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Section>

      <Section tone="navy" aria-labelledby="beyond">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 id="beyond" className="text-h1 lg:col-span-6">Beyond the Classroom</h2>
          <p className="text-lead text-navy-100 lg:col-span-6 lg:self-end">
            Learning should open doors. At CDMIT, we want learners to develop the confidence, practical experience and
            direction to apply their knowledge beyond the classroom.
          </p>
        </div>
        <ul className="mt-14 grid gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <li key={b.title} className="bg-navy-900 p-7">
              <b.icon aria-hidden className="size-8 text-gold-500" />
              <h3 className="text-h3 mt-6">{b.title}</h3>
              <p className="mt-3 text-navy-100">{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <DivisionScope division="young-learners">
        <Section tone="tint" aria-labelledby="yl" className="overflow-hidden">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-eyebrow">Young Learners · Ages 7–15</p>
              <h2 id="yl" className="text-h1 mt-5">Technology for Young Minds</h2>
              <p className="text-h3 mt-3 text-ink-muted">Imagine. Create. Code.</p>
              <p className="mt-6 max-w-xl text-lead text-ink-muted">
                Children learn to think like creators with Scratch, building their first games, animations and interactive stories.
              </p>
              <ul className="mt-10 grid gap-4 md:grid-cols-2">
                {pathways.map((p) => (
                  <li key={p.id} className="rounded-card border-2 border-gold-500 bg-white p-6">
                    <p className="text-eyebrow text-ink-muted">{p.ages}</p>
                    <h3 className="text-h3 mt-3">{p.name}</h3>
                    <p className="mt-3 text-sm text-ink-muted">{p.description}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-medium">Registration is completed by a parent or guardian.</p>
              <Button asChild size="lg" className="mt-8"><Link href="/young-learners#programmes">Explore Children’s Programmes <ArrowRight /></Link></Button>
            </div>
            <div className="lg:col-span-5"><YlPlayground /></div>
          </div>
        </Section>
      </DivisionScope>

      <Section aria-labelledby="flex">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 id="flex" className="text-h1 lg:col-span-6">Flexible Learning. Practical Experience.</h2>
          <div className="space-y-5 text-lead text-ink-muted lg:col-span-6">
            <p>{statements.delivery}</p>
            <p>{statements.durationRange}</p>
          </div>
        </div>
      </Section>

      <Section tone="navy" aria-labelledby="ask" className="py-14 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="ask" className="text-h1 max-w-2xl">Ready to start? Talk to us.</h2>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/enrol">Enrol now <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="secondary">
              <a href={whatsappUrl("Hello CDMIT, I would like to make an enquiry.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp us</a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
