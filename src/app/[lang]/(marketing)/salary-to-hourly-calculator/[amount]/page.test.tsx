import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { setRootLang } from "@/i18n/testing";
import { seoPages } from "@/lib/seo-pages/pages";
import PayAmountPage, { generateMetadata, generateStaticParams } from "./page";

afterEach(() => setRootLang("en"));

const params = (amount: string) => ({ params: Promise.resolve({ amount }) });
const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

describe("a pay amount page", () => {
  it("asks and answers its own question", async () => {
    const metadata = await generateMetadata(params("60000-a-year"));
    expect(metadata.title).toBe("$60,000 a year is how much an hour?");
    expect(metadata.alternates?.canonical).toBe("/salary-to-hourly-calculator/60000-a-year");
    const words = text(renderToStaticMarkup(await PayAmountPage(params("60000-a-year"))));
    expect(words).toContain("$60,000 a year is $28.85 an hour.");
    expect(words).toContain("$5,000");
  });

  it("turns an hourly rate into a year, with part-time hours", async () => {
    const words = text(renderToStaticMarkup(await PayAmountPage(params("25-an-hour"))));
    expect(words).toContain("$25 an hour is $52,000 a year.");
    expect(words).toContain("$39,000");
    expect(words).toContain("$26 an hour");
  });

  it("writes amounts in the page's language and currency", async () => {
    setRootLang("de");
    const metadata = await generateMetadata(params("60000-a-year"));
    expect(String(metadata.title)).toMatch(/^60\.000\s€ im Jahr/);
    expect(metadata.robots).toBeUndefined();
    expect(metadata.alternates?.languages).toMatchObject({
      de: "/de/salary-to-hourly-calculator/60000-a-year",
      "x-default": "/salary-to-hourly-calculator/60000-a-year",
    });
  });

  it("is in the sitemap list once per amount", () => {
    const paths = seoPages().map((page) => page.path);
    for (const { amount } of generateStaticParams()) {
      expect(paths.filter((path) => path.endsWith(`/${amount}`))).toHaveLength(1);
    }
  });
});
