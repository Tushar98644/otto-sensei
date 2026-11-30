"use client";

import {
  ChevronsUpDown,
  CircleArrowUp,
  CreditCard,
  LifeBuoy,
  LogOut,
  Search,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AccountAvatar, AccountHeader } from "@/components/account/account-header";
import { useSignedOutNote } from "@/components/account/use-sign-in-words";
import { errorMessage } from "@/components/account/errors";
import { useProTools } from "@/components/account/pro-tools";
import { LazyUpgradeDialog } from "@/components/account/lazy-dialogs";
import { patchMe, refreshMe, type Me } from "@/components/account/use-me";
import { FeedbackButton } from "@/components/feedback/feedback-button";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { accountSectionHref } from "@/components/setup/links";
import { ROUTES } from "@/components/site/routes";
import { OttoIcon } from "@/components/site-v2/brand";
import { useNow } from "@/components/studio/use-now";
import { Menu } from "@/components/ui/menu";
import { ProMark } from "@/components/ui/pro-mark";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { BRAND } from "@/config/brand";
import { nextPlan, PLANS } from "@/config/plans";
import { useFormat, useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import type { SessionUser } from "@/lib/auth/types";
import { useStudioStore } from "@/lib/store/resume-store";
import { signOutAndRelease } from "@/lib/sync/use-cloud-sync";
import { cn } from "@/lib/utils";
import { openCommandPalette, useCommandPaletteShortcut } from "./command-palette-store";
import { FocusMusicToggle } from "./focus-music/focus-music-toggle";
import { useHoverIntent, useSettled } from "./hover-intent";
import type { DashboardMessages } from "./i18n";
import { NewResumeMenu } from "./new-resume-menu";
import { LinkPending } from "./link-pending";
import { APP_NAV, APP_NAV_FOOTER, isCurrent, showsProMark, type AppNavItem } from "./nav";
import { offerLabel, trialLeft } from "./plan-slip";
import { preloadPageCode } from "./page-code";
import { prefetchPageData } from "./prefetch";
import { SidebarPlan } from "./sidebar-plan";
import type { StudioActions } from "./use-studio-actions";

type Upgrade = { label: string; open: () => void };

// The 215px row can't fit the wordmark and two 44px keys, so they stay 36px on touch screens too.
const CHROME_KEY = "pointer-coarse:size-9";

// The current page's row: a white pill raised off the canvas.
const RAISED =
  "bg-surface shadow-[0_0_0_1px_rgb(11_18_15/0.07),0_1px_2px_rgb(11_18_15/0.06),0_6px_14px_-8px_rgb(11_18_15/0.16)]";

const QUIET_ROW = "rounded-[10px] font-normal hover:bg-ink/[0.045] [&>svg]:text-subtle";

export function Sidebar({
  user,
  me,
  actions,
}: {
  user: SessionUser;
  me: Me | null;
  actions: StudioActions;
}) {
  const t = useMessages("dashboard");
  const pathname = usePathname();
  const resumeCount = useStudioStore((s) => s.order.length);
  const proTools = useProTools();
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const next = nextPlan(user.plan);
  const nextOnSale = next !== null && (me?.billing.offer[next].length ?? 0) > 0;
  const upgrade: Upgrade | null =
    next && nextOnSale
      ? {
          label:
            user.plan === "free"
              ? offerLabel(me?.billing.trial === true, t)
              : fmt(t.shell.upgradeTo, { plan: PLANS[next].name }),
          open: () => setUpgradeOpen(true),
        }
      : null;

  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col overflow-y-auto pt-4 pr-2.5 pb-3 pl-3 lg:flex">
      <div className="flex items-center justify-between">
        <Link
          href={ROUTES.dashboard}
          aria-label={fmt(t.shell.brandHome, { brand: BRAND.name })}
          className="flex h-10 items-center gap-2.5 rounded-lg px-1.5"
        >
          <BrandIcon />
          <span className="font-display text-base/none font-semibold tracking-[-0.022em] whitespace-nowrap text-ink">
            {BRAND.name}
          </span>
        </Link>
        <div className="flex items-center">
          <FocusMusicToggle className={CHROME_KEY} />
          <NotificationBell className={CHROME_KEY} />
        </div>
      </div>

      <NewResumeMenu actions={actions} className="mt-6 h-10 w-full" />

      <nav aria-label={t.shell.nav} className="mt-6 flex flex-col gap-1">
        {APP_NAV.map((item) => (
          <SidebarLink
            key={item.href}
            item={item}
            user={user}
            pathname={pathname}
            pro={showsProMark(item, proTools)}
            count={item.href === ROUTES.dashboardResumes && resumeCount > 0 ? resumeCount : null}
          />
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3 pt-6">
        <div className="flex flex-col gap-0.5 border-t border-ink/[0.07] pt-3">
          <nav aria-label={t.shell.morePages} className="flex flex-col gap-0.5">
            {APP_NAV_FOOTER.map((item) => (
              <SidebarLink
                key={item.href}
                item={item}
                user={user}
                pathname={pathname}
                pro={false}
                count={null}
                quiet
              />
            ))}
          </nav>
          <FeedbackButton className={QUIET_ROW} />
        </div>
        <SidebarPlan user={user} me={me} onUpgrade={() => setUpgradeOpen(true)} />
        <AccountRow user={user} upgrade={upgrade} t={t} />
      </div>
      {nextOnSale ? <LazyUpgradeDialog open={upgradeOpen} onOpenChange={setUpgradeOpen} /> : null}
    </aside>
  );
}

function SidebarLink({
  item,
  user,
  pathname,
  pro,
  count: total,
  quiet = false,
}: {
  item: AppNavItem;
  user: SessionUser;
  pathname: string;
  pro: boolean;
  count: number | null;
  quiet?: boolean;
}) {
  const { nav } = useMessages("dashboard");
  const format = useFormat();
  const current = isCurrent(item, pathname);
  // Each page comes in full once this one has settled, so a click needs no server trip; data waits for intent.
  const settled = useSettled();
  const [intent, setIntent] = useState(false);
  const intentHandlers = useHoverIntent(() => {
    setIntent(true);
    prefetchPageData(item.href, user);
    preloadPageCode(item.href);
  });
  return (
    <Link
      href={item.href}
      prefetch={item.eager || settled || intent}
      {...intentHandlers}
      aria-current={current ? "page" : undefined}
      data-tour={item.tour}
      className={cn(
        "group flex h-9 shrink-0 items-center gap-2.5 rounded-[10px] px-2.5 text-sm tracking-[-0.006em] transition-[background-color,color,box-shadow] duration-150",
        quiet ? "font-normal" : "font-medium",
        current ? cn("text-ink", RAISED) : "text-muted hover:bg-ink/[0.045] hover:text-ink",
      )}
    >
      <item.icon
        className={cn(
          "size-4 transition-colors",
          current ? "text-pass" : "text-subtle group-hover:text-muted",
        )}
        strokeWidth={current ? 2.25 : 2}
        aria-hidden
      />
      <span className="flex-1">{nav[item.key]}</span>
      <LinkPending />
      {total !== null ? (
        <span
          className={cn(
            "font-mono text-[11px] tabular-nums",
            current ? "text-muted" : "text-subtle",
          )}
        >
          <span className="sr-only">(</span>
          {format.number(total)}
          <span className="sr-only">)</span>
        </span>
      ) : null}
      {pro ? <ProMark className="font-mono text-[11px] font-normal text-subtle/80" /> : null}
    </Link>
  );
}

function planLine(user: SessionUser, t: DashboardMessages): string {
  if (user.plan === "free") return t.shell.freePlan;
  const name = PLANS[user.plan].name;
  return user.trialEndsAt ? fmt(t.shell.trialPlan, { plan: name }) : name;
}

function AccountRow({
  user,
  upgrade,
  t,
}: {
  user: SessionUser;
  upgrade: Upgrade | null;
  t: DashboardMessages;
}) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const shortcut = useCommandPaletteShortcut();
  const signedOutNote = useSignedOutNote();
  const format = useFormat();
  const now = useNow();

  async function signOut() {
    setSigningOut(true);
    // Also clears the account's backed-up resumes from this browser, for shared computers.
    const signedOut = await signOutAndRelease(user.id).catch((error: unknown) => {
      setSigningOut(false);
      toast({ title: t.shell.signOutFailed, description: errorMessage(error), variant: "error" });
      return null;
    });
    if (!signedOut) return;
    patchMe({ user: null, usage: null, period: null });
    toast({ title: t.shell.signedOut, description: signedOutNote(signedOut.kept) });
    void refreshMe();
  }

  return (
    <Menu
      label={t.shell.accountMenu}
      triggerLabel={fmt(t.shell.accountMenuFor, { email: user.email })}
      triggerClassName="flex h-13 w-full items-center gap-2.5 rounded-xl px-2 text-left transition-[background-color,box-shadow] hover:bg-ink/[0.045] aria-expanded:bg-surface aria-expanded:shadow-[0_0_0_1px_rgb(11_18_15/0.07),0_1px_2px_rgb(11_18_15/0.06)]"
      className="w-68 animate-menu-in"
      compact
      header={
        <AccountHeader
          email={user.email}
          plan={planLine(user, t)}
          planNote={trialLeft(user, now, t.plan, format)}
        />
      }
      trigger={
        <>
          <AccountAvatar email={user.email} className="size-8 text-[13px]" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm/5 font-medium text-ink">{user.email}</span>
            <span className="mt-0.5 block truncate font-mono text-[11px]/4 tracking-[0.02em] text-subtle">
              {planLine(user, t)}
            </span>
          </span>
          {signingOut ? (
            <Spinner className="text-muted" />
          ) : (
            <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-muted" />
          )}
        </>
      }
      items={[
        "separator",
        {
          label: t.shell.account,
          icon: UserRound,
          onSelect: () => router.push(ROUTES.dashboardAccount),
        },
        {
          label: t.shell.workRights,
          icon: SlidersHorizontal,
          onSelect: () => router.push(accountSectionHref("work")),
        },
        "separator",
        ...(upgrade
          ? [
              {
                label: upgrade.label,
                icon: CircleArrowUp,
                tone: "accent" as const,
                onSelect: upgrade.open,
              },
            ]
          : []),
        {
          label: t.shell.pricing,
          icon: CreditCard,
          onSelect: () => router.push(ROUTES.pricing),
        },
        "separator",
        {
          label: t.shell.search,
          icon: Search,
          shortcut: shortcut || undefined,
          onSelect: openCommandPalette,
        },
        {
          label: t.shell.helpLabel,
          ariaLabel: fmt(t.shell.help, { email: BRAND.supportEmail }),
          icon: LifeBuoy,
          external: true,
          onSelect: () => window.location.assign(`mailto:${BRAND.supportEmail}`),
        },
        "separator",
        {
          label: signingOut ? t.shell.signingOut : t.shell.signOut,
          icon: LogOut,
          tone: "muted",
          disabled: signingOut,
          onSelect: () => void signOut(),
        },
      ]}
    />
  );
}

// The public pages' brand lockup (site-v2 SiteBrand): the otter app icon in a ringed square.
export function BrandIcon() {
  return (
    <span className="flex size-7 shrink-0 overflow-hidden rounded-lg shadow-[var(--ring)]">
      <OttoIcon size={28} eager />
    </span>
  );
}
