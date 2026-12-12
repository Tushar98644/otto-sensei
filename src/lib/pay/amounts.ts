import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { payIn, type PayPeriod } from "./convert";

// The amounts people search as "$25 an hour is how much a year" or "60k a year is how much an hour", one page each.
export type PayAmount = {
  slug: string;
  amount: number;
  period: Extract<PayPeriod, "hour" | "year">;
};

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

// Search shows Otto's pages nearest the top for the less common amounts ($51 an hour, $165,000 a year), so the
// lists run every dollar and every thousand through the pay most people have, then in wider steps.
const HOURLY = [...range(7, 100, 1), ...range(105, 150, 5), 175, 200];
const YEARLY = [
  ...range(20_000, 150_000, 1_000),
  ...range(155_000, 300_000, 5_000),
  350_000,
  400_000,
  500_000,
];

export const PAY_AMOUNTS: readonly PayAmount[] = [
  ...HOURLY.map((amount) => ({ slug: `${amount}-an-hour`, amount, period: "hour" as const })),
  ...YEARLY.map((amount) => ({ slug: `${amount}-a-year`, amount, period: "year" as const })),
];

export function payAmountPath(slug: string): string {
  return `${SEO_PATHS.salaryCalculator}/${slug}`;
}

export function payAmountBySlug(slug: string): PayAmount | undefined {
  return PAY_AMOUNTS.find((item) => item.slug === slug);
}

// The amounts either side in the same list, for links between pages.
export function nearbyAmounts(item: PayAmount, each = 3): PayAmount[] {
  const same = PAY_AMOUNTS.filter((other) => other.period === item.period);
  const at = same.findIndex((other) => other.slug === item.slug);
  return same.slice(Math.max(0, at - each), at + each + 1).filter((other) => other !== item);
}

// Hours a week people ask about, from full time down to part time.
export const WEEKLY_HOURS = [40, 37.5, 35, 32, 30, 25, 20] as const;

export function amountAnswer(item: PayAmount): number {
  const pay = payIn(item.amount, item.period);
  return item.period === "hour" ? pay.year : pay.hour;
}
