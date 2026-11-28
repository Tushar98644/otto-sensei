import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getDb } from "@/db/client";
import { setRootLang } from "@/i18n/testing";
import { resetDb } from "@/lib/auth/test-helpers";
import { FeedbackRequestSchema } from "@/lib/feedback/validation";
import { saveJobs, syncBoards } from "@/lib/job-feed/store";
import HiringSignalsPage, { generateMetadata } from "./page";
import { isWaitlistEmail, WAITLIST_TAG, waitlistRequest } from "./waitlist";

// unstable_cache needs Next's server; here every call reads the database.
vi.mock("@/lib/job-feed/public-cache", () => ({
  cachedForDay: <Args extends unknown[], Result>(
    _name: string,
    load: (...args: Args) => Promise<Result>,
  ) => load,
}));

const DAY = 24 * 60 * 60 * 1_000;
const POST_TEXT = "Build streaming pipelines in Rust and Kafka.";

async function seed() {
  const db = await getDb();
  await syncBoards(db, [{ ats: "greenhouse", token: "acme", company: "Acme" }]);
  await saveJobs(
    db,
    { source: "greenhouse", board: "acme" },
    [
      {
        externalId: "1",
        company: "Acme",
        title: "Data Engineer",
        location: "Berlin, Germany",
        remote: false,
        employmentType: "full_time",
        postedAt: Date.now() - DAY,
        validThrough: null,
        url: "https://job-boards.greenhouse.io/acme/jobs/1",
        text: POST_TEXT,
      },
    ],
    Date.now(),
    { snapshot: true },
  );
}

const render = async () => renderToStaticMarkup(await HiringSignalsPage());

describe("the hiring signals page", () => {
  beforeEach(resetDb);
  afterEach(() => setRootLang("en"));

  it("has its own title, description and canonical", async () => {
    const metadata = await generateMetadata();
    expect(metadata.title).toBe("Hiring signals: which companies are hiring for a role");
    expect(metadata.description).toMatch(/in the last 30 days.*through Otto Jobs\.$/);
    expect(metadata.alternates?.canonical).toBe("/hiring-signals");
  });

  it("shows live counts for the sample searches, crediting the source and linking the careers page", async () => {
    await seed();
    const html = await render();
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain("Search: “data engineer”");
    expect(html).toContain("Search: “rust”");
    expect(html).toContain("Search: “product designer”");
    expect(html.match(/<table/g)).toHaveLength(2);
    expect(html).toMatch(
      /<a href="https:\/\/job-boards\.greenhouse\.io\/acme" rel="noopener" target="_blank"[^>]*><span class="sr-only">Acme careers page <\/span>via Greenhouse<\/a>/,
    );
    expect(html).toContain("No company posted a matching opening in the last 30 days.");
    expect(html).not.toContain(POST_TEXT);
    expect(html).not.toContain("jobs/1");
    expect(html).not.toContain("utm_");
  });

  it("explains the connector with the live address and offers the waitlist", async () => {
    const html = await render();
    expect(html).toMatch(/<code[^>]*>https?:\/\/[^<]+\/api\/mcp<\/code>/);
    expect(html).toContain("claude mcp add --transport http otto-jobs ");
    expect(html).toContain("Use companies_hiring.");
    expect(html).toContain("up to 15 companies");
    expect(html).toContain('type="email"');
    expect(html).toContain("Join the waitlist");
    expect(html).toContain('href="/privacy"');
    expect(html).not.toMatch(/ATS score|beat the ATS|guarantee/i);
  });

  it("reads in German, crediting the source in German too", async () => {
    await seed();
    setRootLang("de");
    const html = await render();
    expect(html).toContain("Sieh, wer einstellt");
    expect(html).toContain("Auf die Warteliste");
    expect(html).toContain("Karriereseite von Acme </span>über Greenhouse</a>");
  });
});

describe("the hiring signals waitlist", () => {
  it("sends a tagged idea the feedback endpoint accepts", () => {
    const body = waitlistRequest({
      email: " founder@startup.io ",
      features: ["alerts", "csv"],
      note: "Data tooling for platform teams",
      pagePath: "/de/hiring-signals",
    });
    const parsed = FeedbackRequestSchema.parse(body);
    expect(parsed).toEqual({
      kind: "idea",
      pagePath: "/de/hiring-signals",
      message: `${WAITLIST_TAG}\nemail: founder@startup.io\nwants: alerts, csv\nnote: Data tooling for platform teams`,
    });
    expect(
      waitlistRequest({ email: "a@b.co", features: [], note: " ", pagePath: "/" }).message,
    ).toBe(`${WAITLIST_TAG}\nemail: a@b.co\nwants: none picked\nnote: -`);
  });

  it("takes only something shaped like an email address", () => {
    expect(isWaitlistEmail("name@company.com")).toBe(true);
    expect(isWaitlistEmail("name@company")).toBe(false);
    expect(isWaitlistEmail("not an email")).toBe(false);
    expect(isWaitlistEmail(`${"a".repeat(250)}@b.co`)).toBe(false);
  });
});
