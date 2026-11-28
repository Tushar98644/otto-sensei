import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SHOT_HEIGHTS, SHOT_WIDTH } from "@/components/portfolio/portfolio-shot-data";
import { PORTFOLIO_ROUTE } from "@/components/portfolio/route";
import { ROUTES } from "@/components/site/routes";
import { PLANS, PRO_TRIAL } from "@/config/plans";
import { formatFor } from "@/i18n/intl";
import en from "@/i18n/messages/en";
import de from "@/i18n/messages/de/github-portfolio";
import { localizedPath } from "@/i18n/pages";
import { setRootLang } from "@/i18n/testing";
import { GITHUB_PICK_LIMITS } from "@/lib/github/types";
import { PORTFOLIO_TEMPLATE_INFO } from "@/lib/portfolio/templates";
import { PORTFOLIO_TEMPLATE_IDS } from "@/lib/portfolio/types";
import { priceCopy } from "../_components/price-copy";
import { GITHUB_PORTFOLIO_DESIGNS, GITHUB_PORTFOLIO_PATH, githubPortfolioCopy } from "./content";
import GitHubPortfolioPage, { generateMetadata } from "./page";

const billing = vi.hoisted(() => ({ trial: true }));
vi.mock("@/lib/billing/intervals", async (original) => ({
  ...(await original<typeof import("@/lib/billing/intervals")>()),
  trialOffered: () => billing.trial,
}));
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useRouter: () => ({ prefetch: () => {}, push: () => {} }),
}));

afterEach(() => {
  billing.trial = true;
  setRootLang("en");
});

const decode = (html: string) =>
  html
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
const text = (html: string) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
const hrefs = (html: string) => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
const images = (html: string) => [...html.matchAll(/<img [^>]*>/g)].map((m) => m[0]);

const t = en.githubPortfolio;
const format = formatFor("en");
const prices = priceCopy(en.pricing, format);

async function render(): Promise<string> {
  return renderToStaticMarkup(await GitHubPortfolioPage());
}

describe("the GitHub to portfolio page", () => {
  it("has its own title, description and address in every language", async () => {
    const meta = await generateMetadata();
    expect(meta.title).toBe(t.meta.title);
    expect(meta.description).toBe(t.meta.description.replace("{pro}", PLANS.pro.name));
    expect(meta.alternates?.canonical).toBe(GITHUB_PORTFOLIO_PATH);
    expect(meta.alternates?.languages).toMatchObject({
      en: GITHUB_PORTFOLIO_PATH,
      de: localizedPath("de", GITHUB_PORTFOLIO_PATH),
      "x-default": GITHUB_PORTFOLIO_PATH,
    });
  });

  it("sends both calls to action into the portfolio page, which asks for sign-in first", async () => {
    const html = await render();
    expect(html.match(/<h1/g)).toHaveLength(1);
    const links = hrefs(html);
    expect(links.filter((href) => href === PORTFOLIO_ROUTE)).toHaveLength(2);
    expect(links).toContain(ROUTES.pricing);
    expect(text(html)).toContain(t.action);
  });

  it("names Pro, its price and the trial from the plan config", async () => {
    const page = text(await render());
    expect(page).toContain(`For developers · ${PLANS.pro.name}`);
    expect(page).toContain(
      `come with ${PLANS.pro.name} (${prices.planPrice("pro", "month")} a month) and ${PLANS.max.name}.`,
    );
    expect(page).toContain(`${prices.trialHeadline()} for ${prices.trialPrice()}.`);
    expect(page).toContain(`${PLANS.pro.limits.github} GitHub project drafts a month`);
    expect(page).toContain(`includes ${PLANS.max.limits.github} GitHub project drafts`);
    expect(page).toContain(
      `The ${PRO_TRIAL.days}-day trial includes ${PRO_TRIAL.limits.github} GitHub project drafts.`,
    );
  });

  it("leaves the trial out while it isn't on offer", async () => {
    billing.trial = false;
    const page = text(await render());
    expect(page).not.toMatch(/trial/i);
    expect(page).toContain(prices.cancelAnytime);
  });

  it("shows the top of each chosen design, from the saved shots", async () => {
    const shots = images(await render());
    expect(shots).toHaveLength(GITHUB_PORTFOLIO_DESIGNS.length);
    GITHUB_PORTFOLIO_DESIGNS.forEach((id, index) => {
      const tag = decode(shots[index] ?? "");
      expect(tag).toContain(`/portfolio-shots/${id}-`);
      expect(tag).toContain(`width="${SHOT_WIDTH}"`);
      expect(tag).toContain(`height="${SHOT_HEIGHTS[id]}"`);
      expect(tag).toContain(`alt="The top of the ${PORTFOLIO_TEMPLATE_INFO[id].name} portfolio design, with sample content"`);
      expect(tag).not.toContain("scroll-pan");
    });
  });

  it("has no signed-out GitHub lookup and makes no promises it can't keep", async () => {
    const html = await render();
    expect(html).not.toMatch(/<form|<input/);
    expect(text(html)).not.toMatch(/ATS score|beat the ATS|guarantee|\d+\s*%/i);
  });

  it("serves the German page in German, linking the German pricing page", async () => {
    setRootLang("de");
    const html = await render();
    expect(text(html)).toContain(de.title);
    expect(text(html)).toContain(de.action);
    expect(text(html)).not.toContain(t.intro);
    expect(hrefs(html)).toContain(localizedPath("de", ROUTES.pricing));
    expect(hrefs(html)).toContain(PORTFOLIO_ROUTE);
  });
});

describe("githubPortfolioCopy", () => {
  it("fills every count from config, in the page's language", () => {
    const copy = githubPortfolioCopy(t, format, prices, false);
    expect(copy.designsTitle).toBe(
      `${GITHUB_PORTFOLIO_DESIGNS.length} of the ${PORTFOLIO_TEMPLATE_IDS.length} designs`,
    );
    const drafts = copy.reads.find((note) => note.title === t.reads.items.drafts.title);
    expect(drafts?.text).toContain(
      `Pick up to ${GITHUB_PICK_LIMITS.repos} repos and ${GITHUB_PICK_LIMITS.pulls} pull requests`,
    );
    expect(copy.faq.map((item) => item.question)).toContain(`Do I need ${PLANS.pro.name}?`);
    expect(JSON.stringify(copy)).not.toMatch(/\{\w+\}/);
  });

  it("keeps the trial sentence to the plan answer, and only while it's on offer", () => {
    const withTrial = githubPortfolioCopy(t, format, prices, true);
    const plan = withTrial.faq.find((item) => item.question.includes(PLANS.pro.name));
    expect(String(plan?.answer)).toMatch(/trial includes/);
    expect(withTrial.planNote).toContain(prices.trialHeadline());
    expect(githubPortfolioCopy(t, format, prices, false).planNote).not.toContain(
      prices.trialHeadline(),
    );
  });
});
