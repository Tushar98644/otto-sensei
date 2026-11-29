import { cache } from "react";
import type { Format } from "@/i18n/intl";
import type { Localize } from "@/i18n/pages";
import { getLocalize } from "@/i18n/publish";
import { getFormat } from "@/i18n/server";
import { countClaimWith, type JobCounts } from "@/lib/job-feed/counts";
import { loadJobCounts } from "@/lib/job-feed/live-counts";

// What any home section may need beyond its own words (which it reads with getMessages).
export type HomeContext = {
  format: Format;
  href: Localize;
  // The live open-job count as "117,000+" in the page's language; null when there's no real count.
  openJobs: string | null;
  // The day the job list was last built, in the page's language; null when it isn't known.
  jobsUpdated: string | null;
};

export function homeContextFrom(format: Format, href: Localize, jobs: JobCounts): HomeContext {
  return {
    format,
    href,
    openJobs: countClaimWith((value) => format.number(value), jobs.open),
    jobsUpdated:
      jobs.updatedAt === undefined
        ? null
        : format.date(jobs.updatedAt, {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          }),
  };
}

// Sections take no props: each awaits this, read once per request.
export const loadHomeContext = cache(async (): Promise<HomeContext> => {
  const [format, href, jobs] = await Promise.all([getFormat(), getLocalize(), loadJobCounts()]);
  return homeContextFrom(format, href, jobs);
});

// In-page targets: the shared site header links /#how and /#jobs from every other page.
export const HOME_ANCHORS = {
  features: "how",
  jobs: "jobs",
  chrome: "chrome",
  today: "today",
  pricing: "pricing",
} as const;
