"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useSessionUserId } from "@/components/account/session-user";
import { ROUTES } from "@/components/site/routes";
import { FolderCard } from "@/components/ui/folder-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFormat, useMessages } from "@/i18n/client";
import { useAppQueryClient } from "@/lib/queries/client";
import { savedJobsQuery, savedPostsQuery } from "@/lib/queries/options";
import type { Resume } from "@/lib/resume/schema";
import {
  BOARD_COLUMNS,
  columnOf,
  toApplyItems,
  type BoardColumn,
} from "../applications/board/board";
import { useApplications } from "../applications/use-applications";

// The board's columns as counts: saved jobs wait in To apply, sent ones move along as replies come in.
export function BoardSummary({ resumes }: { resumes: readonly Resume[] }) {
  const { board: t } = useMessages("dashboard");
  const { board } = useMessages("applications");
  const format = useFormat();
  const userId = useSessionUserId() ?? "";
  const client = useAppQueryClient();
  const applications = useApplications();
  const saved = useQuery({ ...savedJobsQuery(userId), enabled: userId !== "" }, client);
  const posts = useQuery({ ...savedPostsQuery(userId), enabled: userId !== "" }, client);
  const savedJobs = saved.data;
  const savedPosts = posts.data;

  const counts = useMemo(() => {
    const totals = Object.fromEntries(BOARD_COLUMNS.map((name) => [name, 0])) as Record<
      BoardColumn,
      number
    >;
    for (const application of applications.items) totals[columnOf(application.status)] += 1;
    totals.to_apply = toApplyItems(
      savedJobs ?? [],
      resumes,
      applications.items,
      savedPosts ?? [],
    ).length;
    return totals;
  }, [applications.items, savedJobs, savedPosts, resumes]);

  const loading = applications.status === "loading";
  const empty = !loading && BOARD_COLUMNS.every((name) => counts[name] === 0);

  return (
    <FolderCard
      tab={t.tab}
      tabEnd={
        <Link
          href={ROUTES.dashboardApplications}
          className="group inline-flex items-center gap-1 text-sm font-medium text-ink"
        >
          {t.open}
          <ArrowRight
            aria-hidden
            className="size-4 text-muted transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      }
      bodyClassName="overflow-hidden p-0"
      data-tour="dashboard-board"
    >
      <dl aria-label={t.label} className="grid grid-cols-2 gap-px bg-border sm:grid-cols-5">
        {BOARD_COLUMNS.map((name) => (
          <div key={name} className="flex flex-col bg-surface p-5 first:max-sm:col-span-2 sm:p-6">
            <dt className="text-sm/5 text-muted">{board.columns[name]}</dt>
            <dd className="mt-2 font-display text-4xl/10 font-normal text-ink lining-nums tabular-nums">
              {loading ? <Skeleton className="h-10 w-12" /> : format.number(counts[name])}
            </dd>
          </div>
        ))}
      </dl>
      {empty ? (
        <p className="border-t border-border px-5 py-4 text-sm/6 text-pretty text-muted sm:px-6">
          {t.empty}
        </p>
      ) : null}
    </FolderCard>
  );
}
