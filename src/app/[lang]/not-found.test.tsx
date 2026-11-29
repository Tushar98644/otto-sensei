import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ROUTES } from "@/components/site/routes";
import { siteButton } from "@/components/site-v2/button";
import NotFound from "./not-found";

const decode = (value: string) =>
  value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");

describe("the 404 page", () => {
  it("leads with checking a resume, and keeps the home page as the second key", async () => {
    const html = renderToStaticMarkup(await NotFound());
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    const keys = [...main.matchAll(/<a([^>]*)>([^<]+)</g)].map(([, attributes = "", label]) => ({
      href: /href="([^"]+)"/.exec(attributes)?.[1],
      className: decode(/class="([^"]+)"/.exec(attributes)?.[1] ?? ""),
      label,
    }));
    expect(keys).toEqual([
      { href: ROUTES.studio, className: siteButton({ size: "lg" }), label: "Check my resume" },
      {
        href: ROUTES.home,
        className: siteButton({ variant: "ghost", size: "lg" }),
        label: "Go to the home page",
      },
    ]);
  });
});
