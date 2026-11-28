import { TextLink } from "@/components/site/text-link";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import type { Localize } from "@/i18n/pages";
import { rich } from "@/i18n/rich";
import {
  RESUME_CHECKER_FAQ_LINKS,
  RESUME_CHECKER_FAQ_ORDER,
  resumeCheckerFaqValues,
} from "@/lib/seo-pages/tools/resume-checker";
import type { FaqItem } from "../_components/faq-list";

export function resumeCheckerFaq(
  t: Messages["resumeChecker"]["faq"],
  format: Format,
  href: Localize,
): FaqItem[] {
  const values = resumeCheckerFaqValues(format);
  return RESUME_CHECKER_FAQ_ORDER.map((key) => {
    const target = RESUME_CHECKER_FAQ_LINKS[key];
    const link = (chunk: string) =>
      target ? <TextLink href={href(target)}>{chunk}</TextLink> : chunk;
    return { question: t[key].question, answer: rich(t[key].answer, { link }, values) };
  });
}
