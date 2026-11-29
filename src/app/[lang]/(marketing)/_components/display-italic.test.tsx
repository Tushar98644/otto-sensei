import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { formatFor } from "@/i18n/intl";
import { englishMessages } from "@/i18n/messages";
import { JOB_COUNTS_FALLBACK } from "@/lib/job-feed/counts";
import { displayItalic } from "./display-italic";
import { priceCopy } from "./price-copy";

type FontCall = {
  family: string;
  options: { style?: string | string[]; variable?: string; fallback?: string[] };
};

const calls = vi.hoisted(() => [] as FontCall[]);

vi.mock("next/font/google", () => {
  const font =
    (family: string) =>
    (options: FontCall["options"] = {}) => {
      calls.push({ family, options });
      return {
        className: `face-${[options.style ?? "normal"].flat().join("-")}`,
        variable: options.variable ?? "",
        style: { fontFamily: family },
      };
    };
  return { Inter: font("Inter"), EB_Garamond: font("EB Garamond"), Geist_Mono: font("Geist Mono") };
});

const styles = (call: FontCall | undefined) => [call?.options.style ?? "normal"].flat();
const ems = (html: string) => html.match(/<em [^>]*>/g) ?? [];

describe("a heading's stressed phrase", () => {
  it("leaves Garamond's italic out of the app's own fonts", async () => {
    await import("@/components/site/site-fonts");
    const root = calls.find((call) => call.options.variable === "--font-garamond");
    expect(root?.family).toBe("EB Garamond");
    expect(styles(root)).toEqual(["normal"]);
  });

  it("loads no italic face: each heading's phrase takes the site-v2 class", async () => {
    const [{ Hero }, { InterviewPrepShowcase }, { PortfolioShowcase }, { PricingTeaser }] =
      await Promise.all([
        import("./hero"),
        import("./interview-prep-showcase"),
        import("./portfolio-showcase"),
        import("./pricing-teaser"),
      ]);
    expect(calls.filter((call) => styles(call).includes("italic"))).toEqual([]);
    const { home, pricing } = englishMessages();
    const props = { t: home, format: formatFor("en"), href: (path: string) => path };
    for (const node of [
      <Hero key="hero" {...props} jobCounts={JOB_COUNTS_FALLBACK} />,
      <InterviewPrepShowcase key="interview" {...props} />,
      <PortfolioShowcase key="portfolio" {...props} />,
      <PricingTeaser key="pricing" {...props} prices={priceCopy(pricing, props.format)} />,
    ]) {
      const found = ems(renderToStaticMarkup(node));
      expect(found).toHaveLength(1);
      expect(found[0]).toBe(`<em class="block ${displayItalic.className}">`);
    }
  });

  it("is drawn by the site-v2 stylesheet, upright", () => {
    const css = readFileSync(
      fileURLToPath(new URL("../../../../components/site-v2/site-v2.css", import.meta.url)),
      "utf8",
    );
    const rule = css.match(new RegExp(`\\.site-v2 \\.${displayItalic.className} \\{([^}]*)\\}`));
    expect(rule?.[1]).toContain("font-style: normal");
  });
});
