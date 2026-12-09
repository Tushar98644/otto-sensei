import { describe, expect, it } from "vitest";
import { scoutScript, SCOUT_ID, syncScout } from "./all-sites";
import type { RegisteredScript } from "./chrome";

const ORIGIN = "https://www.ottosensei.com";

function fakeChrome(granted: boolean, registered: RegisteredScript[] = []) {
  const calls: string[] = [];
  let scripts = [...registered];
  const api = {
    permissions: { contains: async () => granted } as never,
    scripting: {
      getRegisteredContentScripts: async () => scripts,
      registerContentScripts: async (added: RegisteredScript[]) => {
        calls.push("register");
        scripts = [...scripts, ...added];
      },
      unregisterContentScripts: async () => {
        calls.push("unregister");
        scripts = [];
      },
    } as never,
  };
  return { api, calls, scripts: () => scripts };
}

describe("the every-site scout", () => {
  it("is registered for every https page but Otto's own, in every frame, across restarts", async () => {
    const chrome = fakeChrome(true);
    expect(await syncScout(chrome.api, ORIGIN)).toBe(true);
    expect(chrome.scripts()).toEqual([
      {
        id: SCOUT_ID,
        matches: ["https://*/*"],
        excludeMatches: [`${ORIGIN}/*`],
        js: ["scout.js"],
        runAt: "document_idle",
        allFrames: true,
        persistAcrossSessions: true,
      },
    ]);
  });

  it("is left alone when already there, replaced when it changed, removed with the permission", async () => {
    const same = fakeChrome(true, [scoutScript(ORIGIN)]);
    await syncScout(same.api, ORIGIN);
    expect(same.calls).toEqual([]);

    const older = fakeChrome(true, [{ ...scoutScript(ORIGIN), js: ["old.js"] }]);
    await syncScout(older.api, ORIGIN);
    expect(older.calls).toEqual(["unregister", "register"]);

    const removed = fakeChrome(false, [scoutScript(ORIGIN)]);
    expect(await syncScout(removed.api, ORIGIN)).toBe(false);
    expect(removed.calls).toEqual(["unregister"]);

    const never = fakeChrome(false);
    await syncScout(never.api, ORIGIN);
    expect(never.calls).toEqual([]);
  });
});
