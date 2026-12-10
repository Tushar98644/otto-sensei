import type { ReactNode } from "react";
import { requirePublished } from "@/i18n/publish";
import { SEO_PATHS } from "@/lib/seo-pages/paths";

// English only until the hiringReport namespace is translated (src/i18n/pages.ts); elsewhere the report is a 404.
export default async function HiringReportLayout({ children }: { children: ReactNode }) {
  await requirePublished(SEO_PATHS.hiringReport);
  return children;
}
