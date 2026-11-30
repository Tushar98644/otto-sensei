"use client";

import {
  ArrowUpRight,
  LayoutDashboard,
  LifeBuoy,
  LogIn,
  LogOut,
  MessageSquare,
  Search,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AccountHeader } from "@/components/account/account-header";
import { useSignedOutNote } from "@/components/account/use-sign-in-words";
import { refreshMe, useMe } from "@/components/account/use-me";
import {
  openCommandPalette,
  useCommandPaletteAvailable,
} from "@/components/dashboard/command-palette-store";
import { trialLeft } from "@/components/dashboard/plan-slip";
import { LazyFeedbackDialog } from "@/components/feedback/lazy-feedback-dialog";
import { accountSectionHref } from "@/components/setup/links";
import { ROUTES } from "@/components/site/routes";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { BRAND } from "@/config/brand";
import { PLANS } from "@/config/plans";
import { useFormat, useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import type { SessionUser } from "@/lib/auth/types";
import { signOutAndRelease } from "@/lib/sync/use-cloud-sync";
import { cn } from "@/lib/utils";
import { Popover, usePopover } from "./popover";
import { useNow } from "./use-now";

// 32px rows with 14px icons, as in the sidebar's account menu (44px on touch screens).
const ITEM =
  "flex h-8 w-full items-center gap-2.5 rounded-lg px-2 text-left text-[13.5px]/5 text-ink transition-colors hover:bg-ink/[0.045] focus-visible:bg-ink/[0.045] focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ink/20 disabled:opacity-60 pointer-coarse:h-11";
const ICON = "size-3.5 shrink-0 stroke-[1.5] text-muted";
const SEPARATOR = "-mx-1.5 my-1.5 w-auto bg-ink/[0.06]";

export type AccountMenuProps = {
  onSignIn: () => void;
};

// The dashboard's phone bar renders this menu too; both layouts send accountMenu.
function useAccountMenuCopy() {
  return useMessages("accountMenu");
}

export function AccountMenu({ onSignIn }: AccountMenuProps) {
  const { user, loading } = useMe();
  // Lives outside the popover, which unmounts its content when it closes.
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const t = useAccountMenuCopy();

  if (!user) {
    if (loading) return <Skeleton className="h-11 w-24 shrink-0 rounded-lg" />;
    return (
      <Button variant="secondary" onClick={onSignIn} className="shrink-0">
        <LogIn />
        {t.signIn}
      </Button>
    );
  }

  return (
    <>
      <Popover
        label={t.label}
        align="end"
        triggerLabel={fmt(t.trigger, { email: user.email })}
        triggerClassName="flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-ink/6 aria-expanded:bg-ink/6"
        trigger={
          <span
            aria-hidden
            className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-medium text-white uppercase app:bg-linear-to-br app:from-[#d6ecdf] app:to-[#9fd3b6] app:font-semibold app:text-primary app:shadow-[var(--ring)]"
          >
            {user.email.trim().charAt(0) || <UserRound className="size-4" />}
          </span>
        }
        className="w-68 animate-menu-in [--menu-rise:-4px] app:pop-surface"
      >
        <AccountPanel user={user} onFeedback={() => setFeedbackOpen(true)} />
      </Popover>
      <LazyFeedbackDialog open={feedbackOpen} onOpenChange={setFeedbackOpen} />
    </>
  );
}

function AccountPanel({ user, onFeedback }: { user: SessionUser; onFeedback: () => void }) {
  const { close } = usePopover();
  const [signingOut, setSigningOut] = useState(false);
  const searchable = useCommandPaletteAvailable();
  const plan = PLANS[user.plan];
  const t = useAccountMenuCopy();
  const signedOutNote = useSignedOutNote();
  const format = useFormat();
  const now = useNow();
  const trial = trialLeft(user, now, t, format);

  async function signOut() {
    setSigningOut(true);
    try {
      const { kept } = await signOutAndRelease(user.id);
      await refreshMe();
      close();
      toast({ title: t.signedOut, description: signedOutNote(kept), variant: "success" });
    } catch {
      toast({ title: t.signOutFailed, description: t.signOutFailedNote, variant: "error" });
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="flex flex-col">
      <AccountHeader
        email={user.email}
        plan={fmt(trial ? t.trialPlan : t.plan, { plan: plan.name })}
        planNote={trial}
        label={t.signedInAs}
      />
      <Separator className={SEPARATOR} />
      <Link href={ROUTES.dashboard} className={ITEM} onClick={close}>
        <LayoutDashboard aria-hidden className={ICON} />
        {t.dashboard}
      </Link>
      <Link href={ROUTES.dashboardAccount} className={ITEM} onClick={close}>
        <UserRound aria-hidden className={ICON} />
        {t.account}
      </Link>
      <Link href={accountSectionHref("work")} className={ITEM} onClick={close}>
        <SlidersHorizontal aria-hidden className={ICON} />
        {t.work}
      </Link>
      <Separator className={SEPARATOR} />
      {searchable ? (
        <button
          type="button"
          className={ITEM}
          onClick={() => {
            close();
            openCommandPalette();
          }}
        >
          <Search aria-hidden className={ICON} />
          {t.search}
        </button>
      ) : null}
      <a
        href={`mailto:${BRAND.supportEmail}`}
        aria-label={fmt(t.help, { email: BRAND.supportEmail })}
        className={ITEM}
        onClick={close}
      >
        <LifeBuoy aria-hidden className={ICON} />
        <span className="flex-1">{t.helpLabel}</span>
        <ArrowUpRight aria-hidden className="size-3.5 shrink-0 stroke-[1.5] text-subtle" />
      </a>
      <button
        type="button"
        className={ITEM}
        onClick={() => {
          close();
          onFeedback();
        }}
      >
        <MessageSquare aria-hidden className={ICON} />
        {t.feedback}
      </button>
      <Separator className={SEPARATOR} />
      <button
        type="button"
        className={cn(ITEM, "text-muted hover:text-ink focus-visible:text-ink")}
        onClick={signOut}
        disabled={signingOut}
      >
        {signingOut ? (
          <Spinner className="size-3.5 text-muted" />
        ) : (
          <LogOut aria-hidden className={ICON} />
        )}
        {signingOut ? t.signingOut : t.signOut}
      </button>
    </div>
  );
}
