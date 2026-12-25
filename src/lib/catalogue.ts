import type { Programme } from "@/types/programme";

export interface CatalogueQuery {
  q: string;
  department: string[];
  level: string[];
  format: string[];
  duration: string[];
  skill: string[];
}

export const durationBands = [
  { id: "up-to-4", label: "Up to 4 weeks", test: (w: number) => w <= 4 },
  { id: "5-8", label: "5–8 weeks", test: (w: number) => w >= 5 && w <= 8 },
  { id: "9-12", label: "9–12 weeks", test: (w: number) => w >= 9 && w <= 12 },
  { id: "13-plus", label: "13 weeks or more", test: (w: number) => w >= 13 },
] as const;

export const queryKeys = ["department", "level", "format", "duration", "skill"] as const;

export function parseQuery(sp: { get(k: string): string | null; getAll(k: string): string[] }): CatalogueQuery {
  return {
    q: sp.get("q") ?? "",
    department: sp.getAll("department"),
    level: sp.getAll("level"),
    format: sp.getAll("format"),
    duration: sp.getAll("duration"),
    skill: sp.getAll("skill"),
  };
}

const hasAny = (selected: string[], values: string[]) =>
  selected.length === 0 || values.some((v) => selected.includes(v));

export function filterProgrammes(list: Programme[], q: CatalogueQuery): Programme[] {
  const needle = q.q.trim().toLowerCase();
  return list.filter((p) => {
    if (needle) {
      const hay = [p.name, p.summary.status === "supplied" ? p.summary.value : ""].join(" ").toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    if (q.department.length && !(p.departmentId && q.department.includes(p.departmentId))) return false;
    if (!hasAny(q.level, p.level.status === "supplied" ? p.level.value : [])) return false;
    if (!hasAny(q.format, p.format.status === "supplied" ? p.format.value : [])) return false;
    if (!hasAny(q.skill, p.skillAreas.status === "supplied" ? p.skillAreas.value : [])) return false;
    if (q.duration.length) {
      if (p.duration.status !== "supplied") return false;
      const weeks = p.duration.value.weeks;
      if (!durationBands.some((b) => q.duration.includes(b.id) && b.test(weeks))) return false;
    }
    return true;
  });
}

/** Filter options exist only where programme data has actually been supplied. */
export function buildFacets(list: Programme[]) {
  const uniq = (xs: string[]) => [...new Set(xs)].sort();
  return {
    level: uniq(list.flatMap((p) => (p.level.status === "supplied" ? p.level.value : []))),
    format: uniq(list.flatMap((p) => (p.format.status === "supplied" ? p.format.value : []))),
    skill: uniq(list.flatMap((p) => (p.skillAreas.status === "supplied" ? p.skillAreas.value : []))),
    duration: durationBands.filter((b) =>
      list.some((p) => p.duration.status === "supplied" && b.test(p.duration.value.weeks)),
    ),
  };
}
