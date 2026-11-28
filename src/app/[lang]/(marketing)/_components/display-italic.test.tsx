import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { formatFor } from "@/i18n/intl";
import { englishMessages } from "@/i18n/messages";
import { JOB_COUNTS_FALLBACK } from "@/lib/job-feed/counts";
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
  return { Inter: font("Inter"), EB_Garamond: font("EB Garamond") };
});

const styles = (call: FontCall | undefined) => [call?.options.style ?? "normal"].flat();
const ems = (html: string) => html.match(/<em [^>]*>/g) ?? [];

describe("Garamond's italic", () => {
  it("is no longer part of the app's own fonts, so the app's other pages never preload it", async () => {
    await import("@/components/site/site-fonts");
    const root = calls.find((call) => call.options.variable === "--font-garamond");
    expect(root?.family).toBe("EB Garamond");
    expect(styles(root)).toEqual(["normal"]);
  });

  it("is declared once, and set only on the hero's italic line", async () => {
    const [{ Hero }, { PricingTeaser }] = await Promise.all([
      import("./hero"),
      import("./pricing-teaser"),
    ]);
    const italic = calls.filter((call) => styles(call).includes("italic"));
    expect(italic).toHaveLength(1);
    expect(styles(italic[0])).toEqual(["italic"]);
    const { home, pricing } = englishMessages();
    const props = { t: home, format: formatFor("en"), href: (path: string) => path };
    const hero = ems(renderToStaticMarkup(<Hero {...props} jobCounts={JOB_COUNTS_FALLBACK} />));
    expect(hero).toEqual(['<em class="block face-italic">']);
    const teaser = renderToStaticMarkup(
      <PricingTeaser {...props} prices={priceCopy(pricing, props.format)} />,
    );
    expect(ems(teaser)).toHaveLength(0);
  });

  it("falls back to the same serifs as the rest of the heading while it loads", async () => {
    await import("./display-italic");
    const italic = calls.find((call) => styles(call).includes("italic"));
    const css = readFileSync(
      fileURLToPath(new URL("../../../globals.css", import.meta.url)),
      "utf8",
    );
    const display = css.match(/--font-display: var\(--font-garamond\), ([^;]+);/)?.[1];
    expect(display).toBeDefined();
    expect(italic?.options.fallback).toEqual(display?.split(", "));
  });
});
