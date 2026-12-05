import type { Messages } from "@/i18n/messages";
import en from "@/i18n/messages/en/scam-check";
import type { FaqItem } from "../_components/faq-list";

type ScamCheckFaq = Messages["scamCheck"]["faq"];

// In the English file's order, so a translation can't reorder the questions.
const ORDER = Object.keys(en.faq) as (keyof ScamCheckFaq)[];

export function scamCheckFaq(t: ScamCheckFaq): FaqItem[] {
  return ORDER.map((key) => ({ question: t[key].question, answer: t[key].answer }));
}
