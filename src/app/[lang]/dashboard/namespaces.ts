import { APP_CHROME_NAMESPACES } from "@/i18n/app-namespaces";
import type { Namespace } from "@/i18n/messages";

// The messages the dashboard's client components read; the layout sends only these to the browser.
export const DASHBOARD_NAMESPACES = [
  ...APP_CHROME_NAMESPACES,
  // Otto's name, for every picture of him drawn without a title.
  "common",
  "dashboard",
  // Your week with Otto: the Home card and its slides.
  "recap",
  "jobs",
  "jobsShared",
  "applications",
  "letters",
  "share",
  "shareLinks",
  "onboarding",
  "workProfile",
  // The phone bar's account menu.
  "accountMenu",
] as const satisfies readonly Namespace[];

// Read by one page's parts only, so the page sends them in its own MessagesFor and every other page stays lighter.
export const PAGE_NAMESPACES = {
  applications: ["email"],
} as const satisfies Record<string, readonly Namespace[]>;
