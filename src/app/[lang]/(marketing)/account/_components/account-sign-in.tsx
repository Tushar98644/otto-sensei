"use client";

import { SignInForm } from "@/components/account/sign-in-form";
import { upgradeOffer } from "@/components/account/upgrade-offer";
import { useSignInWords } from "@/components/account/use-sign-in-words";
import type { Me } from "@/components/account/use-me";
import { OttoNote } from "@/components/mascot/otto-note";
import { upgradeHref } from "@/components/site/routes";
import type { BillingInterval, PaidPlanId } from "@/config/plans";
import { useMessages } from "@/i18n/client";
import { SECTION_TITLE_CLASSES } from "../../_components/section";
import { SignInCard } from "../../login/_components/sign-in-card";

export type AccountSignInProps = {
  billing: Me["billing"];
  plan: PaidPlanId | null;
  interval: BillingInterval | null;
  next: string | null;
  autoFocus: boolean;
  onSignedIn: () => void;
};

// data-sign-in lets the page drop its own heading and panel, so this reads like /login.
export function AccountSignIn({
  billing,
  plan,
  interval,
  next,
  autoFocus,
  onSignedIn,
}: AccountSignInProps) {
  const words = useMessages("account").view;
  const t = useSignInWords();
  const card =
    plan && billing.mode !== "disabled"
      ? upgradeOffer({
          current: "free",
          offer: billing.offer,
          picked: interval ?? "month",
          trial: billing.trial === true,
        }).cards.find((offered) => offered.plan === plan)
      : undefined;
  const title = card ? (card.trial ? t.upgrade.trial : t.upgrade.upgrade) : words.signIn;

  return (
    <div data-sign-in className="mx-auto flex w-full max-w-lg flex-col gap-8">
      <h1 className={SECTION_TITLE_CLASSES}>{title}</h1>
      <OttoNote live={false} message={card ? t.upgrade.otto : t.account} />
      <SignInCard>
        <SignInForm
          autoFocus={autoFocus}
          next={card ? upgradeHref(card.plan, card.interval, next) : undefined}
          onSignedIn={onSignedIn}
        />
      </SignInCard>
    </div>
  );
}
