import { loadStartupHub } from "@/lib/job-feed/public-pages-load";
import { startupJobsSitemap, urlsetXml, xmlResponse } from "@/lib/seo/job-sitemaps";

// Rebuilt hourly from the day's cached read (public-cache.ts), so a failed read, as in a build before its migration, never sticks for a day.
export const revalidate = 3600;

export async function GET(): Promise<Response> {
  return xmlResponse(urlsetXml(await startupJobsSitemap(await loadStartupHub())));
}
