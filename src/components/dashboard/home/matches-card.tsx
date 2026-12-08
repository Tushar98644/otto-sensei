"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/components/site/routes";
import { Button } from "@/components/ui/button";
import { FolderCard } from "@/components/ui/folder-card";
import { useLazy } from "@/components/ui/lazy";
import { Skeleton } from "@/components/ui/skeleton";
import { useFormat, useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { jobCards } from "../page-code";
import type { HomeMatches } from "./use-home-matches";

export const HOME_MATCHES = 3;

function TabLink({ label }: { label: string }) {
  return (
    <Link
      href={ROUTES.dashboardJobs}
      className="group inline-flex items-center gap-1 text-sm font-medium text-ink"
    >
      {label}
      <ArrowRight
        aria-hidden
        className="size-4 text-muted transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

// The newest matches from the Jobs tab's own list, best first.
export function MatchesCard({ matches }: { matches: HomeMatches }) {
  const { matches: t, steps } = useMessages("dashboard");
  const format = useFormat();
  const data = matches.status === "ready" ? matches.data : null;
  const jobs = data?.jobs.slice(0, HOME_MATCHES) ?? [];
  const parts = useLazy(jobCards, jobs.length > 0);
  const counts = data
    ? [
        data.strong > 0 ? format.plural(t.strong, data.strong) : null,
        data.newToday > 0 ? fmt(steps.newToday, { count: format.number(data.newToday) }) : null,
      ].filter(Boolean)
    : [];

  return (
    <FolderCard
      tab={t.tab}
      tone="lavender"
      tabEnd={<TabLink label={t.seeAll} />}
      bodyClassName="p-2"
      data-tour="dashboard-matches"
    >
      {matches.status === "loading" ? (
        <div className="flex flex-col gap-2 p-3" aria-busy>
          <span className="sr-only">{t.loading}</span>
          {Array.from({ length: HOME_MATCHES }, (_, index) => (
            <Skeleton key={index} className="h-14 rounded-xl" />
          ))}
        </div>
      ) : matches.status === "error" ? (
        <div className="flex flex-wrap items-center gap-3 p-3">
          <p className="text-sm/6 text-muted">{t.failed}</p>
          <Button variant="secondary" size="sm" onClick={matches.retry}>
            {t.tryAgain}
          </Button>
        </div>
      ) : jobs.length === 0 ? (
        <p className="p-3 text-sm/6 text-pretty text-muted">{data ? t.none : t.open}</p>
      ) : (
        <>
          {counts.length > 0 ? (
            <p className="px-3 pt-1 pb-2 text-sm/5 text-muted tabular-nums">{counts.join(" · ")}</p>
          ) : null}
          <ul aria-label={t.list} className="flex flex-col divide-y divide-border">
            {jobs.map((job) => (
              <li key={job.id}>
                <Link
                  href={ROUTES.dashboardJobs}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 -outline-offset-2 transition-colors hover:bg-surface-hover"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm/5 font-medium text-ink">
                      {job.title}
                    </span>
                    <span className="block truncate text-sm/5 text-muted">
                      {[job.company, job.location].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  {parts ? <parts.MatchBadge match={job.match} /> : null}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </FolderCard>
  );
}
