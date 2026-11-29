import type { Metadata } from "next";
import { Suspense } from "react";
import k from "@/components/site-v2/kit.module.css";
import { UpgradePromptHost } from "@/components/account/upgrade-prompt";
import { getMessages, MessagesFor } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { SECTION_TITLE_CLASSES } from "../_components/section";
import { AccountSkeleton } from "./_components/account-skeleton";
import { AccountView } from "./_components/account-view";
import { ACCOUNT_PAGE_NAMESPACES } from "./namespaces";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("account");
  return { title: meta.title, robots: { index: false, follow: false } };
}

// The panel's cards (each a labelled region) are raised like the kit's cards.
const CARDS = "[&_[role=region]]:rounded-[20px] [&_[role=region]]:shadow-[var(--ring),var(--sh-1)]";

export default async function AccountPage() {
  const words = await getMessages("account");
  return (
    <div className="container-page py-16 sm:py-24">
      <div className="group/account mx-auto flex w-full max-w-5xl flex-col gap-8">
        <h1 className={cn(SECTION_TITLE_CLASSES, "group-has-data-sign-in/account:hidden")}>
          {words.heading}
        </h1>
        {/* An error narrows only the panel, so the heading stays where the loading page put it; sign-in swaps both for its own, like /login. */}
        <div
          className={cn(
            k.pnl,
            CARDS,
            "p-3 has-data-narrow:max-w-2xl has-data-sign-in:bg-none has-data-sign-in:p-0 has-data-sign-in:shadow-none has-data-sign-in:before:hidden sm:p-6",
          )}
        >
          <MessagesFor namespaces={ACCOUNT_PAGE_NAMESPACES}>
            <Suspense fallback={<AccountSkeleton words={words.skeleton} />}>
              <AccountView />
            </Suspense>
            <UpgradePromptHost />
          </MessagesFor>
        </div>
      </div>
    </div>
  );
}
