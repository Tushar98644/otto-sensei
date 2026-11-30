"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { HomeCheckin } from "@/components/career-log/home-checkin";
import { RecapHome } from "@/components/recap/recap-home";
import { OttoMark } from "@/components/site/otto-mark";
import { ROUTES } from "@/components/site/routes";
import { useNow } from "@/components/studio/use-now";
import { preload, useLazy } from "@/components/ui/lazy";
import { Skeleton } from "@/components/ui/skeleton";
import { BRAND } from "@/config/brand";
import { useFormat, useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { createSampleResume } from "@/lib/resume/sample";
import { ownResumes } from "@/lib/setup/checklist";
import { useResumeList } from "@/lib/store/resume-store";
import { useFirstLoadPending } from "@/lib/sync/use-cloud-sync";
import { cn } from "@/lib/utils";
import { useApplications } from "./applications/use-applications";
import { groupResumes } from "./group-resumes";
import { ActionCards } from "./home/action-cards";
import { homeGreeting } from "./home/greeting";
import { leadBrief, UpNext, UpNextSkeleton } from "./home/up-next";
import { useUpNext } from "./home/use-up-next";
import { useBriefSettled } from "./interview/today-brief";
import { recentResumes } from "./library";
import { NewResumeMenu } from "./new-resume-menu";
import { PageHeader, SectionBand } from "./page-header";
import { resumeSections } from "./page-code";
import { useStudioActions } from "./use-studio-actions";

preload(resumeSections);

const RECENT = 3;

export function DashboardHome() {
  const t = useMessages("dashboard");
  const format = useFormat();
  const loading = useFirstLoadPending();
  const resumes = useResumeList();
  const applications = useApplications();
  const actions = useStudioActions();
  const [sample] = useState(() => createSampleResume(0));
  const own = useMemo(() => ownResumes(resumes), [resumes]);
  const ownGroups = useMemo(() => groupResumes(own).length, [own]);
  const recent = useMemo(() => recentResumes(resumes, RECENT), [resumes]);
  const samples = resumes.filter((resume) => resume.source === "sample").length;
  const greeting = homeGreeting(
    { own: loading ? 0 : ownGroups, samples: loading ? 0 : samples },
    t,
    format,
  );
  const parts = useLazy(resumeSections, true);
  const steps = useUpNext();
  const now = useNow();
  // The lead's brief grows the card once it answers, so the steps show with it.
  const briefSettled = useBriefSettled(steps ? leadBrief(steps, now) : null);
  const upNext = briefSettled ? steps : null;

  const latest = recent[0] ?? null;
  const tailorBase = own.find((resume) => resume.tailor === null) ?? null;
  const logged = applications.status === "ready" && applications.items.length > 0;

  return (
    <div className="flex flex-col gap-8 sm:gap-10">
      <PageHeader
        eyebrow={
          <p
            className={cn(
              "flex items-center gap-2.5 font-mono text-xs/4 tracking-[0.08em] text-subtle uppercase",
              loading && "invisible",
            )}
          >
            <span
              aria-hidden
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-surface shadow-[var(--ring)]"
            >
              <OttoMark className="size-5" />
            </span>
            <span>
              <span className="font-medium text-ink">{BRAND.mascotName}</span>
              {greeting.meta ? <> · {greeting.meta}</> : null}
            </span>
          </p>
        }
        title={greeting.title}
        titleClassName={cn(loading && "invisible")}
        phrase={loading ? null : greeting.message}
        actions={<NewResumeMenu actions={actions} className="lg:hidden" />}
      >
        {loading ? <Skeleton className="mt-2 h-11 w-[30rem] max-w-full rounded-xl" /> : null}
      </PageHeader>

      {/* Until the steps are known nothing is drawn below them, so the page only grows downward. */}
      {upNext ? (
        <UpNext state={upNext} actions={actions} hasSample={samples > 0} />
      ) : (
        <UpNextSkeleton />
      )}
      {upNext ? (
        <>
          <HomeCheckin />
          <Suspense fallback={null}>
            <RecapHome />
          </Suspense>

          <ActionCards actions={actions} latest={latest} pageResume={latest ?? sample} />

          {parts && !loading && own.length > 0 ? (
            <parts.AtAGlance own={own} actions={actions} />
          ) : null}
          {parts && !loading && applications.status === "ready" && (own.length > 0 || logged) ? (
            <parts.WhatsWorking
              applications={applications.items}
              resumes={resumes}
              variant="home"
              onTailor={tailorBase ? () => actions.open(tailorBase.id, "tailor") : null}
            />
          ) : null}
          {parts ? <parts.SkillGapCard /> : null}

          {loading || resumes.length > 0 ? <SectionBand /> : null}
          {loading || resumes.length > 0 ? (
            <section aria-labelledby="recent-heading" className="flex flex-col gap-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2
                  id="recent-heading"
                  className="font-sans text-2xl/8 font-semibold tracking-[-0.025em] text-ink"
                >
                  {t.home.recent}
                </h2>
                {resumes.length > RECENT ? (
                  <Link
                    href={ROUTES.dashboardResumes}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-ink"
                  >
                    {fmt(t.home.viewAll, { count: format.number(resumes.length) })}
                    <ArrowRight
                      aria-hidden
                      className="size-4 text-muted transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                ) : null}
              </div>
              {loading || !parts ? (
                <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3" aria-hidden>
                  {[0, 1, 2].map((index) => (
                    <Skeleton
                      key={index}
                      className="h-80 rounded-2xl bg-surface app:border app:border-border"
                    />
                  ))}
                </div>
              ) : (
                <parts.ResumeGrid resumes={recent} all={resumes} actions={actions} cheer={false} />
              )}
            </section>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
