import { isTrialing, PLANS, PRO_TRIAL } from "@/config/plans";
import type { SessionUser } from "@/lib/auth/types";
import { fmt } from "@/i18n/format";
import type { Format } from "@/i18n/intl";
import type { PluralForms } from "@/i18n/types";
import { trialPrice } from "@/lib/billing/prices";
import type { DashboardMessages } from "./i18n";

const DAY_MS = 24 * 60 * 60 * 1000;

type SlipBilling = {
  offer: { pro: readonly unknown[] };
  trial?: boolean;
  paymentIssue?: boolean;
};

type PlanSlip = { kind: "payment" | "trial" | "offer"; label: string };

export function offerLabel(trialOnOffer: boolean, t: DashboardMessages): string {
  const plan = PLANS[PRO_TRIAL.plan].name;
  return trialOnOffer
    ? fmt(t.plan.tryFor, { plan, price: trialPrice() })
    : fmt(t.plan.upgradeTo, { plan });
}

// "7 days left" while a trial runs, or null; the clock reads 0 until the page has hydrated.
export function trialLeft(
  user: Pick<SessionUser, "plan" | "trialEndsAt">,
  now: number,
  copy: { daysLeft: PluralForms; endsToday: string },
  format: Format,
): string | null {
  if (!isTrialing(user) || user.trialEndsAt == null || now <= 0) return null;
  const days = Math.ceil((user.trialEndsAt - now) / DAY_MS);
  return days > 0 ? format.plural(copy.daysLeft, days) : copy.endsToday;
}

// One line per state, so the sidebar never carries more than one plan nudge.
export function planSlip(
  user: Pick<SessionUser, "plan" | "trialEndsAt">,
  billing: SlipBilling | null | undefined,
  now: number,
  t: DashboardMessages,
  format: Format,
): PlanSlip | null {
  if (!billing) return null;
  if (billing.paymentIssue) return { kind: "payment", label: t.plan.fixPayment };
  if (isTrialing(user) && user.trialEndsAt != null) {
    const label = trialLeft(user, now, t.plan, format);
    return label ? { kind: "trial", label } : null;
  }
  if (user.plan !== "free" || billing.offer[PRO_TRIAL.plan].length === 0) return null;
  return { kind: "offer", label: offerLabel(billing.trial === true, t) };
}
