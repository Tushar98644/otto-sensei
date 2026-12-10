import { DEFAULT_LOCALE, localeFromSegment } from "@/i18n/config";
import { loadHiringReport } from "@/lib/job-feed/public-pages-load";
import { isoDay, reportCsv } from "@/lib/seo-pages/hiring-report";

// Rebuilt hourly from the day's cached read (public-cache.ts), like the page it sits under.
export const revalidate = 3600;

// The report's tables for spreadsheets; English only, like the page (src/proxy.ts serves it at /startup-hiring-report/data.csv).
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> },
): Promise<Response> {
  if (localeFromSegment((await params).lang) !== DEFAULT_LOCALE)
    return new Response("Not found", { status: 404 });
  const report = await loadHiringReport();
  if (!report) return new Response("The report can't be read right now.", { status: 503 });
  return new Response(reportCsv(report), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="startup-hiring-report-${isoDay(report.builtAt)}.csv"`,
    },
  });
}
