import { describe, expect, it } from "vitest";
import {
  PAY_AMOUNTS,
  amountAnswer,
  nearbyAmounts,
  payAmountBySlug,
  payAmountPath,
} from "./amounts";

describe("pay amount pages", () => {
  it("covers hourly and yearly amounts with unique slugs", () => {
    const slugs = PAY_AMOUNTS.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toContain("25-an-hour");
    expect(slugs).toContain("60000-a-year");
    expect(slugs).toContain("300000-a-year");
    expect(payAmountPath("25-an-hour")).toBe("/salary-to-hourly-calculator/25-an-hour");
  });

  it("answers the question each page asks", () => {
    expect(amountAnswer(payAmountBySlug("25-an-hour")!)).toBe(52_000);
    expect(amountAnswer(payAmountBySlug("60000-a-year")!)).toBeCloseTo(28.846, 2);
  });

  it("links to neighbours in the same list only", () => {
    const near = nearbyAmounts(payAmountBySlug("7-an-hour")!);
    expect(near.map((item) => item.slug)).toEqual(["8-an-hour", "9-an-hour", "10-an-hour"]);
    expect(
      nearbyAmounts(payAmountBySlug("60000-a-year")!).every((item) => item.period === "year"),
    ).toBe(true);
  });
});
