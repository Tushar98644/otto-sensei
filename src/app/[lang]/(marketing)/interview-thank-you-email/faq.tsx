import type { Messages } from "@/i18n/messages";
import en from "@/i18n/messages/en/interview-email";
import type { FaqItem } from "../_components/faq-list";

type InterviewEmailFaq = Messages["interviewEmail"]["faq"];

// In the English file's order, so a translation can't reorder the questions.
const ORDER = Object.keys(en.faq) as (keyof InterviewEmailFaq)[];

export function interviewEmailFaq(t: InterviewEmailFaq): FaqItem[] {
  return ORDER.map((key) => ({ question: t[key].question, answer: t[key].answer }));
}
