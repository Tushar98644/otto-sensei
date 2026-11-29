import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroTabList, HeroTabPanel, HeroTabs, tabAfterBar, tabForKey } from "./hero-tabs";

describe("hero tab keys", () => {
  it("moves with the arrows and wraps at both ends", () => {
    expect(tabForKey("ArrowRight", 0, 4)).toBe(1);
    expect(tabForKey("ArrowRight", 3, 4)).toBe(0);
    expect(tabForKey("ArrowLeft", 0, 4)).toBe(3);
    expect(tabForKey("ArrowLeft", 2, 4)).toBe(1);
  });

  it("jumps to the first and last tab with Home and End", () => {
    expect(tabForKey("Home", 2, 4)).toBe(0);
    expect(tabForKey("End", 1, 4)).toBe(3);
  });

  it("leaves other keys alone", () => {
    expect(tabForKey("Enter", 1, 4)).toBeNull();
    expect(tabForKey("ArrowDown", 1, 4)).toBeNull();
  });
});

describe("hero tab auto-advance", () => {
  it("moves on when the bar fills, back to the first after the last", () => {
    expect(tabAfterBar(0, 4, false)).toBe(1);
    expect(tabAfterBar(3, 4, false)).toBe(0);
  });

  it("never moves on under reduced motion", () => {
    expect(tabAfterBar(0, 4, true)).toBeNull();
  });
});

describe("hero tabs markup", () => {
  const html = renderToStaticMarkup(
    <HeroTabs>
      <HeroTabList label="Tabs" tabs={[{ label: "One" }, { label: "Two" }]} />
      <HeroTabPanel index={0}>first</HeroTabPanel>
      <HeroTabPanel index={1}>second</HeroTabPanel>
    </HeroTabs>,
  );

  it("selects the first tab and keeps every panel in the page", () => {
    expect(html).toContain('data-tab="0"');
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1);
    expect(html).toContain("first");
    expect(html).toContain("second");
  });

  it("ties each tab to its panel both ways", () => {
    const tabs = Array.from(html.matchAll(/id="([^"]+)" aria-controls="([^"]+)"/g));
    expect(tabs).toHaveLength(2);
    for (const [, tab, panel] of tabs) {
      expect(html).toContain(`id="${panel}" aria-labelledby="${tab}"`);
    }
  });
});
