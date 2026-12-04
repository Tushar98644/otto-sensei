import type { Messages } from "@/i18n/messages";
import en from "@/i18n/messages/en/resignation-letter";
import type { FaqItem } from "../_components/faq-list";

type ResignationLetterFaq = Messages["resignationLetter"]["faq"];

// In the English file's order, so a translation can't reorder the questions.
const ORDER = Object.keys(en.faq) as (keyof ResignationLetterFaq)[];

export function resignationLetterFaq(t: ResignationLetterFaq): FaqItem[] {
  return ORDER.map((key) => ({ question: t[key].question, answer: t[key].answer }));
}
