import { ROUTES } from "@/components/site/routes";
import { applicationLimit, PLANS, PRO_TRIAL, resumeLimit } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { trialOffered } from "@/lib/billing/intervals";
import type { HomeProps } from "./home-copy";
import type { PriceCopy } from "./price-copy";
import { ArrowLink, Section, SectionHeader } from "./section";

const plan = (chunk: string) => <strong className="font-medium text-ink">{chunk}</strong>;

export function PricingTeaser({ t, format, href, prices }: HomeProps & { prices: PriceCopy }) {
  const words = t.pricingTeaser;
  const { free, pro } = PLANS;
  const close = trialOffered()
    ? fmt(words.trial, { days: format.number(PRO_TRIAL.days), price: prices.trialPrice() })
    : prices.cancelAnytime;
  return (
    <Section
      labelledBy="pricing-teaser-title"
      lazySize="[contain-intrinsic-size:auto_430px] sm:[contain-intrinsic-size:auto_360px]"
    >
      <SectionHeader id="pricing-teaser-title" title={`${words.title} ${words.titleEm}`} />
      <ul
        role="list"
        className="mt-10 grid border-y border-border text-[1.0625rem]/7 text-muted sm:grid-cols-2"
      >
        <li className="py-6 sm:pr-10">
          {rich(
            words.free,
            { b: plan },
            {
              plan: free.name,
              resumes: format.plural(words.resumes, resumeLimit("free")),
              fixes: format.number(free.limits.fix),
            },
          )}
        </li>
        <li className="border-t border-border py-6 sm:border-t-0 sm:border-l sm:pl-10">
          {rich(
            words.pro,
            { b: plan },
            {
              plan: pro.name,
              price: prices.planPrice("pro", "month"),
              resumes: format.plural(words.resumes, resumeLimit("pro")),
              applications: format.plural(words.trackedApplications, applicationLimit("pro")),
              close,
            },
          )}
        </li>
      </ul>
      <p className="mt-7">
        <ArrowLink href={href(ROUTES.pricing)}>{words.link}</ArrowLink>
      </p>
    </Section>
  );
}
