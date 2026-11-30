"use client";

import { Clock, TriangleExclamationPoint } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useBillingRedirect } from "@/components/account/use-billing-redirect";
import type { Me } from "@/components/account/use-me";
import { ROUTES } from "@/components/site/routes";
import { useNow } from "@/components/studio/use-now";
import { Button } from "@/components/ui/button";
import { whenIdle } from "@/components/ui/lazy";
import { loadOtto, useLoadedOtto } from "@/components/mascot/lazy-otto";
import { useFormat, useMessages } from "@/i18n/client";
import type { SessionUser } from "@/lib/auth/types";
import { planSlip } from "./plan-slip";

export function SidebarPlan({
  user,
  me,
  onUpgrade,
}: {
  user: SessionUser;
  me: Me | null;
  onUpgrade: () => void;
}) {
  const t = useMessages("dashboard");
  const format = useFormat();
  const now = useNow();
  const portal = useBillingRedirect("portal");
  const slip = planSlip(user, me?.billing, now, t, format);
  if (!slip) return null;

  if (slip.kind === "offer") return <OfferCard label={slip.label} onUpgrade={onUpgrade} />;

  if (slip.kind === "trial") {
    return (
      <p className="flex h-9 items-center gap-2.5 px-2.5 text-sm text-muted">
        <Clock aria-hidden className="size-4 shrink-0" />
        <span>
          {slip.label}
          <span aria-hidden> · </span>
          <Link
            href={`${ROUTES.dashboardAccount}#plan`}
            className="font-medium text-ink underline decoration-border-strong underline-offset-4 hover:decoration-ink"
          >
            {t.plan.manage}
            <span className="sr-only">{t.plan.manageTrial}</span>
          </Link>
        </span>
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-warn-soft p-3">
      <p className="flex items-start gap-2 text-sm/5 font-medium text-warn-ink">
        <TriangleExclamationPoint aria-hidden className="mt-0.5 size-4 shrink-0 text-warn" />
        {t.plan.paymentFailed}
      </p>
      <Button
        variant="secondary"
        size="sm"
        loading={portal.pending}
        onClick={() => void portal.go()}
        className="w-full"
      >
        {slip.label}
      </Button>
    </div>
  );
}

function OfferCard({ label, onUpgrade }: { label: string; onUpgrade: () => void }) {
  const { otto } = useMessages("upgrade");
  const mascot = useLoadedOtto();
  useEffect(() => whenIdle(() => void loadOtto()), []);
  return (
    <div className="rounded-2xl bg-surface p-1.5 shadow-[0_0_0_1px_rgb(11_18_15/0.06),0_1px_2px_rgb(11_18_15/0.05),0_10px_24px_-14px_rgb(11_18_15/0.18)]">
      <div className="art-panel relative flex items-center gap-2.5 overflow-hidden rounded-[11px] py-2.5 pr-3 pl-2 tint-mint">
        <span aria-hidden className="flex size-11 shrink-0 items-end justify-center">
          {mascot ? <mascot.Otto pose="wave" size={44} animated={false} /> : null}
        </span>
        <p className="text-xs/[1.45] text-pretty text-muted">{otto.pitch}</p>
      </div>
      <Button size="sm" onClick={onUpgrade} className="mt-1.5 w-full">
        {label}
      </Button>
    </div>
  );
}
