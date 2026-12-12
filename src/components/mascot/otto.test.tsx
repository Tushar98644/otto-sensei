import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MessagesProvider } from "@/i18n/client";
import { loadMessages } from "@/i18n/messages";
import { Otto } from "./otto";

describe("Otto's title", () => {
  it("is his English name where no page words reach him", () => {
    const html = renderToStaticMarkup(<Otto />);
    expect(html).toContain('aria-label="Otto the otter"');
    expect(html).toContain("<title>Otto the otter</title>");
  });

  it("is his name in the page's language where the page sends the common words", async () => {
    const common = await loadMessages("es", "common");
    const html = renderToStaticMarkup(
      <MessagesProvider locale="es" messages={{ common }}>
        <Otto pose="read" />
        <Otto pose="worried" title="Otto, preocupado" />
      </MessagesProvider>,
    );
    expect(html).toContain('aria-label="Otto, la nutria"');
    expect(html).toContain("<title>Otto, la nutria</title>");
    expect(html).toContain('aria-label="Otto, preocupado"');
  });
});
