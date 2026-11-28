import { PLANS, PRO_TRIAL } from "@/config/plans";
import { fmt } from "@/i18n/fmt";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import type { PromoOff, PromoOffer } from "@/lib/billing/promo-code";

const DATE: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
};

function dollars(format: Format, cents: number): string {
  const whole = cents % 100 === 0;
  return format.currency(cents / 100, "USD", whole ? { maximumFractionDigits: 0 } : undefined);
}

function dealText(t: Messages["promo"], format: Format, off: PromoOff, plans: string): string {
  if (off.kind === "amount") {
    return fmt(t.deal.amount, { amount: dollars(format, off.cents), plans });
  }
  const percent = format.number(off.percent / 100, { style: "percent", maximumFractionDigits: 2 });
  return fmt(t.deal.percent, { percent, plans });
}

// One line, every fact from the offer: no expiry, cap or audience unless Dodo set one.
export function promoLine(t: Messages["promo"], format: Format, offer: PromoOffer): string {
  const plans = format.list(offer.plans.map((plan) => PLANS[plan].name));
  const deal = dealText(t, format, offer.off, plans);
  const cycles =
    offer.cycles === null
      ? t.cycles.always
      : format.plural(t.cycles[offer.interval ?? "period"], offer.cycles);
  const parts = [fmt(t.line, { code: offer.code, deal, cycles })];
  if (offer.off.kind === "percent" && offer.off.capCents !== null) {
    parts.push(fmt(t.cap, { cap: dollars(format, offer.off.capCents) }));
  }
  if (offer.customers === "new") parts.push(t.newCustomers);
  if (offer.customers === "existing") parts.push(t.existingCustomers);
  if (offer.trial === false) {
    parts.push(fmt(t.noTrial, { price: dollars(format, PRO_TRIAL.priceUsd * 100) }));
  }
  if (offer.expiresAt) {
    parts.push(fmt(t.ends, { date: format.date(Date.parse(offer.expiresAt), DATE) }));
  }
  return parts.join(" ");
}
