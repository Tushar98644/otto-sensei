import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ROUTES } from "@/components/site/routes";
import { FREE_JOB_MATCHES, hasProTools, planIncludes, PLANS } from "@/config/plans";
import { formatFor } from "@/i18n/intl";
import { getLocalize } from "@/i18n/publish";
import { setRootLang } from "@/i18n/testing";
import { canTrackFromEmail } from "@/lib/inbound/plan";
import type { JobCounts } from "@/lib/job-feed/counts";
import { loadJobCounts } from "@/lib/job-feed/live-counts";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { homeContextFrom } from "./context";
import { Features } from "./features";
import { MoreTools } from "./more-tools";
import { WhyOtto } from "./why-otto";

vi.mock("@/lib/job-feed/live-counts", () => ({ loadJobCounts: vi.fn() }));

const COUNTS: JobCounts = {
  open: 117_482,
  matchable: 90_000,
  updatedAt: Date.UTC(2026, 10, 29, 6),
};

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const hrefs = (html: string) =>
  [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([, href]) => href);
const count = (html: string, needle: string) => html.split(needle).length - 1;
const render = async (section: () => Promise<ReactElement>) =>
  renderToStaticMarkup(await section());

beforeEach(() => {
  setRootLang("en");
  vi.mocked(loadJobCounts).mockResolvedValue(COUNTS);
});
afterEach(() => setRootLang("en"));

describe("the Every step cards", () => {
  it("put the live open-job count and the day the list was built on the jobs card", async () => {
    const expected = homeContextFrom(formatFor("en"), (href) => href, COUNTS);
    const page = text(await render(Features));
    expect(expected.openJobs).toBe("117,000+");
    expect(page).toContain(`${expected.openJobs} open jobs, updated ${expected.jobsUpdated}.`);
  });

  it("leave the date out when the build day is unknown", async () => {
    vi.mocked(loadJobCounts).mockResolvedValue({ open: 117_482, matchable: 90_000 });
    const page = text(await render(Features));
    expect(page).toContain("117,000+ open jobs. See them on a list or a map.");
    expect(page).not.toContain("updated");
  });

  it("leave the number out when there is no real count", async () => {
    vi.mocked(loadJobCounts).mockResolvedValue({ open: 40, matchable: 10 });
    const page = text(await render(Features));
    expect(page).not.toContain("open jobs");
    expect(page).toContain("See them on a list or a map.");
  });

  it("take every plan number and name from the plan config", async () => {
    const page = text(await render(Features));
    const { free, pro } = PLANS;
    expect(page).toContain(
      `${free.limits.fix} fixes are free; tailored resumes are part of ${pro.name}.`,
    );
    expect(page).toContain(`${free.limits.fix} fixes free`);
    expect(page).toContain(
      `${free.name} shows your top ${FREE_JOB_MATCHES}; ${pro.name} shows them all.`,
    );
    expect(planIncludes("free", "tailor")).toBe(false);
  });

  it("head each card with its label alone and keep the anchors other pages link to", async () => {
    const html = await render(Features);
    expect(html).toContain('id="how"');
    expect(html).toContain('id="jobs"');
    expect(count(html, "<h3")).toBe(3);
    expect(html).not.toMatch(/>(Free|Pro)<\/span>/);
    expect(html).not.toMatch(/\b0\d · /);
    expect(text(html)).toContain("Resume check See your resume the way hiring software reads it.");
    expect(text(html)).not.toContain("Jobs Jobs ranked");
  });

  it("link each card to a real page, with the resume check on the upload flow", async () => {
    const links = hrefs(await render(Features));
    expect(links).toEqual(
      expect.arrayContaining([
        ROUTES.pricing,
        ROUTES.studio,
        SEO_PATHS.bulletChecker,
        ROUTES.dashboardJobs,
      ]),
    );
  });

  it("label every illustration as sample data and hide it from screen readers", async () => {
    const cards = (await render(Features)).split("<article").slice(1);
    expect(cards).toHaveLength(3);
    for (const card of cards) {
      expect(card).toMatch(/aria-hidden="true"[^]*>Sample<\/span>/);
    }
  });

  it("read in the page's language and link to that language's pages", async () => {
    setRootLang("de");
    const href = await getLocalize();
    const html = await render(Features);
    expect(text(html)).toContain("Jeder Schritt der Jobsuche.");
    expect(hrefs(html)).toContain(href(SEO_PATHS.bulletChecker));
  });
});

describe("the more-tools cards", () => {
  it("say every tool is part of Pro and Max, as the plan rules do", async () => {
    const html = await render(MoreTools);
    expect(text(html)).toContain(
      `Sample data. These four tools are part of ${PLANS.pro.name} and ${PLANS.max.name}.`,
    );
    expect(html).not.toMatch(/>(Free|Pro)<\/span>/);
    expect(canTrackFromEmail("free")).toBe(false);
    expect(planIncludes("free", "letter")).toBe(false);
    expect(hasProTools("free")).toBe(false);
  });

  it("name the row for screen readers and link each tool", async () => {
    const html = await render(MoreTools);
    expect(html).toMatch(/<h2[^>]*class="sr-only"[^>]*>More tools<\/h2>/);
    expect(hrefs(html)).toEqual([
      SEO_PATHS.applicationTracker,
      SEO_PATHS.coverLetterGenerator,
      SEO_PATHS.interviewPrep,
      SEO_PATHS.portfolioBuilder,
    ]);
  });
});

describe("Why Otto", () => {
  it("is a titled statement with Otto's icon beside his name", async () => {
    const html = await render(WhyOtto);
    expect(html).toMatch(/<h2[^>]*>.*Why Otto<\/h2>/);
    expect(text(html)).toContain("You shouldn't need a dozen tabs and a new PDF for every job.");
    const icon = /<img[^>]*otto-sensei-icon[^>]*>/.exec(html)?.[0];
    expect(icon).toContain('alt=""');
  });
});
