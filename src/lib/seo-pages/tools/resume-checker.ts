import { ROUTES } from "@/components/site/routes";
import { formatBytes } from "@/components/ui/file-check";
import { ANON_LIMITS, UPLOAD_LIMITS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { formatFor, type Format } from "@/i18n/intl";
import en from "@/i18n/messages/en/resume-checker";
import type { CheckId, CheckResultKey } from "@/lib/checks/types";
import type { FaqEntry } from "@/lib/seo/json-ld";
import type { SeoPage } from "../pages";
import { PRODUCT_PAGES_UPDATED, SEO_PATHS } from "../paths";

export const RESUME_CHECKER_PATH = "/resume-checker";

export const RESUME_CHECKER_PAGE: SeoPage = {
  path: RESUME_CHECKER_PATH,
  title: en.meta.title,
  description: en.meta.description,
  lastModified: PRODUCT_PAGES_UPDATED,
};

// Each file check named by its passing result in file-checks.ts, in the order the report runs them.
export const CHECK_NAMES = {
  "text-layer": "textReadable",
  "contact-email": "emailFound",
  "contact-phone": "phoneFound",
  "contact-in-header": "headerClear",
  sections: "sectionsFound",
  columns: "singleColumn",
  tables: "tablesNone",
  "text-boxes": "textBoxesNone",
  images: "imagesNone",
  icons: "iconsNone",
  dates: "datesConsistent",
  length: "lengthGood",
  bullets: "bulletsGood",
} as const satisfies Record<CheckId, CheckResultKey>;

export const CHECK_IDS = Object.keys(CHECK_NAMES) as CheckId[];

export type ResumeCheckerFaqKey = keyof typeof en.faq;

// In the English file's order, so a translation can't reorder the questions.
export const RESUME_CHECKER_FAQ_ORDER = Object.keys(en.faq) as ResumeCheckerFaqKey[];

// Where an answer's <link> goes; answers without one are left out.
export const RESUME_CHECKER_FAQ_LINKS: Partial<Record<ResumeCheckerFaqKey, string>> = {
  jobMatch: SEO_PATHS.jobMatch,
  next: ROUTES.pricing,
};

// The numbers the answers quote, all from the plan config.
export function resumeCheckerFaqValues(format: Format): Record<string, string> {
  return {
    checks: format.number(ANON_LIMITS.checksPerDay),
    size: formatBytes(UPLOAD_LIMITS.maxBytes),
    pages: format.number(UPLOAD_LIMITS.maxPages),
  };
}

// The questions in plain English text, for llms-full.txt and anything else that can't carry links.
export function resumeCheckerFaqText(): FaqEntry[] {
  const values = resumeCheckerFaqValues(formatFor("en"));
  return RESUME_CHECKER_FAQ_ORDER.map((key) => ({
    question: en.faq[key].question,
    answer: fmt(en.faq[key].answer.replace(/<\/?link>/g, ""), values),
  }));
}
