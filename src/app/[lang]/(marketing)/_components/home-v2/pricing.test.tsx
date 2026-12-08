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
import { CHROME_STORE_URL } from "@/lib/extension/store";
import { JOB_COUNTS_FALLBACK } from "@/lib/job-feed/counts";
import { Closing } from "./closing";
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
    expect(copy).toContain("Fill with Otto");
    expect(copy).toContain(`${n(PLANS.max.limits.fix)} line fixes`);
    expect(copy).toContain(`${RESUME_LIMITS.pro} resumes and Word files`);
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
    expect(html).toMatch(/href="\/studio"[^>]*>Add my resume</);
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

describe("the home page's closing call to action", () => {
  it("offers the two set-up steps: add a resume and get the extension", async () => {
    const html = renderToStaticMarkup(await Closing());
    expect(html).toMatch(/<h2 id="closing-title"[^>]*>Let Otto find your next job\.<\/h2>/);
    expect(html).toMatch(/href="\/studio"[^>]*>Add my resume/);
    expect(html).toContain(`href="${CHROME_STORE_URL}" target="_blank"`);
    expect(html).toContain("Get the Chrome extension");
    expect(html).toContain('alt="Otto the otter"');
  });
});
