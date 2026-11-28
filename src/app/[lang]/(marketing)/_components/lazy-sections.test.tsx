import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { formatFor } from "@/i18n/intl";
import { englishMessages } from "@/i18n/messages";
import { JOB_COUNTS_FALLBACK } from "@/lib/job-feed/counts";
import { Faq, homeFaq } from "./faq";
import { FeatureRows } from "./feature-rows";
import { FinalCta } from "./final-cta";
import { Hero } from "./hero";
import { priceCopy } from "./price-copy";
import { PricingTeaser } from "./pricing-teaser";
import { Section } from "./section";
import { WontDo } from "./wont-do";

vi.mock("next/font/google", () => ({
  EB_Garamond: () => ({ className: "face-italic", variable: "", style: {} }),
}));

const EN = englishMessages();
const HOME = { t: EN.home, format: formatFor("en"), href: (path: string) => path };
const PRICES = priceCopy(EN.pricing, HOME.format);

const openTag = (html: string) => /<section[^>]*>/.exec(html)?.[0] ?? "";
const classes = (tag: string) => (/class="([^"]*)"/.exec(tag)?.[1] ?? "").split(" ");

describe("home sections below the fold", () => {
  const lazy = [
    <WontDo key="wont-do" {...HOME} />,
    <PricingTeaser key="pricing" {...HOME} prices={PRICES} />,
    <Faq key="faq" t={HOME.t} items={homeFaq(HOME.t, HOME.format, HOME.href, PRICES)} />,
    <FinalCta key="final" {...HOME} />,
  ];

  const rows = renderToStaticMarkup(<FeatureRows {...HOME} jobCounts={JOB_COUNTS_FALLBACK} />)
    .split("<section")
    .slice(1)
    .map((row) => openTag(`<section${row}`));

  it("render the first feature row (the nav's #how) straight away", () => {
    expect(rows[0]).toContain('id="how"');
    expect(rows[0]).not.toContain("data-lazy");
  });

  it("skip rendering until near the screen, holding a guessed height until then", () => {
    const tags = [
      ...rows.slice(1),
      ...lazy.map((section) => openTag(renderToStaticMarkup(section))),
    ];
    for (const tag of tags) {
      expect(tag).toContain('data-lazy=""');
      expect(classes(tag)).toContain("[content-visibility:auto]");
      expect(classes(tag)).toContain("data-rendered:[content-visibility:visible]");
      expect(classes(tag).some((name) => name.startsWith("[contain-intrinsic-size:auto_"))).toBe(
        true,
      );
    }
  });

  it("keep their spacing: edge room nets to zero, and the closing panel keeps its padding", () => {
    const pricing = classes(
      openTag(renderToStaticMarkup(<PricingTeaser {...HOME} prices={PRICES} />)),
    );
    expect(pricing).toEqual(expect.arrayContaining(["pt-24", "sm:pt-32", "pb-2", "-mb-2"]));
    const final = classes(openTag(renderToStaticMarkup(<FinalCta {...HOME} />)));
    expect(final).toEqual(expect.arrayContaining(["py-20", "sm:py-28", "bg-cream"]));
    expect(final).not.toContain("pb-2");
    expect(final).not.toContain("-mb-2");
  });

  it("pause Otto's loops off screen only where Otto loops", () => {
    for (const section of [
      <Hero key="hero" {...HOME} jobCounts={JOB_COUNTS_FALLBACK} />,
      <FinalCta key="final" {...HOME} />,
    ]) {
      const tag = openTag(renderToStaticMarkup(section));
      expect(tag).toContain('data-pause=""');
      expect(classes(tag)).toContain("data-offscreen:[&amp;_svg_*]:[animation-play-state:paused]!");
    }
    expect(openTag(renderToStaticMarkup(<WontDo {...HOME} />))).not.toContain("data-pause");
  });

  it("leave a plain section as it was", () => {
    const tag = openTag(
      renderToStaticMarkup(
        <Section labelledBy="title">
          <h2 id="title">Title</h2>
        </Section>,
      ),
    );
    expect(tag).not.toContain("data-lazy");
    expect(tag).not.toContain("data-pause");
    expect(classes(tag)).toEqual(["scroll-mt-16", "pt-24", "sm:pt-32"]);
  });
});
