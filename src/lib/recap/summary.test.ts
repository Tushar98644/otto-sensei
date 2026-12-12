import { describe, expect, it } from "vitest";
import { formatFor } from "@/i18n/intl";
import { loadMessages } from "@/i18n/messages";
import {
  compareWeeks,
  effortLines,
  factParts,
  readyBody,
  recapFacts,
  recapSummary,
  type RecapText,
} from "./summary";
import type { Recap } from "./types";

function recap(overrides: Partial<Recap> = {}): Recap {
  return {
    version: 1,
    week: "2026-11-16",
    pro: true,
    quiet: false,
    effort: { applications: 4, tailored: 1, letters: 0, messages: 0, preps: 0, last: null },
    momentum: { replies: 0, interviews: 1, offers: 0, moves: [] },
    attention: { share: null, portfolio: null },
    working: null,
    jobs: null,
    activeDays: ["2026-11-16"],
    next: [],
    totals: { shareViews: 0, portfolioViews: 0 },
    builtAt: 0,
    ...overrides,
  };
}

async function textIn(locale: "es" | "de"): Promise<RecapText> {
  return { words: await loadMessages(locale, "recap"), format: formatFor(locale) };
}

describe("the week's summary", () => {
  it("reads in English when no words are given", () => {
    expect(recapFacts(recap())).toEqual([
      { kind: "applications", count: 4 },
      { kind: "interviews", count: 1 },
      { kind: "tailored", count: 1 },
    ]);
    expect(recapSummary(recap())).toBe("4 applications, 1 interview and 1 tailored version.");
    expect(readyBody(recap())).toBe(
      "Nov 16–22: 4 applications, 1 interview and 1 tailored version.",
    );
    expect(recapSummary(recap({ quiet: true }))).toBe(
      "A quiet week, and one small idea for this one.",
    );
    expect(compareWeeks(1, 3, "applications")).toEqual({
      text: "Last week: 3 applications",
      up: false,
    });
    expect(compareWeeks(5, 3, "tailored")).toEqual({ text: "2 more than last week", up: true });
    expect(effortLines(recap())).toEqual([
      { count: 4, label: "applications sent" },
      { count: 1, label: "tailored version" },
    ]);
  });

  it("reads in the language of the words it is given", async () => {
    const es = await textIn("es");
    expect(recapSummary(recap(), es)).toBe("4 postulaciones, 1 entrevista y 1 versión adaptada.");
    expect(readyBody(recap(), es)).toBe(
      "16–22 de nov: 4 postulaciones, 1 entrevista y 1 versión adaptada.",
    );
    expect(compareWeeks(1, 3, "applications", es)).toEqual({
      text: "La semana pasada: 3 postulaciones",
      up: false,
    });
    const de = await textIn("de");
    expect(recapSummary(recap(), de)).toBe("4 Bewerbungen, 1 Interview und 1 angepasste Version.");
    expect(effortLines(recap(), de)).toEqual([
      { count: 4, label: "Bewerbungen gesendet" },
      { count: 1, label: "angepasste Version" },
    ]);
  });

  it("splits a fact into its number and its words for the Home card", async () => {
    expect(factParts({ kind: "days", count: 2 })).toEqual({ count: "2", label: "days with Otto" });
    expect(factParts({ kind: "applications", count: 1 }, await textIn("de"))).toEqual({
      count: "1",
      label: "Bewerbung",
    });
  });
});
