import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { FREE_TEMPLATES } from "@/config/plans";
import { englishMessages } from "@/i18n/messages";
import { CHROME_STORE_URL } from "@/lib/extension/store";
import { TEMPLATE_INFO } from "@/lib/pdf/templates";
import { ROLE_EXAMPLES } from "@/lib/seo-pages/examples";
import { HUB_TOOLS, claudeCodeCommand, servedHubTools } from "@/lib/seo-pages/free-tools";
import { FREE_TOOLS_PAGE } from "@/lib/seo-pages/pages";
import { appUrl } from "@/lib/env";
import FreeToolsPage, { generateMetadata } from "./page";

vi.mock("next/font/google", () => {
  const font = () => () => ({ className: "face", variable: "", style: { fontFamily: "serif" } });
  return { Inter: font(), EB_Garamond: font(), Geist_Mono: font() };
});

const t = englishMessages().freeTools;
const words = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ");

describe("the free tools page", () => {
  it("has its own title, description and canonical, the same as llms.txt and the sitemap read", async () => {
    const metadata = await generateMetadata();
    expect(metadata.title).toBe(FREE_TOOLS_PAGE.title);
    expect(metadata.description).toBe(FREE_TOOLS_PAGE.description);
    expect(metadata.alternates?.canonical).toBe("/free-tools");
    expect(metadata.openGraph).toMatchObject({ url: "/free-tools" });
  });

  it("links every served tool once, and no tool whose page isn't served yet", async () => {
    const html = renderToStaticMarkup(await FreeToolsPage());
    expect(html.match(/<h1/g)).toHaveLength(1);
    for (const tool of HUB_TOOLS) {
      const served = servedHubTools().includes(tool);
      const link = new RegExp(`<a[^>]*href="${tool.page.path}"`, "g");
      expect(html.match(link)?.length ?? 0, tool.id).toBe(served ? 1 : 0);
      expect(html.includes(t.tools[tool.id].name), tool.id).toBe(served);
    }
  });

  it("fills counts and format names from the config, never by hand", async () => {
    const text = words(renderToStaticMarkup(await FreeToolsPage()));
    const free = FREE_TEMPLATES.map((id) => TEMPLATE_INFO[id].name).join(" and ");
    expect(text).toContain(`${free} download free as PDFs, with no account.`);
    expect(text).toContain(`${ROLE_EXAMPLES.length} full resume examples by job`);
    expect(text).not.toMatch(/\{\w+\}/);
  });

  it("names the Pro parts of Otto for Chrome, the account it needs, and links the store", async () => {
    const html = renderToStaticMarkup(await FreeToolsPage());
    const text = words(html);
    expect(html).toContain('id="chrome"');
    expect(text).toContain("With Pro and Max: the work-rights check, Fill with Otto");
    expect(text).toContain("Otto never presses Submit.");
    expect(text).toContain("Needs a free Otto Sensei account.");
    if (CHROME_STORE_URL) {
      expect(html).toMatch(
        new RegExp(
          `<a[^>]*href="${CHROME_STORE_URL}"[^>]*target="_blank"[^>]*rel="noopener noreferrer"`,
        ),
      );
      expect(CHROME_STORE_URL).not.toMatch(/utm_/);
    } else {
      expect(text).toContain(t.chrome.soon);
    }
  });

  it("shows how to add Otto Jobs to Claude, Claude Code and ChatGPT, at the server's address", async () => {
    const html = renderToStaticMarkup(await FreeToolsPage());
    const text = words(html);
    const url = `${appUrl()}/api/mcp`;
    expect(html).toContain('id="mcp"');
    expect(text).toContain(url);
    expect(text).toContain(claudeCodeCommand(url));
    for (const step of [t.mcp.claude.one, t.mcp.chatgpt.one, t.mcp.chatgpt.plans]) {
      expect(text).toContain(step);
    }
    expect(text).toContain(t.mcp.never);
  });

  it("promises nothing and gives no score", async () => {
    const text = words(renderToStaticMarkup(await FreeToolsPage()));
    expect(text).not.toMatch(/beat the ats|ats score|guarantee|\d+\s*%|₹|lakh|crore/i);
  });
});
