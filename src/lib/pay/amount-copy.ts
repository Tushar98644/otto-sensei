import type { Locale } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { formatFor } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import type { PayAmount } from "./amounts";
import { DEFAULT_SCHEDULE, payIn, type WorkSchedule } from "./convert";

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

// What an hourly amount's page answers first. English searches ask about a year ("$25 an hour is how much a
// year"); the other languages are paid by the month and search for that ("20 reais a hora dá quanto no mês").
export const HOURLY_ANSWER: Record<Locale, "year" | "month"> = {
  en: "year",
  es: "month",
  "pt-BR": "month",
  fr: "month",
  de: "month",
};

// The full-time week each language's amount pages start from. France's legal week is 35 hours (151.67 a month).
const LOCALE_HOURS: Record<Locale, number> = { en: 40, es: 40, "pt-BR": 40, fr: 35, de: 40 };

export function scheduleFor(locale: Locale): WorkSchedule {
  return { ...DEFAULT_SCHEDULE, hoursPerWeek: LOCALE_HOURS[locale] };
}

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
  const pay = payIn(item.amount, item.period, scheduleFor(locale));
  return {
    amount: money(item.amount, locale),
    answer: item.period === "hour" ? money(pay.year, locale, false) : money(pay.hour, locale, true),
    month: money(pay.month, locale, false),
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
