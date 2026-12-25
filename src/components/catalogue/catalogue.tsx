"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { ProgrammeGrid } from "@/components/programme/programme-card";
import { Button } from "@/components/ui/button";
import { departments } from "@/data/departments";
import { buildFacets, filterProgrammes, parseQuery, queryKeys } from "@/lib/catalogue";
import type { Programme } from "@/types/programme";

function Group({ legend, name, options, selected, onToggle }: {
  legend: string; name: string; options: { value: string; label: string }[]; selected: string[];
  onToggle: (name: string, value: string) => void;
}) {
  if (options.length === 0) return null; // filters appear only when programme data supports them
  return (
    <fieldset className="border-t border-line pt-4">
      <legend className="text-eyebrow -mt-7 bg-paper pr-3 text-ink-muted">{legend}</legend>
      {(
        <ul className="space-y-2.5">
          {options.map((o) => (
            <li key={o.value}>
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" className="mt-0.5 size-4 shrink-0 accent-navy-900"
                  checked={selected.includes(o.value)} onChange={() => onToggle(name, o.value)} />
                {o.label}
              </label>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}

export function Catalogue({ programmes }: { programmes: Programme[] }) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const query = parseQuery(sp);
  const facets = buildFacets(programmes);
  const results = filterProgrammes(programmes, query);
  const [q, setQ] = useState(query.q);
  const active = queryKeys.some((k) => query[k].length) || query.q;

  function push(params: URLSearchParams) {
    const s = params.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  }
  function toggle(name: string, value: string) {
    const params = new URLSearchParams(sp.toString());
    const current = params.getAll(name);
    params.delete(name);
    (current.includes(value) ? current.filter((v) => v !== value) : [...current, value]).forEach((v) => params.append(name, v));
    push(params);
  }
  function search(value: string) {
    setQ(value);
    const params = new URLSearchParams(sp.toString());
    if (value) params.set("q", value); else params.delete("q");
    push(params);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <form role="search" aria-label="Filter programmes" onSubmit={(e) => e.preventDefault()} className="space-y-8 lg:col-span-3">
        <div>
          <label htmlFor="q" className="mb-2 block text-sm font-medium">Search programmes</label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
            <input id="q" type="search" value={q} onChange={(e) => search(e.target.value)}
              className="h-11 w-full rounded-control border border-ink/40 bg-white pl-9 pr-3" />
          </div>
        </div>
        <Group legend="Department" name="department" selected={query.department} onToggle={toggle}
          options={departments.map((d) => ({ value: d.id, label: d.name }))} />
        <Group legend="Level" name="level" selected={query.level} onToggle={toggle}
          options={facets.level.map((v) => ({ value: v, label: v }))} />
        <Group legend="Delivery format" name="format" selected={query.format} onToggle={toggle}
          options={facets.format.map((v) => ({ value: v, label: v }))} />
        <Group legend="Duration" name="duration" selected={query.duration} onToggle={toggle}
          options={facets.duration.map((b) => ({ value: b.id, label: b.label }))} />
        <Group legend="Skill area" name="skill" selected={query.skill} onToggle={toggle}
          options={facets.skill.map((v) => ({ value: v, label: v }))} />
        {active && <Button type="button" variant="secondary" size="sm" onClick={() => { setQ(""); push(new URLSearchParams()); }}>Clear filters</Button>}
      </form>
      <div className="lg:col-span-9">
        <p role="status" className="mb-6 text-sm text-ink-muted">
          Showing {results.length} of {programmes.length} programmes
        </p>
        {results.length ? <ProgrammeGrid programmes={results} /> : (
          <div className="border border-dashed border-line p-10 text-center">
            <p className="text-h3">No programmes match</p>
            <p className="mt-2 text-ink-muted">Try removing a filter or searching a different term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
