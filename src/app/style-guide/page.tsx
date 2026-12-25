import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { DivisionScope } from "@/components/layout/division-scope";
import { EditableText } from "@/components/patterns/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { registrationLine, site } from "@/data/site";
import { contrastRatio } from "@/lib/contrast";
import { placeholder } from "@/types/editable";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

const index = [
  ["colour", "Colour"],
  ["contrast", "Contrast"],
  ["type", "Typography"],
  ["actions", "Actions"],
  ["themes", "Division themes"],
  ["components", "Components"],
] as const;

const palette = [
  { group: "Brand", items: [
    { name: "Navy 900", hex: "#071d5c", use: "Primary" },
    { name: "Gold 500", hex: "#f0af17", use: "Accent fill" },
    { name: "Link blue", hex: "#3457d5", use: "Interactive" },
  ]},
  { group: "Surface", items: [
    { name: "Paper", hex: "#f7f8f5", use: "Background" },
    { name: "Paper deep", hex: "#eceee7", use: "Professional tint" },
    { name: "Gold 50", hex: "#fff7e0", use: "Young Learners tint" },
  ]},
  { group: "Support", items: [
    { name: "Navy 800", hex: "#112e82", use: "Navy hover" },
    { name: "Gold 400", hex: "#f4c24a", use: "Gold hover, links on navy" },
    { name: "Gold 700", hex: "#7a5600", use: "Gold text on paper" },
  ]},
  { group: "Text", items: [
    { name: "Ink", hex: "#0a1233", use: "Body" },
    { name: "Ink muted", hex: "#474f69", use: "Secondary" },
    { name: "Line", hex: "#d6d9d0", use: "Hairlines" },
  ]},
];

const pairs = [
  ["Ink / Paper", "#0a1233", "#f7f8f5"],
  ["Ink muted / Paper", "#474f69", "#f7f8f5"],
  ["Paper / Navy 900", "#f7f8f5", "#071d5c"],
  ["Navy 900 / Gold 500", "#071d5c", "#f0af17"],
  ["Gold 400 / Navy 900", "#f4c24a", "#071d5c"],
  ["Link blue / Paper", "#3457d5", "#f7f8f5"],
  ["Gold 700 / Paper", "#7a5600", "#f7f8f5"],
  ["Gold 500 / Paper", "#f0af17", "#f7f8f5"],
] as const;

const typeScale = [
  { cls: "text-display", label: "Display", spec: "Space Grotesk 600 · 44–92 px · 0.98 · −3.5%" },
  { cls: "text-h1", label: "Heading 1", spec: "Space Grotesk 600 · 36–60 px · 1.04 · −3%" },
  { cls: "text-h2", label: "Heading 2", spec: "Space Grotesk 600 · 28–44 px · 1.1 · −2.5%" },
  { cls: "text-h3", label: "Heading 3", spec: "Space Grotesk 600 · 20–26 px · 1.2 · −1.5%" },
  { cls: "text-lead", label: "Lead", spec: "DM Sans 400 · 17–20 px · 1.6" },
  { cls: "", label: "Body", spec: "DM Sans 400 · 16 px · 1.5" },
  { cls: "text-eyebrow", label: "Eyebrow", spec: "Space Grotesk 500 · 12 px · caps · +14%" },
];

function Block({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-8 border-t border-ink py-12 first:border-t-0">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="text-eyebrow text-ink-muted tabular-nums">{n}</span>
        <h2 id={`${id}-h`} className="text-h2">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ThemeSpec({ division, label, rows }: { division: "professional" | "young-learners"; label: string; rows: [string, string][] }) {
  return (
    <DivisionScope division={division} className="border border-line">
      <div className="bg-tint p-6 sm:p-8">
        <p className="text-eyebrow mb-8">{label}</p>
        <p className="text-h1">Programme title</p>
        <p className="mt-3 max-w-sm text-ink-muted">Short description sits here, two lines at most.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button>Enrol now <ArrowRight /></Button>
          <Button variant="secondary">View programme</Button>
        </div>
        <Card interactive className="mt-8">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="accent">Level</Badge>
            <span className="text-sm text-ink-muted">Duration</span>
          </div>
          <p className="text-h3 mt-4">Programme card</p>
          <p className="mt-1 text-sm text-ink-muted">Delivery · Fee</p>
        </Card>
      </div>
      <dl className="divide-y divide-line bg-paper text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-6 py-3 sm:px-8">
            <dt className="text-ink-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </DivisionScope>
  );
}

export default function StyleGuidePage() {
  return (
    <main id="main">
      <Container className="py-8">
        <header className="flex flex-wrap items-end justify-between gap-6 border-b border-ink pb-8">
          <Logo priority className="w-44" />
          <div className="text-right">
            <p className="text-eyebrow">Design system</p>
            <p className="mt-2 text-sm text-ink-muted">Version 0.1 · Phase 1 review</p>
          </div>
        </header>

        <div className="grid gap-12 pt-10 lg:grid-cols-12">
          <nav aria-label="Sections" className="hidden lg:col-span-2 lg:block">
            <ol className="sticky top-8 space-y-3 text-sm">
              {index.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex gap-3 text-ink-muted hover:text-link">
                    <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="lg:col-span-10">
            <Block id="colour" n="01" title="Colour">
              <div className="grid gap-px bg-line sm:grid-cols-2">
                {palette.map((g) => (
                  <div key={g.group} className="bg-paper">
                    <p className="text-eyebrow border-b border-line px-4 py-3 text-ink-muted">{g.group}</p>
                    <ul className="grid grid-cols-3">
                      {g.items.map((s) => (
                        <li key={s.hex}>
                          <div className="h-28 border-r border-line" style={{ backgroundColor: s.hex }} />
                          <div className="p-3">
                            <p className="text-sm font-medium">{s.name}</p>
                            <p className="text-xs tabular-nums text-ink-muted">{s.hex.toUpperCase()}</p>
                            <p className="mt-1 text-xs text-ink-muted">{s.use}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Block>

            <Block id="contrast" n="02" title="Contrast">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">WCAG contrast ratios for key colour pairs</caption>
                <thead className="text-eyebrow text-ink-muted">
                  <tr className="border-b border-line">
                    <th className="py-3 pr-4 font-medium">Pair</th>
                    <th className="py-3 pr-4 font-medium">Sample</th>
                    <th className="py-3 pr-4 text-right font-medium">Ratio</th>
                    <th className="py-3 text-right font-medium">Text use</th>
                  </tr>
                </thead>
                <tbody>
                  {pairs.map(([label, fg, bg]) => {
                    const r = contrastRatio(fg, bg);
                    return (
                      <tr key={label} className="border-b border-line">
                        <td className="py-3 pr-4">{label}</td>
                        <td className="py-3 pr-4">
                          <span className="inline-grid h-8 w-14 place-items-center border border-line font-semibold" style={{ background: bg, color: fg }}>Aa</span>
                        </td>
                        <td className="py-3 pr-4 text-right tabular-nums">{r.toFixed(2)}:1</td>
                        <td className="py-3 text-right font-medium">{r >= 4.5 ? "AA" : "Not for text"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Block>

            <Block id="type" n="03" title="Typography">
              <ul>
                {typeScale.map((t) => (
                  <li key={t.label} className="grid items-baseline gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-8">
                    <p className="text-eyebrow text-ink-muted md:col-span-2">{t.label}</p>
                    <p className={`${t.cls} md:col-span-6`}>Programme title</p>
                    <p className="text-xs text-ink-muted md:col-span-4">{t.spec}</p>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="actions" n="04" title="Actions">
              <div className="grid gap-px bg-line lg:grid-cols-2">
                <div className="bg-paper p-8">
                  <p className="text-eyebrow mb-6 text-ink-muted">Paper</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button size="sm">Small 36</Button>
                    <Button>Medium 44</Button>
                    <Button size="lg">Large 56</Button>
                  </div>
                </div>
                <div className="surface-navy p-8">
                  <p className="text-eyebrow mb-6 text-navy-100">Navy</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                </div>
              </div>
            </Block>

            <Block id="themes" n="05" title="Division themes">
              <div className="grid gap-6 xl:grid-cols-2">
                <ThemeSpec division="professional" label="Professional Skills" rows={[["Primary action", "Navy"], ["Accent use", "Rules, markers"], ["Corner radius", "2 px"], ["Section tint", "Paper deep"]]} />
                <ThemeSpec division="young-learners" label="Young Learners" rows={[["Primary action", "Gold"], ["Accent use", "Buttons, tints, badges"], ["Corner radius", "10 px · 16 px cards"], ["Section tint", "Gold 50"]]} />
              </div>
            </Block>

            <Block id="components" n="06" title="Components">
              <div className="grid gap-px bg-line md:grid-cols-3">
                <div className="bg-paper p-6">
                  <p className="text-eyebrow mb-4 text-ink-muted">Institution</p>
                  <dl className="space-y-3 text-sm">
                    <div><dt className="text-ink-muted">Registered name</dt><dd className="font-medium">{site.legalName}</dd></div>
                    <div><dt className="text-ink-muted">Company registration no.</dt><dd className="font-medium">{site.registrationNumber}</dd></div>
                  </dl>
                </div>
                <div className="bg-paper p-6">
                  <p className="text-eyebrow mb-4 text-ink-muted">Placeholder field</p>
                  <dl className="space-y-3 text-sm">
                    <div><dt className="text-ink-muted">Contact email</dt><dd className="mt-1"><EditableText field={site.contact.email} /></dd></div>
                    <div><dt className="text-ink-muted">Tuition</dt><dd className="mt-1"><EditableText field={placeholder<string>("Fee")} /></dd></div>
                  </dl>
                </div>
                <div className="bg-paper p-6">
                  <p className="text-eyebrow mb-4 text-ink-muted">Badges</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Outline</Badge>
                    <Badge variant="solid">Solid</Badge>
                    <Badge variant="accent">Accent</Badge>
                  </div>
                </div>
              </div>
            </Block>
          </div>
        </div>
      </Container>

      <footer className="surface-navy py-8">
        <Container>
          <p className="text-sm text-navy-100">{registrationLine}</p>
        </Container>
      </footer>
    </main>
  );
}
