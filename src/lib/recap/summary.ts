import { fmt, selectPlural } from "@/i18n/format";
import { formatFor, type Format } from "@/i18n/intl";
import en from "@/i18n/messages/en/recap";
import type { Recap, RecapCounts, RecapFact } from "./types";
import { weekLabel } from "./week";

// The words the bell, the Home card and the slides share, in the language given; English when called bare.

export type RecapWords = typeof en;
export type RecapText = { words: RecapWords; format: Format };

export const ENGLISH: RecapText = { words: en, format: formatFor("en") };

// Two or three counts in a row, joined the way the language does.
export function listText(parts: readonly string[], { words }: RecapText = ENGLISH): string {
  const [first = "", second, third] = parts;
  if (second === undefined) return first;
  if (third === undefined) return fmt(words.list.two, { first, second });
  return fmt(words.list.three, { first, second, third });
}

// The headline facts of a week, most telling first, at most three.
export function recapFacts(recap: Recap): RecapFact[] {
  const { effort, momentum } = recap;
  const facts: RecapFact[] = [
    { kind: "applications", count: effort.applications },
    { kind: "offers", count: momentum.offers },
    { kind: "interviews", count: momentum.interviews },
    { kind: "tailored", count: effort.tailored },
    { kind: "letters", count: effort.letters },
    { kind: "days", count: recap.activeDays.length },
  ];
  return facts.filter((fact) => fact.count > 0).slice(0, 3);
}

export function factText(fact: RecapFact, { words, format }: RecapText = ENGLISH): string {
  return format.plural(words.facts[fact.kind], fact.count);
}

// A fact's number and its words apart: the Home card draws the number large.
export function factParts(
  fact: RecapFact,
  { words, format }: RecapText = ENGLISH,
): { count: string; label: string } {
  const template = selectPlural(format.locale, words.facts[fact.kind], fact.count);
  return { count: format.number(fact.count), label: template.replace("{count}", "").trim() };
}

export function recapSummary(recap: Recap, text: RecapText = ENGLISH): string {
  const { words } = text;
  if (recap.quiet) return words.summary.quiet;
  const facts = recapFacts(recap);
  if (facts.length === 0) return words.summary.empty;
  const listed = listText(
    facts.map((fact) => factText(fact, text)),
    text,
  );
  return fmt(words.summary.facts, {
    facts: `${listed.charAt(0).toUpperCase()}${listed.slice(1)}`,
  });
}

export function readyBody(recap: Recap, text: RecapText = ENGLISH): string {
  return fmt(text.words.ready.body, {
    week: weekLabel(recap.week, text.format.locale),
    summary: recapSummary(recap, text),
  });
}

export type Comparison = { text: string; up: boolean } | null;

// Up is said plainly; down is only last week's number, never a scold.
export function compareWeeks(
  now: number,
  last: number | null,
  kind: keyof RecapCounts,
  text: RecapText = ENGLISH,
): Comparison {
  const { words, format } = text;
  if (last === null || (now === 0 && last === 0)) return null;
  if (now > last) {
    return { text: fmt(words.compare.more, { count: format.number(now - last) }), up: true };
  }
  if (now === last) return { text: words.compare.same, up: false };
  return {
    text: fmt(words.compare.last, { fact: factText({ kind, count: last }, text) }),
    up: false,
  };
}

export type EffortLine = { count: number; label: string };

const EFFORT_KINDS = ["applications", "tailored", "letters", "messages", "preps"] as const;

export function effortLines(recap: Recap, { words, format }: RecapText = ENGLISH): EffortLine[] {
  const { effort } = recap;
  return EFFORT_KINDS.filter((key) => effort[key] > 0).map((key) => ({
    count: effort[key],
    label: format.plural(words.effort[key], effort[key]),
  }));
}
