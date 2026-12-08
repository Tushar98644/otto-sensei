import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PLANS } from "@/config/plans";
import { setRootLang } from "@/i18n/testing";
import { extensionAccess } from "@/lib/extension/plan";
import { ChromeBand } from "./chrome-band";
import { revealOnScroll } from "./chrome-band-reveal";

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/\s+/g, " ");

beforeEach(() => setRootLang("en"));

describe("the Otto for Chrome band", () => {
  it("is the page's #chrome section with its own title", async () => {
    const html = renderToStaticMarkup(await ChromeBand());
    expect(html).toMatch(/^<section id="chrome"/);
    expect(text(html)).toContain("See your match on the post. Let Otto fill the form.");
  });

  it("calls Fill with Otto a Pro and Max tool, as the extension's plan rules do", async () => {
    const html = renderToStaticMarkup(await ChromeBand());
    expect(html.split(`>${PLANS.pro.name}</span>`)).toHaveLength(2);
    expect(html).not.toContain(">Free</span>");
    expect(text(html)).toContain(
      `Sample data. Fill with Otto is part of ${PLANS.pro.name} and ${PLANS.max.name}.`,
    );
    expect(extensionAccess("free").fill).toBe(false);
    expect(extensionAccess("pro").fill).toBe(true);
    expect(extensionAccess("max").fill).toBe(true);
  });

  it("promises what the extension does: it never presses Submit", async () => {
    const page = text(renderToStaticMarkup(await ChromeBand()));
    expect(page).toContain("Greenhouse, Lever, Ashby and Workday");
    expect(page).toContain("never presses Submit");
    expect(page).toContain("Leaves gender and consent questions to you");
  });

  it("draws the sample form filled on the server, hidden from screen readers", async () => {
    const html = renderToStaticMarkup(await ChromeBand());
    const browser = html.slice(html.indexOf('aria-hidden="true"'));
    expect(browser).toContain("careers.northwind.example/apply");
    expect(browser).toContain("Maya Chen");
    expect(html).not.toContain("data-reveal");
  });
});

type Callback = (entries: { isIntersecting: boolean }[]) => void;

describe("revealOnScroll", () => {
  let observed: { callback: Callback; disconnect: ReturnType<typeof vi.fn> } | null;

  const stub = ({ reduced = false, top = 2_000 } = {}) => {
    observed = null;
    vi.stubGlobal("window", {
      innerHeight: 800,
      matchMedia: () => ({ matches: reduced }),
    });
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        disconnect = vi.fn();
        constructor(callback: Callback) {
          observed = { callback, disconnect: this.disconnect };
        }
        observe() {}
      },
    );
    return { dataset: {} as DOMStringMap, getBoundingClientRect: () => ({ top }) } as HTMLElement;
  };

  afterEach(() => vi.unstubAllGlobals());

  it("unfills a form below the fold, then ticks it in once it is in view", () => {
    const form = stub();
    const cleanup = revealOnScroll(form);
    expect(form.dataset.reveal).toBe("armed");
    observed?.callback([{ isIntersecting: false }]);
    expect(form.dataset.reveal).toBe("armed");
    observed?.callback([{ isIntersecting: true }]);
    expect(form.dataset.reveal).toBe("in");
    expect(observed?.disconnect).toHaveBeenCalled();
    cleanup?.();
    expect(form.dataset.reveal).toBeUndefined();
  });

  it("leaves the form filled with reduced motion or when it is already on screen", () => {
    const calm = stub({ reduced: true });
    expect(revealOnScroll(calm)).toBeUndefined();
    expect(calm.dataset.reveal).toBeUndefined();
    const visible = stub({ top: 300 });
    expect(revealOnScroll(visible)).toBeUndefined();
    expect(visible.dataset.reveal).toBeUndefined();
    expect(observed).toBeNull();
  });
});
