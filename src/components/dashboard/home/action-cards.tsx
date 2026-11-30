"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronRight,
  LayoutTemplate,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { openFeaturePrompt } from "@/components/account/upgrade-prompt";
import { ROUTES } from "@/components/site/routes";
import { ProMark } from "@/components/ui/pro-mark";
import { useMessages } from "@/i18n/client";
import type { Resume } from "@/lib/resume/schema";
import { CheckArt, FormatsArt, TailorArt } from "../action-art";
import type { StudioActions } from "../use-studio-actions";
import { useTailorLocked } from "../use-tailor-locked";

type Target = { onClick: () => void; href?: never } | { href: string; onClick?: never };

type Action = {
  tab: string;
  icon: LucideIcon;
  art: ReactNode;
  title: string;
  detail: string;
  pro?: boolean;
  target: Target;
};

// Phones get one compact row of keys; the illustrated cards would run a screen and a half.
export function ActionCards({
  actions,
  latest,
  pageResume,
}: {
  actions: StudioActions;
  latest: Resume | null;
  pageResume: Resume;
}) {
  const { actions: t, home } = useMessages("dashboard");
  const tailorLocked = useTailorLocked();
  const items: Action[] = [
    {
      tab: t.checkTab,
      icon: ScanSearch,
      art: <CheckArt resume={pageResume} />,
      title: t.checkTitle,
      detail: t.checkDetail,
      target: { onClick: actions.upload },
    },
    {
      tab: t.tailorTab,
      icon: BriefcaseBusiness,
      art: <TailorArt />,
      title: t.tailorTitle,
      detail: t.tailorDetail,
      pro: tailorLocked,
      target: {
        onClick: () =>
          tailorLocked
            ? openFeaturePrompt("tailor")
            : latest
              ? actions.open(latest.id, "tailor")
              : actions.upload(),
      },
    },
    {
      tab: t.formatsTab,
      icon: LayoutTemplate,
      art: <FormatsArt resume={pageResume} />,
      title: t.formatsTitle,
      detail: t.formatsDetail,
      target: { href: ROUTES.dashboardFormats },
    },
  ];

  return (
    <section aria-labelledby="actions-heading" data-tour="dashboard-actions">
      <h2 id="actions-heading" className="sr-only">
        {home.quickActions}
      </h2>
      <ul className="divide-y divide-border overflow-hidden rounded-[20px] border border-border bg-surface shadow-[var(--sh-1)] md:hidden">
        {items.map((item) => (
          <li key={item.tab}>
            <ActionTarget
              target={item.target}
              className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left text-sm/5 font-medium text-ink -outline-offset-2 transition-colors hover:bg-surface-hover"
            >
              <item.icon aria-hidden className="size-5 shrink-0 text-muted" />
              <span className="min-w-0 flex-1">
                {item.title}
                {item.pro ? <ProMark className="ml-1.5 align-middle" /> : null}
              </span>
              <ChevronRight aria-hidden className="size-4 shrink-0 text-subtle" />
            </ActionTarget>
          </li>
        ))}
      </ul>
      <ul className="grid grid-cols-3 gap-4 max-md:hidden">
        {items.map((item) => (
          <li
            key={item.tab}
            className="group/action group/otto relative flex flex-col rounded-[20px] border border-border bg-surface p-2 shadow-[var(--sh-1)] transition-colors duration-200 hover:border-border-control has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
          >
            {item.art}
            <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
              <p className="font-mono text-[11px]/4 font-medium tracking-[0.08em] text-subtle uppercase">
                {item.tab}
              </p>
              <ActionTarget
                target={item.target}
                className="mt-3 inline-flex flex-wrap items-center gap-x-1.5 text-lg/6 font-semibold tracking-[-0.02em] text-ink outline-none after:absolute after:inset-0 after:rounded-[20px]"
              >
                {item.title}
                {item.pro ? <ProMark className="font-mono text-[11px] font-normal" /> : null}
                <ArrowRight
                  aria-hidden
                  className="size-4 text-subtle transition-transform group-hover/action:translate-x-0.5 group-hover/action:text-ink"
                />
              </ActionTarget>
              <p className="mt-1.5 text-sm/6 text-pretty text-muted">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ActionTarget({
  target,
  className,
  children,
}: {
  target: Target;
  className: string;
  children: ReactNode;
}) {
  return target.href ? (
    <Link href={target.href} className={className}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={target.onClick} className={className}>
      {children}
    </button>
  );
}
