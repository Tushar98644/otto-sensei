import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { englishMessages } from "@/i18n/messages";
import type { JobCounts } from "@/lib/job-feed/counts";
import { BRANDS } from "./brand-glyphs";
import { ProofStrip } from "./proof-strip";

const DAY = Date.UTC(2026, 10, 29);

const counts = vi.hoisted(() => ({ current: { open: 0, matchable: 0 } as JobCounts }));

vi.mock("@/lib/job-feed/live-counts", () => ({ loadJobCounts: async () => counts.current }));

const t = englishMessages().homeHero;

const render = async (next: JobCounts) => {
  counts.current = next;
  return renderToStaticMarkup(await ProofStrip());
};

const all = (html: string, pattern: RegExp) => Array.from(html.matchAll(pattern), (m) => m[1]);

const VERIFIED = [
  "Greenhouse",
  "Lever",
  "Ashby",
  "Workday",
  "Claude",
  "ChatGPT",
  "LinkedIn",
  "Indeed",
  "Naukri",
  "Workable",
  "SmartRecruiters",
  "Personio",
];

afterEach(() => {
  counts.current = { open: 0, matchable: 0 };
});

describe("open-jobs strip", () => {
  it("shows the live count, rounded down, with the day the list was built", async () => {
    const html = await render({ open: 117_431, matchable: 5_000, updatedAt: DAY });
    expect(html).toContain('<span aria-hidden="true">117,000+</span>');
    expect(html).toContain("117,000+ open jobs");
    expect(html).toMatch(/· updated (29 Nov 2026|Nov 29, 2026)/);
  });

  it("drops the date when the build day isn't known", async () => {
    const html = await render({ open: 117_431, matchable: 5_000 });
    expect(html).toContain("117,000+");
    expect(html).not.toContain("updated");
  });

  it("leaves the number out entirely when there's no real count", async () => {
    const html = await render({ open: 12, matchable: 0 });
    expect(html).not.toContain(t.proof.label);
    expect(html).not.toContain(t.proof.source);
    expect(html).toContain(t.proof.worksWith);
  });

  it("names where Otto fills forms and finds jobs, and its three promises", async () => {
    const html = await render({ open: 117_431, matchable: 5_000, updatedAt: DAY });
    expect(
      all(html, /<dd[^>]*>(.*?)<\/dd>/g).map((dd) => all(dd ?? "", /<span>([^<]*)</g)),
    ).toEqual([
      ["Greenhouse", "Lever", "Ashby", "Workday"],
      ["Claude", "ChatGPT"],
    ]);
    expect(all(html, /<h3>([^<]*)<\/h3>/g)).toEqual(
      Object.values(t.promises).map((promise) => promise.title),
    );
    expect(html.match(/<h2/g)).toHaveLength(1);
  });
});

describe("integrations marquee", () => {
  it("lists only the verified integrations, never as customers", async () => {
    expect(BRANDS.map((brand) => brand.name)).toEqual(VERIFIED);
    const html = await render({ open: 117_431, matchable: 5_000 });
    expect(html).not.toMatch(/trusted|customers/i);
  });

  it("reads one labelled list; the looping copy is hidden from screen readers", async () => {
    const html = await render({ open: 117_431, matchable: 5_000 });
    const tracks = all(html, /<ul([^>]*)>/g).filter((attrs) => attrs?.includes("aria-"));
    expect(tracks).toEqual([
      expect.stringContaining(`aria-label="${t.marquee.label}"`),
      expect.stringContaining('aria-hidden="true"'),
    ]);
    for (const kind of Object.values(t.marquee.kinds)) expect(html).toContain(kind);
  });

  it("draws every glyph from a symbol on the page and every logo from a real file", async () => {
    const html = await render({ open: 117_431, matchable: 5_000 });
    const symbols = new Set(all(html, /<symbol id="([^"]+)"/g));
    const uses = all(html, /<use href="#([^"]+)"/g);
    expect(uses.length).toBeGreaterThan(0);
    for (const id of uses) expect(symbols).toContain(id);
    for (const brand of BRANDS) {
      if (!brand.logo) continue;
      const file = fileURLToPath(new URL(`../../../../../../public${brand.logo}`, import.meta.url));
      expect(existsSync(file), brand.logo).toBe(true);
    }
  });
});
