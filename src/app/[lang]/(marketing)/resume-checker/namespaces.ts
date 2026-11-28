import type { Namespace } from "@/i18n/messages";

// What the checker's report reads in the browser: the studio's report words, each check's words and the drop zone's.
export const RESUME_CHECKER_TOOL_NAMESPACES = [
  "studio",
  "fileChecks",
  "ui",
] as const satisfies readonly Namespace[];
