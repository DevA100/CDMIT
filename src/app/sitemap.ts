import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { professionalProgrammes, youngLearnerProgrammes } from "@/data/programmes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl;
  const fixed = ["", "/professional", "/professional/programmes", "/young-learners", "/enrol", "/contact",
    "/professional/enrol", "/young-learners/enrol", "/privacy"];
  return [
    ...fixed.map((p) => ({ url: `${base}${p}` })),
    ...professionalProgrammes.map((p) => ({ url: `${base}/professional/programmes/${p.slug}` })),
    ...youngLearnerProgrammes.map((p) => ({ url: `${base}/young-learners/programmes/${p.slug}` })),
  ];
}
