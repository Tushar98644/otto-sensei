import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ROUTES } from "@/components/site/routes";
import { englishMessages } from "@/i18n/messages";
import { setRootLang } from "@/i18n/testing";
import { CHROME_STORE_URL } from "@/lib/extension/store";
import type { JobCounts } from "@/lib/job-feed/counts";
import { JobMatches, Setup } from "./focus";

const counts = vi.hoisted(() => ({
  current: { open: 117_431, matchable: 5_000, updatedAt: Date.UTC(2026, 10, 29) } as JobCounts,
}));

vi.mock("@/lib/job-feed/live-counts", () => ({ loadJobCounts: async () => counts.current }));

vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useRouter: () => ({ prefetch: () => {}, push: () => {} }),
}));

const t = englishMessages().home.focus;

afterEach(() => {
  setRootLang("en");
  counts.current = { open: 117_431, matchable: 5_000, updatedAt: Date.UTC(2026, 10, 29) };
});

describe("Job Matches", () => {
  it("shows the real Jobs recording, the live count and a link to the Jobs page", async () => {
    const html = renderToStaticMarkup(await JobMatches());
    expect(html).toContain('id="jobs"');
    expect(html).toContain('poster="/guides/jobs-board.jpg"');
    expect(html).toContain("117,000+ open jobs, updated ");
    expect(html).toContain(`href="${ROUTES.dashboardJobs}"`);
    expect(html).toContain(t.jobs.link);
  });

  it("leaves the count out when there is no real one", async () => {
    counts.current = { open: 40, matchable: 0 };
    const html = renderToStaticMarkup(await JobMatches());
    expect(html).not.toContain("open jobs");
  });
});

describe("the set-up steps", () => {
  it("adds a resume, then installs the extension, each with a real picture", async () => {
    const html = renderToStaticMarkup(await Setup());
    expect(html).toContain('id="how"');
    expect(html).toContain("/home/hero-studio-");
    expect(html).toContain("/home/otto-for-chrome-");
    expect(html).toMatch(/href="\/studio"[^>]*>Add my resume/);
    expect(html).toContain(`href="${CHROME_STORE_URL}"`);
    expect(html.match(/<li/g)).toHaveLength(2);
  });

  it("names the plans Fill with Otto comes with", async () => {
    const html = renderToStaticMarkup(await Setup());
    expect(html).toContain("Fill with Otto comes with Pro and Max.");
  });

  it("reads its words in the page's language", async () => {
    setRootLang("de");
    const html = renderToStaticMarkup(await Setup());
    expect(html).toContain("Zwei Schritte.");
  });
});
