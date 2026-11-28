import { usePathname } from "next/navigation";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HeaderActions } from "@/components/site/account-link";
import { HERO_CTA_ID } from "@/components/site/hero-cta-in-view";
import { headerCopy } from "@/components/site/site-header";
import { applicationLimit, FREE_JOB_MATCHES, PLANS, resumeLimit } from "@/config/plans";
import { formatFor } from "@/i18n/intl";
import { englishMessages } from "@/i18n/messages";
import { trialOffered } from "@/lib/billing/intervals";
import { JOB_COUNTS_FALLBACK } from "@/lib/job-feed/counts";
import { PORTFOLIO_TEMPLATE_IDS } from "@/lib/portfolio/types";
import { ENGLISH_JSON_LD } from "@/lib/seo/json-ld";
import { HOME_PAGE } from "@/lib/seo-pages/pages";
import { generateMetadata } from "../page";
import { Faq, homeFaq } from "./faq";
import { FeatureRows } from "./feature-rows";
import { FinalCta } from "./final-cta";
import { Hero, heroCtaCopy } from "./hero";
import { HeroCta } from "./hero-cta";
import { priceCopy } from "./price-copy";
import { PricingTeaser } from "./pricing-teaser";
import { PrimaryCta } from "./primary-cta";
import { homeJsonLdLocale } from "./website-json-ld";
import { WontDo } from "./wont-do";

vi.mock("next/font/google", () => ({
  EB_Garamond: () => ({ className: "face-italic", variable: "", style: {} }),
}));
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  usePathname: vi.fn(() => "/"),
}));
vi.mock("@/lib/billing/intervals", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/billing/intervals")>()),
  trialOffered: vi.fn(() => true),
}));
const extensionStore = vi.hoisted(() => ({ url: null as string | null }));
vi.mock("@/lib/extension/store", () => ({
  get CHROME_STORE_URL() {
    return extensionStore.url;
  },
}));

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const realStore =
  await vi.importActual<typeof import("@/lib/extension/store")>("@/lib/extension/store");

const EN = englishMessages();
const SAME = (path: string) => path;
const HOME = { t: EN.home, format: formatFor("en"), href: SAME };
const PRICES = priceCopy(EN.pricing, HOME.format);
const FAQ = homeFaq(HOME.t, HOME.format, SAME, PRICES);
const HEADER = await headerCopy("en");

beforeEach(() => {
  vi.mocked(usePathname).mockReturnValue("/");
  vi.mocked(trialOffered).mockReturnValue(true);
  extensionStore.url = realStore.CHROME_STORE_URL;
});

const STORE_URL =
  "https://chromewebstore.google.com/detail/otto-for-chrome/abcdefghijklmnopabcdefghijklmnop";
const count = new Intl.NumberFormat("en-US");

const rows = (counts = JOB_COUNTS_FALLBACK) =>
  renderToStaticMarkup(<FeatureRows {...HOME} jobCounts={counts} />)
    .split("<section")
    .slice(1)
    .map((row) => `<section${row}`);

describe("the home page's words", () => {
  it("keep the English title and description of HOME_PAGE", async () => {
    const meta = await generateMetadata();
    expect(HOME_PAGE.absoluteTitle).toBe(true);
    expect(meta.title).toEqual({ absolute: HOME_PAGE.title });
    expect(meta.description).toBe(HOME_PAGE.description);
    expect(meta.alternates?.canonical).toBe(HOME_PAGE.path);
  });

  it("describe the site in the JSON-LD as the English pages always have", () => {
    expect(homeJsonLdLocale("en", EN.common.brand.description, SAME)).toEqual(ENGLISH_JSON_LD);
  });

  it("ask every question in the messages, in order", () => {
    expect(FAQ.map((item) => item.question)).toEqual(
      Object.values(HOME.t.faq.items).map((item) => item.question),
    );
  });
});

describe("the hero", () => {
  it("says what software reads, with the open-job count, and no kicker or chip row", () => {
    const html = renderToStaticMarkup(
      <Hero {...HOME} jobCounts={{ open: 112_345, matchable: 0 }} />,
    );
    expect(text(html)).toContain("Your whole job hunt, in one place.");
    expect(text(html)).toContain("then see 112,000+ open jobs ranked for you.");
    expect(html).not.toMatch(/Free to start|<ul/);
    expect(html.match(/<em /g)).toHaveLength(1);
  });

  it("shows one real check screen, loaded first, with a phone screen for small phones", () => {
    const html = renderToStaticMarkup(<Hero {...HOME} jobCounts={JOB_COUNTS_FALLBACK} />);
    expect(html.match(/<img /g)).toHaveLength(1);
    expect(html).toMatch(/fetchpriority="high"/i);
    expect(html).toContain('media="(max-width: 639px)"');
    expect(html).toContain("/home/hero-studio-2048.webp");
    expect(html).toContain('type="image/avif"');
  });

  it("leaves the count out until there's a real one", () => {
    const html = renderToStaticMarkup(<Hero {...HOME} jobCounts={{ open: 50, matchable: 0 }} />);
    expect(text(html)).toContain("then see open jobs ranked for you.");
    expect(text(html)).not.toMatch(/\d+\+ open jobs/);
  });
});

describe("the hero's call to action", () => {
  it("asks for the file, says what happens to it and offers the job match check", () => {
    const html = renderToStaticMarkup(<HeroCta copy={heroCtaCopy(HOME.t, SAME)} />);
    expect(html).toContain(`id="${HERO_CTA_ID}"`);
    expect(html).toContain('href="/studio"');
    expect(text(html)).toContain("Check my resume");
    expect(text(html)).toContain("Free, no signup. Your file is read, then deleted.");
    expect(html).toContain('href="/job-match"');
    expect(text(html)).toContain("Have a job post? Check your match");
  });

  it("links the job match check in the page's language", () => {
    const html = renderToStaticMarkup(
      <HeroCta copy={heroCtaCopy(HOME.t, (path) => `/es${path}`)} />,
    );
    expect(html).toContain('href="/es/job-match"');
  });

  it("goes back to the resume this browser already holds", () => {
    const html = renderToStaticMarkup(<PrimaryCta copy={HOME.t.cta} savedTitle="Design lead" />);
    expect(html).toContain('href="/studio"');
    expect(text(html)).toBe("Continue with Design lead");
  });
});

describe("the header's button", () => {
  it("waits on the home page until the hero's own button scrolls away", () => {
    const html = renderToStaticMarkup(<HeaderActions copy={HEADER} />);
    expect(html).toMatch(/class="[^"]*\binvisible\b[^"]*"[^>]*>Check my resume/);
    expect(html).toContain("max-md:h-10");
  });

  it("shows straight away on every other page", () => {
    vi.mocked(usePathname).mockReturnValue("/pricing");
    const html = renderToStaticMarkup(<HeaderActions copy={HEADER} />);
    expect(html).toContain("Check my resume");
    expect(html).not.toMatch(/\binvisible\b/);
  });
});
describe("the pricing teaser", () => {
  it("is two lines and a link, with the trial when it's on sale", () => {
    const html = renderToStaticMarkup(<PricingTeaser {...HOME} prices={PRICES} />);
    expect(html.match(/<li/g)).toHaveLength(2);
    expect(text(html)).toContain(
      "Free: check, fix and download 1 resume as a PDF, with 3 line fixes a month from Otto.",
    );
    expect(text(html)).toContain(
      "Pro, $15 a month: tailoring, cover letters, every job match, up to 25 resumes and 1,000 tracked applications.",
    );
    expect(text(html)).toContain("Try 7 days for $1.");
    expect(html).toContain('href="/pricing"');
    expect(text(html)).toContain("See pricing");
  });

  it("drops the trial when it isn't offered", () => {
    vi.mocked(trialOffered).mockReturnValue(false);
    const html = renderToStaticMarkup(<PricingTeaser {...HOME} prices={PRICES} />);
    expect(text(html)).not.toMatch(/\$1\b|Try \d+ days/);
    expect(text(html)).toContain("Cancel anytime.");
  });
});

describe("the feature rows", () => {
  it("run in order, keep the nav's anchors and put the heading before the media", () => {
    const sections = rows();
    expect(sections).toHaveLength(8);
    expect(sections.map((row) => /id="([^"]+)"/.exec(row)?.[1])).toEqual([
      "how",
      "feature-line-fix-title",
      "jobs",
      "chrome-extension",
      "feature-fill-title",
      "email-tracking",
      "interview-prep",
      "portfolio",
    ]);
    for (const row of sections) {
      expect(row.indexOf("<h2")).toBeLessThan(row.search(/<picture|<video/));
    }
  });

  it("swap the media's side on every row, with videos for jobs and interview prep", () => {
    const sections = rows();
    const sides = sections.map(
      (row) => /lg:col-start-(\d)"><div class="[^"]*bg-plate/.exec(row)?.[1],
    );
    expect(sides).toEqual(["1", "2", "1", "2", "1", "2", "1", "2"]);
    expect(sections.map((row) => row.includes("<video"))).toEqual([
      false,
      false,
      true,
      false,
      false,
      false,
      true,
      false,
    ]);
    for (const row of sections) expect(row).not.toContain("<source src=");
  });

  it("tag only the Pro tools, for Pro and Max", () => {
    const tagged = rows().map((row) => row.includes("Included in Pro and Max"));
    expect(tagged).toEqual([false, false, false, false, true, true, true, true]);
  });

  it("have at most one link each, and Otto for Chrome opens the store in a new tab", () => {
    extensionStore.url = STORE_URL;
    const sections = rows();
    for (const row of sections) expect((row.match(/<a /g) ?? []).length).toBeLessThanOrEqual(1);
    expect(sections[0]).toContain('href="/ats"');
    expect(sections[4]).not.toContain("<a ");
    expect(sections[3]).toContain(`href="${STORE_URL}" target="_blank" rel="noopener noreferrer"`);
    expect(text(sections[3] ?? "")).toContain("Add to Chrome (opens in a new tab)");
  });

  it("say Otto for Chrome is coming soon, with no store link, while the listing isn't set", () => {
    extensionStore.url = null;
    const sections = rows();
    expect(text(sections[3] ?? "")).toContain("Otto for Chrome, coming soon");
    expect(sections[3]).not.toContain("<a ");
    expect(sections.join("")).not.toMatch(/chromewebstore/);
  });

  it("write the open-job count and the free matches in the page's language", () => {
    const de = { ...HOME, format: formatFor("de") };
    const jobs = text(
      renderToStaticMarkup(<FeatureRows {...de} jobCounts={{ open: 81_234, matchable: 0 }} />),
    );
    expect(jobs).toContain("81.000+ open jobs, ranked for your resume");
    expect(text(rows()[2] ?? "")).toContain(`A free account shows your top ${FREE_JOB_MATCHES}`);
    const few = text(rows({ open: 50, matchable: 0 })[2] ?? "");
    expect(few).toContain("Open jobs, ranked for your resume");
  });

  it("count every portfolio design and the free line fixes from the plans", () => {
    const sections = rows();
    expect(text(sections[7] ?? "")).toContain(
      `Pick one of ${PORTFOLIO_TEMPLATE_IDS.length} designs`,
    );
    expect(text(sections[1] ?? "")).toContain(
      `${PLANS.free.limits.fix} fixes a month free with an account`,
    );
  });

  it("show only example.com people in their pictures' words", () => {
    const words = rows().join(" ");
    expect(words).toContain("Maya Chen");
    expect(words).not.toMatch(/@gmail|jordan\.ellis/i);
  });
});

describe("the home page's copy", () => {
  it("takes Free's and Pro's resume and application numbers from the plans", () => {
    const teaser = text(renderToStaticMarkup(<PricingTeaser {...HOME} prices={PRICES} />));
    expect(teaser).toContain(`download ${resumeLimit("free")} resume as a PDF`);
    expect(teaser).toContain(
      `up to ${count.format(resumeLimit("pro"))} resumes and ${count.format(applicationLimit("pro"))} tracked applications`,
    );
    expect(teaser).not.toMatch(/full tracker|unlimited/i);
  });

  it("never advertises email reminders", () => {
    const page = [
      <Hero key="hero" {...HOME} jobCounts={JOB_COUNTS_FALLBACK} />,
      <FeatureRows key="rows" {...HOME} jobCounts={JOB_COUNTS_FALLBACK} />,
      <WontDo key="wont" {...HOME} />,
      <PricingTeaser key="pricing" {...HOME} prices={PRICES} />,
      <Faq key="faq" t={HOME.t} items={FAQ} />,
      <FinalCta key="cta" {...HOME} />,
    ]
      .map((section) => text(renderToStaticMarkup(section)))
      .join(" ");
    expect(page).not.toMatch(/we('ll| will) email|by email|email (you|reminders?)/i);
  });
});
