"use client";

import { ArrowRight, Bell } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ToggleEvent } from "react";
import { OttoMark } from "@/components/site/otto-mark";
import { ROUTES } from "@/components/site/routes";
import { Button, buttonClasses } from "@/components/ui/button";
import { lazyModule, useLazy } from "@/components/ui/lazy";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { asksOutcome, interviewOutcomeActions } from "./outcome-actions";
import { forgetFresh, markAllSeen, useNotifications } from "./use-notifications";
import { useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";

export type NotificationBellProps = {
  align?: "start" | "end";
  size?: "sm" | "md";
  className?: string;
};

// The header's link to the tracker: a quiet text key.
const HEADER_KEY =
  "-mr-2 flex h-8 shrink-0 items-center gap-1 rounded-lg px-2 text-[13px] font-medium text-muted transition-colors hover:bg-ink/[0.045] hover:text-ink pointer-coarse:h-11";

// The list sits in a closed popover, so its rows load when idle or when it opens.
const notificationList = lazyModule(() => import("./notification-list"));
// With a "How did it go?" row, the list shows once its actions are in too.
const listWithOutcome = lazyModule(() =>
  Promise.all([notificationList.load(), interviewOutcomeActions.load()]).then(([list]) => list),
);

const GUTTER_PX = 16;
const OFFSET_PX = 8;
const MIN_HEIGHT_PX = 160;
// Under this width an end-aligned panel spans the screen between the gutters, so rows keep their width.
const PHONE_MAX_PX = 640;

export function NotificationBell({
  align = "start",
  size = "sm",
  className,
}: NotificationBellProps) {
  const notifications = useNotifications();
  const t = useMessages("ui").notifications;
  const panelId = useId();
  const titleId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(0);

  const ready = notifications.status === "ready" ? notifications : null;
  const outcome = ready?.items.some(asksOutcome) ?? false;
  const list = useLazy(outcome ? listWithOutcome : notificationList, open);
  const userId = ready?.userId ?? null;
  const unread = ready?.unread ?? 0;

  useEffect(() => {
    if (open && userId && unread > 0) markAllSeen(userId);
  }, [open, userId, unread]);

  useEffect(() => {
    if (!open) return;
    const follow = () => place(triggerRef.current, panelRef.current, align);
    window.addEventListener("resize", follow);
    return () => window.removeEventListener("resize", follow);
  }, [open, align]);

  if (notifications.status === "signed_out") return null;

  function handleBeforeToggle(event: ToggleEvent<HTMLDivElement>) {
    const opening = event.newState === "open";
    if (opening) {
      place(triggerRef.current, event.currentTarget, align);
      setOpenedAt(Date.now());
    } else {
      forgetFresh();
    }
    setOpen(opening);
  }

  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    if (event.newState === "open") event.currentTarget.focus();
  }

  const close = () => panelRef.current?.hidePopover();
  const label = unread > 0 ? fmt(t.unread, { count: unread }) : t.title;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        popoverTarget={panelId}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        className={buttonClasses({
          variant: "ghost",
          size: size === "sm" ? "icon-sm" : "icon",
          className: cn("text-muted hover:text-ink aria-expanded:text-ink", className),
        })}
      >
        <span className="relative flex">
          <Bell aria-hidden className={size === "sm" ? "size-4" : "size-5"} />
          {unread > 0 ? (
            <span
              aria-hidden
              className={cn(
                "absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 font-mono text-[0.625rem]/4 font-medium text-white tabular-nums ring-2",
                size === "sm" ? "ring-(--canvas)" : "ring-surface",
              )}
            >
              {unread > 9 ? "9+" : unread}
            </span>
          ) : null}
        </span>
      </button>
      {/* No display utility on this element: it would override the browser's hidden state. */}
      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        role="dialog"
        aria-labelledby={titleId}
        tabIndex={-1}
        onBeforeToggle={handleBeforeToggle}
        onToggle={handleToggle}
        className="inset-auto m-0 w-90 animate-pop overflow-y-auto overscroll-contain pop-surface bg-surface text-ink focus-visible:outline-none"
      >
        <div className="sticky top-0 z-10 flex h-13 items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 backdrop-blur-sm">
          <h2 id={titleId} className="font-sans text-[15px]/5 font-semibold tracking-[-0.01em]">
            {t.title}
          </h2>
          {notifications.status === "ready" && notifications.items.length > 0 ? (
            <Link href={ROUTES.dashboardApplications} onClick={close} className={HEADER_KEY}>
              {t.openApplications}
              <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          ) : null}
        </div>
        {notifications.status === "loading" ? (
          <PanelSkeleton />
        ) : notifications.status === "error" ? (
          <div className="flex flex-col items-start gap-3 px-4 py-4">
            <p className="text-sm/6 text-muted">{t.loadFailed}</p>
            <Button size="sm" variant="secondary" onClick={notifications.retry}>
              {t.tryAgain}
            </Button>
          </div>
        ) : notifications.items.length === 0 ? (
          <div className="flex flex-col items-center px-6 pt-7 pb-6 text-center">
            <span className="art-panel relative flex size-14 items-center justify-center overflow-hidden rounded-2xl tint-mint">
              <OttoMark className="size-9" />
            </span>
            <p className="mt-4 max-w-64 text-sm/6 text-pretty text-muted">{t.empty}</p>
            <Link
              href={ROUTES.dashboardApplications}
              onClick={close}
              className={buttonClasses({ variant: "secondary", size: "sm", className: "mt-4" })}
            >
              {t.openApplications}
            </Link>
          </div>
        ) : list ? (
          <list.NotificationList
            items={notifications.items}
            fresh={notifications.fresh}
            now={openedAt}
            onNavigate={close}
          />
        ) : (
          <PanelSkeleton />
        )}
      </div>
    </>
  );
}

function PanelSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col divide-y divide-border">
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex items-center gap-3 px-4 py-3">
          <Skeleton className="size-8 shrink-0 rounded-[9px]" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-3 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function place(trigger: HTMLElement | null, panel: HTMLElement | null, align: "start" | "end") {
  if (!trigger || !panel) return;
  const rect = trigger.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const top = rect.bottom + OFFSET_PX;
  panel.style.top = `${top}px`;
  panel.style.maxHeight = `${Math.max(MIN_HEIGHT_PX, window.innerHeight - top - GUTTER_PX)}px`;
  if (align === "end") {
    const right =
      viewportWidth < PHONE_MAX_PX ? GUTTER_PX : Math.max(GUTTER_PX, viewportWidth - rect.right);
    panel.style.right = `${right}px`;
    panel.style.left = "auto";
    panel.style.maxWidth = `${viewportWidth - right - GUTTER_PX}px`;
  } else {
    const left = Math.max(GUTTER_PX, rect.left);
    panel.style.left = `${left}px`;
    panel.style.right = "auto";
    panel.style.maxWidth = `${viewportWidth - left - GUTTER_PX}px`;
  }
}
