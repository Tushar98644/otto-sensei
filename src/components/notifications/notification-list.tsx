"use client";

import {
  BriefcaseBusiness,
  CalendarCheck,
  CalendarClock,
  ChartNoAxesColumn,
  Eye,
  Hourglass,
  NotebookPen,
  Send,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import { Lazy } from "@/components/ui/lazy";
import { isInAppPath, type Notification, type NotificationKind } from "@/lib/notifications/types";
import { cn } from "@/lib/utils";
import { FollowUpActions } from "./follow-up-actions";
import { asksOutcome, interviewOutcomeActions } from "./outcome-actions";
import { timeAgo } from "./time-ago";
import { useFormat, useMessages } from "@/i18n/client";

export type NotificationListProps = {
  items: readonly Notification[];
  fresh: ReadonlySet<string>;
  now: number;
  onNavigate: () => void;
};

// The app's tints: mint for applications and the record, sand for writing and the plan, sky for jobs and looks.
const TINTS = {
  mint: "tint-mint text-pass-ink",
  sand: "tint-sand text-warn-ink",
  sky: "tint-sky text-[#2f5a80]",
} as const;

const KINDS: Record<NotificationKind, { icon: LucideIcon; tint: keyof typeof TINTS }> = {
  application_follow_up: { icon: Send, tint: "sand" },
  trial_ending: { icon: Hourglass, tint: "sand" },
  interview_soon: { icon: CalendarClock, tint: "mint" },
  interview_today: { icon: CalendarClock, tint: "mint" },
  interview_after: { icon: CalendarCheck, tint: "mint" },
  share_viewed: { icon: Eye, tint: "sky" },
  portfolio_views: { icon: Eye, tint: "sky" },
  job_matches: { icon: BriefcaseBusiness, tint: "sky" },
  career_checkin: { icon: NotebookPen, tint: "mint" },
  weekly_recap: { icon: ChartNoAxesColumn, tint: "mint" },
};

export function NotificationList({ items, fresh, now, onNavigate }: NotificationListProps) {
  return (
    <ul className="flex flex-col divide-y divide-border">
      {items.map((item) => (
        <NotificationRow
          key={item.id}
          item={item}
          isNew={item.readAt === null || fresh.has(item.id)}
          now={now}
          onNavigate={onNavigate}
        />
      ))}
    </ul>
  );
}

const ROW = "relative flex items-start gap-3 px-4 py-3 text-left -outline-offset-2";

function NotificationRow({
  item,
  isNew,
  now,
  onNavigate,
}: {
  item: Notification;
  isNew: boolean;
  now: number;
  onNavigate: () => void;
}) {
  const titleId = useId();
  const t = useMessages("ui").notifications;
  const app = useMessages("app");
  const format = useFormat();
  const kind = KINDS[item.kind];
  const content = (
    <>
      {isNew ? (
        <span
          aria-hidden
          className="absolute top-[27px] left-1.5 size-1.5 rounded-full bg-accent"
        />
      ) : null}
      <span
        aria-hidden
        className={cn(
          "art-panel relative mt-0.5 flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-[9px]",
          TINTS[kind.tint],
        )}
      >
        <kind.icon className="size-4" strokeWidth={2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start gap-3">
          <span
            id={titleId}
            className={cn(
              "line-clamp-2 min-w-0 flex-1 text-[13px]/5 tracking-[-0.003em] text-pretty",
              isNew ? "font-semibold text-ink" : "font-medium text-ink/80",
            )}
          >
            {isNew ? <span className="sr-only">{t.new}</span> : null}
            {item.title}
          </span>
          <time
            dateTime={new Date(item.createdAt).toISOString()}
            className="shrink-0 font-mono text-[11px]/5 tracking-[0.01em] whitespace-nowrap text-subtle"
          >
            {now > 0 ? timeAgo(item.createdAt, now, { format, justNow: app.justNow }) : null}
          </time>
        </span>
        {item.body ? (
          <span
            className={cn(
              "mt-0.5 block truncate text-[13px]/5",
              isNew ? "text-muted" : "text-subtle",
            )}
          >
            {item.body}
          </span>
        ) : null}
      </span>
    </>
  );
  const link = item.link !== null && isInAppPath(item.link) ? item.link : null;
  const followUp =
    item.kind === "application_follow_up" && item.followUpDue ? item.applicationId : null;
  const outcome = asksOutcome(item) ? item.applicationId : null;
  return (
    <li>
      {link ? (
        <Link
          href={link}
          onClick={onNavigate}
          className={cn(ROW, "transition-colors hover:bg-ink/[0.025]")}
        >
          {content}
        </Link>
      ) : (
        <div className={ROW}>{content}</div>
      )}
      {followUp ? (
        <FollowUpActions applicationId={followUp} describedBy={titleId} onNavigate={onNavigate} />
      ) : null}
      {outcome ? (
        <Lazy
          loader={interviewOutcomeActions}
          wanted
          props={{ applicationId: outcome, describedBy: titleId, onNavigate }}
        />
      ) : null}
    </li>
  );
}
