import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import en from "@/i18n/messages/en/job-post-checker";
import { fmt } from "@/i18n/format";
import { POST_CHECK_LIMITS } from "@/lib/job-feed/post-check-types";
import type { FaqItem } from "../_components/faq-list";

type JobPostCheckerFaq = Messages["jobPostChecker"]["faq"];

// In the English file's order, so a translation can't reorder the questions.
const ORDER = Object.keys(en.faq) as (keyof JobPostCheckerFaq)[];

export function jobPostCheckerFaq(t: JobPostCheckerFaq, format: Format, days: number): FaqItem[] {
  const values = {
    days: format.number(days),
    min: format.number(POST_CHECK_LIMITS.minSimilar),
    top: format.number(POST_CHECK_LIMITS.commonSkills),
  };
  return ORDER.map((key) => ({
    question: t[key].question,
    answer: fmt(t[key].answer as string, values),
  }));
}
