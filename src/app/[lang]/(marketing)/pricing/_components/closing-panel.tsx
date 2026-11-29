"use client";

import type { ReactNode } from "react";
import { OttoIcon } from "@/components/site-v2/brand";
import { siteButton } from "@/components/site-v2/button";
import k from "@/components/site-v2/kit.module.css";
import { IntentLink } from "@/components/site/intent-link";
import { ROUTES } from "@/components/site/routes";
import type { BillingInterval, PaidPlanId } from "@/config/plans";
import type { Locale } from "@/i18n/config";
import { formatFor } from "@/i18n/intl";
import { cn } from "@/lib/utils";
import { closingCta, type PlanMessages } from "../../_components/plan-ctas";
import { usePlanViewer } from "../../_components/pricing-plans";

export function ClosingPanel({
  t,
  locale,
  studioLabel,
  offer,
  trial: trialOnSale,
  before,
  className,
}: {
  t: PlanMessages;
  locale: Locale;
  studioLabel: string;
  offer: Record<PaidPlanId, readonly BillingInterval[]>;
  trial: boolean;
  // Drawn only with the panel, so a viewer with nothing left to buy sees no empty band either.
  before?: ReactNode;
  className?: string;
}) {
  const { viewer, trial } = usePlanViewer();
  const cta = closingCta({
    t,
    format: formatFor(locale),
    offer,
    trial: trial ?? trialOnSale,
    viewer,
  });
  if (!cta) return null;
  return (
    <>
      {before}
      <div className={className}>
        <div className={cn(k.cta, "gap-8 py-16 sm:py-20")}>
          <span className={k.otter}>
            <OttoIcon size={60} />
          </span>
          <div className={k.ctas}>
            <IntentLink href={cta.href} className={siteButton({ size: "lg" })}>
              {cta.label}
            </IntentLink>
            <IntentLink
              href={ROUTES.studio}
              className={siteButton({ variant: "ghost", size: "lg" })}
            >
              {studioLabel}
            </IntentLink>
          </div>
        </div>
      </div>
    </>
  );
}
