import { OPTIONAL_HOSTS } from "../manifest";
import type { ChromeApi, RegisteredScript } from "./chrome";

// "Let Otto open on every job site": an optional permission, and while it's granted, a small scout script on every page.

export const ALL_SITES = OPTIONAL_HOSTS;
export const SCOUT_ID = "otto-scout";

export function scoutScript(ottoOrigin: string): RegisteredScript {
  return {
    id: SCOUT_ID,
    matches: ALL_SITES,
    excludeMatches: [`${ottoOrigin}/*`],
    js: ["scout.js"],
    runAt: "document_idle",
    allFrames: true,
    persistAcrossSessions: true,
  };
}

const sameScript = (a: RegisteredScript, b: RegisteredScript) =>
  JSON.stringify([a.matches, a.excludeMatches, a.js, a.allFrames]) ===
  JSON.stringify([b.matches, b.excludeMatches, b.js, b.allFrames]);

// The scout is registered exactly while the permission is granted; an older registration is replaced.
export async function syncScout(
  api: Pick<ChromeApi, "permissions" | "scripting">,
  ottoOrigin: string,
): Promise<boolean> {
  const granted = await api.permissions.contains({ origins: ALL_SITES });
  const wanted = scoutScript(ottoOrigin);
  const [registered] = await api.scripting.getRegisteredContentScripts({ ids: [SCOUT_ID] });
  if (registered && (!granted || !sameScript(registered, wanted))) {
    await api.scripting.unregisterContentScripts({ ids: [SCOUT_ID] });
  }
  if (granted && (!registered || !sameScript(registered, wanted))) {
    await api.scripting.registerContentScripts([wanted]);
  }
  return granted;
}
