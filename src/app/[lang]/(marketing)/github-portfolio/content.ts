import type { PortfolioShotId } from "@/components/portfolio/portfolio-shot-data";
import { PLANS, PRO_TRIAL } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import { GITHUB_PICK_LIMITS } from "@/lib/github/types";
import { PORTFOLIO_TEMPLATE_IDS } from "@/lib/portfolio/types";
import type { FaqItem } from "../_components/faq-list";
import type { Note } from "../_components/note-rows";
import type { PriceCopy } from "../_components/price-copy";

export type GitHubPortfolioMessages = Messages["githubPortfolio"];

export const GITHUB_PORTFOLIO_PATH = "/github-portfolio";

// Paper lists the connected account's repos; Reel frames each project.
export const GITHUB_PORTFOLIO_DESIGNS = [
  "paper",
  "reel",
] as const satisfies readonly PortfolioShotId[];

export type GitHubPortfolioCopy = {
  eyebrow: string;
  planNote: string;
  reads: readonly Note[];
  designsTitle: string;
  steps: readonly Note[];
  faq: readonly FaqItem[];
};

function notes<K extends string>(
  items: Record<K, { title: string; text: string }>,
  values: Record<string, string> = {},
): Note[] {
  return (Object.keys(items) as K[]).map((key) => ({
    title: items[key].title,
    text: fmt(items[key].text, values),
  }));
}

// Every name, price and limit comes from src/config/plans.ts; the trial is named only while it's on offer.
export function githubPortfolioCopy(
  t: GitHubPortfolioMessages,
  format: Format,
  prices: PriceCopy,
  trial: boolean,
): GitHubPortfolioCopy {
  const names = { pro: PLANS.pro.name, max: PLANS.max.name };
  const price = prices.planPrice("pro", "month");
  const drafts = (count: number) => format.plural(t.faq.drafts, count);
  const close = trial
    ? fmt(t.trial, { headline: prices.trialHeadline(), price: prices.trialPrice() })
    : prices.cancelAnytime;
  const planAnswer = fmt(t.faq.items.plan.answer, {
    ...names,
    price,
    proDrafts: drafts(PLANS.pro.limits.github),
    maxDrafts: drafts(PLANS.max.limits.github),
  });
  const trialAnswer = fmt(t.faq.planTrial, {
    days: format.number(PRO_TRIAL.days),
    trialDrafts: drafts(PRO_TRIAL.limits.github),
  });
  const plan = trial ? `${planAnswer} ${trialAnswer}` : planAnswer;
  const faq = (Object.keys(t.faq.items) as (keyof typeof t.faq.items)[]).map((key) => ({
    question: fmt(t.faq.items[key].question, names),
    answer: key === "plan" ? plan : t.faq.items[key].answer,
  }));
  return {
    eyebrow: fmt(t.eyebrow, names),
    planNote: `${fmt(t.plan, { ...names, price })} ${close}`,
    reads: notes(t.reads.items, {
      repos: format.number(GITHUB_PICK_LIMITS.repos),
      pulls: format.number(GITHUB_PICK_LIMITS.pulls),
    }),
    designsTitle: fmt(t.designs.title, {
      shown: format.number(GITHUB_PORTFOLIO_DESIGNS.length),
      count: format.number(PORTFOLIO_TEMPLATE_IDS.length),
    }),
    steps: notes(t.steps.items),
    faq,
  };
}
