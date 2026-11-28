import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PLANS } from "@/config/plans";
import type { Locale } from "@/i18n/config";
import { formatFor } from "@/i18n/intl";
import { englishMessages, loadMessages } from "@/i18n/messages";
import { lintLines } from "@/lib/lint/bullets";
import { PASTED_LINES_MAX } from "@/lib/lint/pasted";
import type { LintContext, LintIssueId } from "@/lib/lint/types";
import { BulletCheckerTool, BulletResults, type BulletCheckerProps } from "./bullet-checker-tool";

const FIX_HREF = "/login?next=%2Fstudio";

async function props(locale: Locale = "en"): Promise<BulletCheckerProps> {
  const t = await loadMessages(locale, "bulletChecker");
  const lint = await loadMessages(locale, "lint");
  const { chips } = await loadMessages(locale, "studioEditor");
  const why = Object.fromEntries(
    Object.entries(lint.help).map(([id, help]) => [id, help.why]),
  ) as Record<LintIssueId, string>;
  return {
    t: t.tool,
    lint: { quote: lint.quote, issues: lint.issues },
    why,
    labels: chips,
    locale,
    pairs: {
      duty: {
        weak: "Responsible for maintaining the payments backend.",
        strong: "Kept the payments backend at 99.95% uptime for a year.",
        role: "Software engineer",
        href: "/resume-examples/software-engineer",
      },
    },
    sample: ["Responsible for maintaining the payments backend."],
    fixHref: FIX_HREF,
  };
}

async function results(lines: string[], extra = 0, locale: Locale = "en", context?: LintContext) {
  const base = await props(locale);
  return renderToStaticMarkup(
    <BulletResults
      {...base}
      lines={lines}
      results={lintLines(lines, context)}
      extra={extra}
      format={formatFor(locale)}
    />,
  );
}

const DUTY = "Responsible for the company blog";
const STRONG = "Cut checkout errors 38% by rewriting the payment retry logic";

describe("BulletCheckerTool", () => {
  it("starts with an empty box, the privacy line, a sample and one primary action", async () => {
    const html = renderToStaticMarkup(<BulletCheckerTool {...await props()} />);
    expect(html).toContain("Checked in your browser. Your lines never leave it.");
    expect(html).toContain(`Up to ${PASTED_LINES_MAX} lines.`);
    expect(html).toContain("Try example lines");
    expect(html).toContain("These lines are from a job I&#x27;ve left");
    expect(html).toContain("Check my lines");
    expect(html.match(/from-primary-top/g)).toHaveLength(1);
    expect(html).not.toContain("What Otto found");
  });

  it("offers the ended-job box only where tense is checked", async () => {
    const html = renderToStaticMarkup(<BulletCheckerTool {...await props("de")} />);
    expect(html).toContain("Zeilen prüfen");
    expect(html).not.toContain('type="checkbox"');
  });

  it("checks in the browser and calls nothing over the network", () => {
    const source = readFileSync(new URL("./bullet-checker-tool.tsx", import.meta.url), "utf8");
    expect(source).not.toMatch(/\bfetch\(|XMLHttpRequest|sendBeacon|\/api\//);
  });
});

describe("BulletResults", () => {
  it("lists each line's flags with the reason, and a clean line as clean", async () => {
    const html = await results([DUTY, STRONG]);
    expect(html).toContain("Lines with something to fix: 1 of 2.");
    expect(html).toContain("Line 1");
    expect(html).toContain("Duty, not result");
    expect(html).toContain("reads like a job description");
    expect(html).toContain(englishMessages().lint.help.duty.why.replace(/'/g, "&#x27;"));
    expect(html).toContain("Nothing to flag.");
  });

  it("shows a matching example once, linked to its role page", async () => {
    const html = await results([DUTY, "Responsible for the newsletter"]);
    expect(html).toContain("Resume example: Software engineer");
    expect(html.match(/Kept the payments backend/g)).toHaveLength(1);
    expect(html).toContain('href="/resume-examples/software-engineer"');
  });

  it("offers Otto's fixes after sign-in, with the Free plan's count from config", async () => {
    const html = await results([DUTY]);
    const body = formatFor("en").plural(
      englishMessages().bulletChecker.tool.cta.body,
      PLANS.free.limits.fix,
    );
    expect(html).toContain(body);
    expect(html).toMatch(/<a[^>]*href="\/login\?next=%2Fstudio"[^>]*>Let Otto fix it/);
  });

  it("says when nothing is flagged and offers no fix", async () => {
    const html = await results([STRONG]);
    expect(html).toContain("Otto found nothing to flag in these lines.");
    expect(html).not.toContain("Let Otto fix it");
  });

  it("says when it read only the first lines", async () => {
    const html = await results([STRONG], 3);
    expect(html).toContain(`Otto checked the first ${PASTED_LINES_MAX} lines.`);
  });

  it("flags tense for a job that has ended", async () => {
    const line = "Build internal tools for the support team that cut ticket time 30%";
    expect(await results([line], 0, "en", { kind: "work", ended: true })).toContain("Past tense");
  });

  it("reads in the page's language", async () => {
    const html = await results(["Verantwortlich für den Firmenblog"], 0, "de", {
      kind: "work",
      lang: "de",
    });
    expect(html).toContain("Zeilen mit etwas zu verbessern: 1 von 1.");
    expect(html).toContain("Lass Otto sie verbessern");
    expect(html).not.toContain("Let Otto fix it");
  });
});
