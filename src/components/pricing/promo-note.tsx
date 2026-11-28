"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import { formatFor } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import { api } from "@/lib/api/client";
import {
  parsePromoCode,
  PROMO_PARAM,
  promoCodeFromCookies,
  type PromoOffer,
} from "@/lib/billing/promo-code";
import { cn } from "@/lib/utils";
import { promoLine } from "./promo-line";

// The page is static, so the code comes from the address or the cookie a ?code= link left, checked live.
export function PromoNote({
  t,
  locale,
  className,
}: {
  t: Messages["promo"];
  locale: Locale;
  className?: string;
}) {
  const [offer, setOffer] = useState<PromoOffer | null>(null);

  useEffect(() => {
    const code =
      parsePromoCode(new URLSearchParams(window.location.search).get(PROMO_PARAM)) ??
      promoCodeFromCookies(document.cookie);
    if (!code) return;
    let live = true;
    api.promo(code).then(
      ({ promo }) => {
        if (live) setOffer(promo);
      },
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, []);

  if (!offer) return null;
  return (
    <p className={cn("text-center text-sm/6 font-medium text-pretty text-ink", className)}>
      {promoLine(t, formatFor(locale), offer)}
    </p>
  );
}
