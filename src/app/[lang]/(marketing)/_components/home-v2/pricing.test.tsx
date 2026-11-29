import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { upgradeHref } from "@/components/site/routes";
import {
  FREE_JOB_MATCHES,
  PLANS,
  PRICES_USD,
  PRO_TRIAL,
  RESUME_LIMITS,
  TRACKER_LIMITS,
} from "@/config/plans";
import { setRootLang } from "@/i18n/testing";
import { billingOffer, trialOffered } from "@/lib/billing/intervals";
import { JOB_COUNTS_FALLBACK } from "@/lib/job-feed/counts";
import { Closing } from "./closing";
import { DaySection, dayPlans } from "./day";
import { HomePricing } from "./pricing";

vi.mock("@/lib/job-feed/live-counts", () => ({
  loadJobCounts: async () => JOB_COUNTS_FALLBACK,
}));
vi.mock("@/lib/billing/intervals", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/billing/intervals")>()),
  trialOffered: vi.fn(() => true),
  billingOffer: vi.fn(() => ({ pro: ["month", "year"], max: ["month", "year"] })),
}));

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const n = (value: number) => new Intl.NumberFormat("en").format(value);
const pricing = async () => renderToStaticMarkup(await HomePricing());

beforeEach(() => {
  vi.mocked(trialOffered).mockReturnValue(true);
  vi.mocked(billingOffer).mockReturnValue({ pro: ["month", "year"], max: ["month", "year"] });
});

afterEach(() => setRootLang("en"));

describe("the home page's pricing", () => {
  it("shows each plan's price and limits from the plan rules", async () => {
    const copy = text(await pricing());
    expect(copy).toContain(`$${PRICES_USD.pro.month} / month per month`);
    expect(copy).toContain(`or $${PRICES_USD.pro.year} a year`);
    expect(copy).toContain(`or $${PRICES_USD.max.year} a year`);
    expect(copy).toContain(`${PLANS.free.limits.fix} line fixes`);
    expect(copy).toContain(`Your ${FREE_JOB_MATCHES} closest job matches`);
    expect(copy).toContain(`${RESUME_LIMITS.free} resume, 2 templates, PDF`);
    expect(copy).toContain(`${n(PLANS.pro.limits.tailor)} tailored resumes`);
    expect(copy).toContain(`${n(PLANS.pro.limits.letter)} letters, follow-ups and prep packs`);
    expect(copy).toContain(`${n(PLANS.max.limits.fix)} line fixes`);
    expect(copy).toContain(`${RESUME_LIMITS.pro} resumes, Word files, portfolio site`);
    expect(copy).toContain(`${RESUME_LIMITS.max} resumes, ${n(TRACKER_LIMITS.max)} tracked jobs`);
    expect(copy).toContain("Everything in Pro, and more:");
  });

  it("offers the trial and sends each paid plan to its upgrade", async () => {
    const html = await pricing();
    const copy = text(html);
    expect(copy).toContain(`$${PRO_TRIAL.priceUsd} for ${PRO_TRIAL.days} days`);
    expect(copy).toContain(`Try Pro for ${PRO_TRIAL.days} days for $${PRO_TRIAL.priceUsd}.`);
    expect(copy).toContain(
      `The $${PRO_TRIAL.priceUsd} trial includes ${PRO_TRIAL.limits.tailor} tailored resumes`,
    );
    const link = (plan: "pro" | "max") =>
      `href="${upgradeHref(plan, "month").replace(/&/g, "&amp;")}"`;
    expect(html).toContain(link("pro"));
    expect(html).toContain(link("max"));
    expect(copy).toContain(`Try Pro for $${PRO_TRIAL.priceUsd}`);
    expect(copy).toContain("Choose Max");
  });

  it("drops every trial word when the trial isn't on sale", async () => {
    vi.mocked(trialOffered).mockReturnValue(false);
    const copy = text(await pricing());
    expect(copy).not.toMatch(/trial|for 7 days|\$1\b/i);
    expect(copy).toContain("Choose Pro");
  });

  it("leaves out a yearly price and a plan that aren't on sale", async () => {
    vi.mocked(billingOffer).mockReturnValue({ pro: ["month"], max: [] });
    const copy = text(await pricing());
    expect(copy).not.toContain("a year");
    expect(copy).not.toContain("Max");
  });

  it("starts Free with the resume check and links the full pricing page", async () => {
    const html = await pricing();
    expect(html).toMatch(/href="\/studio"[^>]*>Check my resume</);
    expect(html).toMatch(/href="\/pricing"[^>]*>Compare every plan/);
    expect(html).toContain('id="pricing"');
  });

  it("writes prices and plans in the page's language", async () => {
    setRootLang("de");
    const copy = text(await pricing());
    expect(copy).toContain("Alle Pläne vergleichen");
    expect(copy).toContain("Keine Karte nötig");
  });
});

describe("the home page's sample day", () => {
  it("names the plans its Pro steps come with", () => {
    expect(dayPlans()).toEqual([PLANS.pro.name, PLANS.max.name]);
  });

  it("is labelled sample data, with the steps as a list and the decoration hidden", async () => {
    const html = renderToStaticMarkup(await DaySection());
    const copy = text(html);
    expect(html).toContain('id="today"');
    expect(copy).toContain("Sample day");
    expect(copy).toContain("Northwind form filled");
    expect(copy).toContain("Woodgrove interview");
    expect(copy).toContain("Done today 3 of 4");
    expect(copy).toContain("Tuesday · December 1");
    expect(copy).toContain(
      "Sample data. Tailoring, form filling and interview prep packs are part of Pro and Max.",
    );
    expect(html.match(/<li/g)).toHaveLength(4);
    expect(html).toMatch(/<span aria-hidden="true" class="[^"]*"><b>Now<\/b><\/span>/);
  });
});

describe("the home page's closing call to action", () => {
  it("offers the resume check and the sample day", async () => {
    const html = renderToStaticMarkup(await Closing());
    expect(html).toMatch(/<h2 id="closing-title"[^>]*>Know what to do today\.<\/h2>/);
    expect(html).toMatch(/href="\/studio"[^>]*>Check my resume/);
    expect(html).toMatch(/href="#today"[^>]*>See a sample day</);
    expect(html).toContain('alt="Otto the otter"');
  });
});
