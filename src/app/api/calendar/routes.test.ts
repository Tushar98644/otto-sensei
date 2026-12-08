import { describe, expect, it } from "vitest";
import { GET, HEAD } from "./[token]/route";

describe("/api/calendar/<token>.ics", () => {
  it("answers 410 Gone, with and without a body", async () => {
    const res = GET();
    expect(res.status).toBe(410);
    expect(await res.text()).toMatch(/turned off/);
    const head = HEAD();
    expect(head.status).toBe(410);
    expect(await head.text()).toBe("");
  });
});
