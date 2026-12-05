import type { Messages } from "@/i18n/messages";
import en from "@/i18n/messages/en/ai-resume-check";
import type { FaqItem } from "../_components/faq-list";

type AiResumeCheckFaq = Messages["aiResumeCheck"]["faq"];

// In the English file's order, so a translation can't reorder the questions.
const ORDER = Object.keys(en.faq) as (keyof AiResumeCheckFaq)[];

export function aiResumeCheckFaq(t: AiResumeCheckFaq): FaqItem[] {
  return ORDER.map((key) => ({ question: t[key].question, answer: t[key].answer }));
}
