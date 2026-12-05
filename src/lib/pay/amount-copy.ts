import type { Locale } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { formatFor } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import { amountAnswer, type PayAmount } from "./amounts";

export const PAY_CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD", "BRL", "INR"] as const;
export type PayCurrency = (typeof PAY_CURRENCIES)[number];

// The currency each language's pages and calculator start in.
export const LOCALE_CURRENCY: Record<Locale, PayCurrency> = {
  en: "USD",
  es: "EUR",
  "pt-BR": "BRL",
  fr: "EUR",
  de: "EUR",
};

// Whole amounts without cents; hourly answers keep two places, as people quote them.
export function money(value: number, locale: Locale, cents = !Number.isInteger(value)): string {
  const digits = cents ? 2 : 0;
  return formatFor(locale).currency(value, LOCALE_CURRENCY[locale], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export type AmountWords = Messages["salaryCalculator"]["amount"];

export function amountValues(item: PayAmount, locale: Locale) {
  return {
    amount: money(item.amount, locale),
    answer: money(amountAnswer(item), locale, item.period === "year"),
  };
}

export function amountLabel(t: AmountWords, item: PayAmount, locale: Locale): string {
  return fmt(item.period === "hour" ? t.labelHour : t.labelYear, amountValues(item, locale));
}

export function amountMeta(t: AmountWords, item: PayAmount, locale: Locale) {
  const values = amountValues(item, locale);
  const hour = item.period === "hour";
  return {
    title: fmt(hour ? t.titleHour : t.titleYear, values),
    description: fmt(hour ? t.descriptionHour : t.descriptionYear, values),
    answer: fmt(hour ? t.answerHour : t.answerYear, values),
  };
}
