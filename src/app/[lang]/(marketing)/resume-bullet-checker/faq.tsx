import { ROUTES } from "@/components/site/routes";
import { TextLink } from "@/components/site/text-link";
import { PLANS } from "@/config/plans";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import en from "@/i18n/messages/en/bullet-checker";
import type { Localize } from "@/i18n/pages";
import { rich } from "@/i18n/rich";
import type { FaqItem } from "../_components/faq-list";

type BulletCheckerFaq = Messages["bulletChecker"]["faq"];

// In the English file's order, so a translation can't reorder the questions.
const ORDER = Object.keys(en.faq) as (keyof BulletCheckerFaq)[];

export function bulletCheckerFaq(t: BulletCheckerFaq, format: Format, href: Localize): FaqItem[] {
  const values = {
    fixes: format.number(PLANS.free.limits.fix),
    pro: PLANS.pro.name,
    proFixes: format.number(PLANS.pro.limits.fix),
  };
  const link = (chunk: string) => <TextLink href={href(ROUTES.pricing)}>{chunk}</TextLink>;
  return ORDER.map((key) => ({
    question: t[key].question,
    answer: rich(t[key].answer, { link }, values),
  }));
}
