"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { intlLocale, type Locale } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { formatFor } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import { LOCALE_CURRENCY, PAY_CURRENCIES, type PayCurrency } from "@/lib/pay/amount-copy";
import {
  DEFAULT_SCHEDULE,
  PAY_PERIODS,
  SCHEDULE_LIMITS,
  payIn,
  validSchedule,
  type PayPeriod,
  type WorkSchedule,
} from "@/lib/pay/convert";

// Reads an amount the way the page's language writes it: the other mark and spaces only group digits.
export function parseAmount(text: string, decimal: "." | "," = "."): number | null {
  const group = decimal === "." ? "," : ".";
  const plain = text
    .replace(/[\s\u00a0\u202f]/g, "")
    .split(group)
    .join("")
    .replace(decimal, ".")
    .replace(/^[^\d.]+|[^\d.]+$/g, "");
  const value = Number(plain);
  return plain && Number.isFinite(value) && value > 0 ? value : null;
}

function decimalMark(locale: Locale): "." | "," {
  const part = new Intl.NumberFormat(intlLocale(locale))
    .formatToParts(1.5)
    .find((p) => p.type === "decimal");
  return part?.value === "," ? "," : ".";
}

const SCHEDULE_KEYS = ["hoursPerWeek", "daysPerWeek", "weeksPerYear"] as const;

export function SalaryCalculatorTool({
  t,
  locale,
  initial,
}: {
  t: Messages["salaryCalculator"]["tool"];
  locale: Locale;
  // An amount page opens the calculator on its own amount, written the way the page's language writes numbers.
  initial?: { amount: string; period: PayPeriod; hoursPerWeek?: number };
}) {
  const format = formatFor(locale);
  const [amount, setAmount] = useState(initial?.amount ?? "");
  const [period, setPeriod] = useState<PayPeriod>(initial?.period ?? "year");
  const [currency, setCurrency] = useState<PayCurrency>(LOCALE_CURRENCY[locale]);
  const [schedule, setSchedule] = useState<Record<keyof WorkSchedule, string>>({
    hoursPerWeek: String(initial?.hoursPerWeek ?? DEFAULT_SCHEDULE.hoursPerWeek),
    daysPerWeek: String(DEFAULT_SCHEDULE.daysPerWeek),
    weeksPerYear: String(DEFAULT_SCHEDULE.weeksPerYear),
  });

  const parsed: WorkSchedule = {
    hoursPerWeek: Number(schedule.hoursPerWeek),
    daysPerWeek: Number(schedule.daysPerWeek),
    weeksPerYear: Number(schedule.weeksPerYear),
  };
  const scheduleOk = validSchedule(parsed);
  const value = parseAmount(amount, decimalMark(locale));
  const pay = value !== null && scheduleOk ? payIn(value, period, parsed) : null;
  const labels = { hoursPerWeek: t.hours, daysPerWeek: t.days, weeksPerYear: t.weeks };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto]">
        <Field label={t.amount}>
          <Input
            inputMode="decimal"
            autoComplete="off"
            placeholder={t.amountPlaceholder}
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </Field>
        <Field label={t.period}>
          <Select value={period} onChange={(event) => setPeriod(event.target.value as PayPeriod)}>
            {PAY_PERIODS.map((key) => (
              <option key={key} value={key}>
                {t.periods[key]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label={t.currency}>
          <Select
            value={currency}
            onChange={(event) => setCurrency(event.target.value as PayCurrency)}
          >
            {PAY_CURRENCIES.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {SCHEDULE_KEYS.map((key) => (
          <Field
            key={key}
            label={labels[key]}
            hint={key === "weeksPerYear" ? t.weeksHint : undefined}
          >
            <Input
              type="number"
              inputMode="decimal"
              min={SCHEDULE_LIMITS[key].min}
              max={SCHEDULE_LIMITS[key].max}
              step="any"
              value={schedule[key]}
              invalid={!scheduleOk && !validSchedule({ ...DEFAULT_SCHEDULE, [key]: parsed[key] })}
              onChange={(event) => setSchedule((now) => ({ ...now, [key]: event.target.value }))}
            />
          </Field>
        ))}
      </div>

      <section aria-live="polite" className="rounded-2xl border border-border bg-surface-muted p-5">
        <h2 className="text-base font-semibold text-ink">{t.result.title}</h2>
        {!scheduleOk ? (
          <p className="mt-2 text-sm font-medium text-fail-ink">{t.invalid}</p>
        ) : pay ? (
          <>
            <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {PAY_PERIODS.map((key) => (
                <div
                  key={key}
                  className="flex items-baseline justify-between gap-4 border-b border-border pb-2"
                >
                  <dt className="text-sm text-muted">{t.result.rows[key]}</dt>
                  <dd className="text-lg font-semibold text-ink tabular-nums">
                    {format.currency(pay[key], currency, {
                      maximumFractionDigits: key === "hour" ? 2 : 0,
                      minimumFractionDigits: key === "hour" ? 2 : 0,
                    })}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted">
              {fmt(t.result.note, {
                hours: format.number(parsed.hoursPerWeek),
                weeks: format.number(parsed.weeksPerYear),
              })}
            </p>
          </>
        ) : (
          <p className="mt-2 text-sm text-muted">{t.empty}</p>
        )}
      </section>
    </div>
  );
}
