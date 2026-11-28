import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import en from "@/i18n/messages/en/free-tools";
import type { FaqItem } from "../_components/faq-list";

type FreeToolsFaq = Messages["freeTools"]["faq"];

// In the English file's order, so a translation can't reorder the questions.
const ORDER = Object.keys(en.faq) as (keyof FreeToolsFaq)[];

export function freeToolsFaq(t: FreeToolsFaq): FaqItem[] {
  return ORDER.map((key) => {
    const answer: string = t[key].answer;
    return { question: t[key].question, answer: fmt(answer, { pro: PLANS.pro.name }) };
  });
}
