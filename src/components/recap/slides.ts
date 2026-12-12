import { fmt } from "@/i18n/format";
import { STATUS_NAMES, type ApplicationStatus } from "@/lib/applications/status";
import {
  compareWeeks,
  effortLines,
  ENGLISH,
  factText,
  listText,
  recapSummary,
  type Comparison,
  type RecapText,
} from "@/lib/recap/summary";
import type { Recap, RecapStep, RecapViews } from "@/lib/recap/types";
import { weekLabel } from "@/lib/recap/week";

// Which slides a week gets, in order, and the words a screen reader hears for each.

export type SlideKind =
  "opening" | "effort" | "momentum" | "attention" | "working" | "jobs" | "days" | "next" | "quiet";

export type Slide = { kind: SlideKind; tab: string; text: string };

// The recap's words plus the Applications page's status names, which a move's path is told in.
export type SlideText = RecapText & { statuses: Record<ApplicationStatus, string> };

export const ENGLISH_SLIDES: SlideText = { ...ENGLISH, statuses: STATUS_NAMES };

export function effortComparison(recap: Recap, text: RecapText = ENGLISH): Comparison {
  const { effort } = recap;
  const last = effort.last;
  if (effort.applications > 0 || (last?.applications ?? 0) > 0) {
    return compareWeeks(effort.applications, last?.applications ?? null, "applications", text);
  }
  return compareWeeks(effort.tailored, last?.tailored ?? null, "tailored", text);
}

export function journeyText(
  path: readonly ApplicationStatus[],
  { words, statuses }: SlideText = ENGLISH_SLIDES,
): string {
  const [first = "", ...rest] = path.map((status) => statuses[status]);
  return rest.reduce((from, to) => fmt(words.journey, { from, to }), first);
}

export function viewsText(
  views: RecapViews,
  what: "share" | "portfolio",
  { words, format }: RecapText = ENGLISH,
): string {
  const { spoken } = words;
  if (what === "share") {
    return format.plural(views.since === null ? spoken.shareTotal : spoken.share, views.views);
  }
  return format.plural(
    views.since === null ? spoken.portfolioTotal : spoken.portfolio,
    views.views,
  );
}

export function sinceText(views: RecapViews, { words, format }: RecapText = ENGLISH): string {
  if (views.since === null) return words.views.sinceStart;
  return fmt(words.views.since, {
    date: format.date(views.since, { month: "short", day: "numeric" }),
  });
}

export type StepCopy = { title: string; detail: string; cta: string };

export function stepCopy(step: RecapStep, { words, format }: RecapText = ENGLISH): StepCopy {
  const { steps } = words;
  switch (step.kind) {
    case "prep":
      return {
        title: fmt(steps.prep.title, { company: step.company }),
        detail: fmt(steps.prep.detail, {
          day: format.date(step.at, { weekday: "short", month: "short", day: "numeric" }),
        }),
        cta: steps.prep.cta,
      };
    case "follow_up":
      return {
        title: fmt(steps.followUp.title, { company: step.company }),
        detail: steps.followUp.detail,
        cta: steps.followUp.cta,
      };
    case "tailor":
      return {
        title: fmt(steps.tailor.title, { company: step.company }),
        detail: step.title
          ? fmt(steps.tailor.detail, { title: step.title })
          : steps.tailor.detailBlank,
        cta: steps.tailor.cta,
      };
    case "jobs":
      return steps.jobs;
    case "log":
      return steps.log;
    case "upload":
      return steps.upload;
  }
}

// Only what happened: a week of replies never lists the interviews it didn't have.
export function momentumLine(recap: Recap, text: RecapText = ENGLISH): string {
  const { words, format } = text;
  const { momentum } = recap;
  const good = listText(
    (["offers", "interviews"] as const)
      .filter((kind) => momentum[kind] > 0)
      .map((kind) => factText({ kind, count: momentum[kind] }, text)),
    text,
  );
  if (momentum.replies === 0) return fmt(words.momentum.good, { good });
  return good
    ? format.plural(words.momentum.heardWith, momentum.replies, { good })
    : format.plural(words.momentum.heard, momentum.replies);
}

export function slidesOf(recap: Recap, text: SlideText = ENGLISH_SLIDES): Slide[] {
  const { words, format } = text;
  const { spoken } = words;
  const slide = (kind: SlideKind, heard: string): Slide => ({
    kind,
    tab: words.tabs[kind],
    text: heard,
  });
  const label = weekLabel(recap.week, format.locale);
  if (recap.quiet) {
    const step = recap.next[0];
    const idea = step ? ` ${fmt(spoken.quietIdea, { step: stepCopy(step, text).title })}` : "";
    return [slide("quiet", `${fmt(spoken.quiet, { week: label })}${idea}`)];
  }
  const slides: Slide[] = [
    slide("opening", fmt(spoken.opening, { week: label, summary: recapSummary(recap, text) })),
  ];
  const lines = effortLines(recap, text);
  if (lines.length > 0) {
    const compared = effortComparison(recap, text);
    const counted = lines.map((line) =>
      fmt(spoken.counted, { count: format.number(line.count), label: line.label }),
    );
    slides.push(slide("effort", `${counted.join(", ")}.${compared ? ` ${compared.text}.` : ""}`));
  }
  const { momentum } = recap;
  if (momentum.replies > 0 || momentum.moves.length > 0) {
    const moves = momentum.moves
      .map(
        (move) =>
          `${fmt(words.move, { company: move.company, journey: journeyText(move.path, text) })}.`,
      )
      .join(" ");
    slides.push(slide("momentum", `${momentumLine(recap, text)} ${moves}`.trim()));
  }
  const { share, portfolio } = recap.attention;
  if (share || portfolio) {
    const parts = [
      share ? viewsText(share, "share", text) : null,
      portfolio ? viewsText(portfolio, "portfolio", text) : null,
    ].filter((part) => part !== null);
    slides.push(slide("attention", parts.join(" ")));
  }
  if (recap.working) {
    const working = recap.working;
    slides.push(
      slide(
        "working",
        working.kind === "finding"
          ? `${working.lead}${working.mark}${working.tail} ${working.rest}`
          : working.text,
      ),
    );
  }
  if (recap.jobs) {
    const { matches, best, saved } = recap.jobs;
    const parts = [
      matches ? format.plural(spoken.matches, matches) : null,
      best ? fmt(spoken.best, best) : null,
      saved ? format.plural(spoken.saved, saved) : null,
    ].filter((part) => part !== null);
    slides.push(slide("jobs", parts.join(" ")));
  }
  if (recap.activeDays.length > 0) {
    slides.push(slide("days", format.plural(spoken.days, recap.activeDays.length)));
  }
  if (recap.next.length > 0) {
    const steps = recap.next.map((step) => stepCopy(step, text).title).join(", ");
    slides.push(slide("next", fmt(spoken.next, { steps })));
  }
  return slides;
}
