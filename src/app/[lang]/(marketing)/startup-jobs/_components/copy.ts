import { fmt } from "@/i18n/format";
import type { Localize } from "@/i18n/pages";
import type { Facet } from "@/lib/job-feed/public-pages-load";
import type { RelatedLink } from "@/lib/seo-pages/pages";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import type { JobWords } from "./job-parts";

export function facetTitle(t: JobWords, facet: Facet): string {
  switch (facet.kind) {
    case "family":
      return fmt(t.titles.family, { family: t.families[facet.family] });
    case "city":
      return fmt(t.titles.city, { city: facet.name });
    case "remote":
      return t.titles.remote;
    default:
      return t.titles.yc;
  }
}

export function facetIntro(t: JobWords, facet: Facet): string {
  switch (facet.kind) {
    case "family":
      return fmt(t.facet.intros.family, { family: t.familyWords[facet.family] });
    case "city":
      return fmt(t.facet.intros.city, { city: facet.name });
    default:
      return t.facet.intros[facet.kind];
  }
}

const RELATED_PATHS = {
  startupJobs: SEO_PATHS.startupJobs,
  companies: SEO_PATHS.companies,
  ats: SEO_PATHS.ats,
  jobMatch: SEO_PATHS.jobMatch,
} as const;

export function jobRelated(
  t: JobWords,
  href: Localize,
  keys: readonly (keyof typeof RELATED_PATHS)[],
): RelatedLink[] {
  return keys.map((key) => ({
    href: href(RELATED_PATHS[key]),
    title: t.related[key].title,
    text: t.related[key].text,
  }));
}
