import { loadStartupHub } from "@/lib/job-feed/public-pages-load";
import { startupJobsSitemap, urlsetXml, xmlResponse } from "@/lib/seo/job-sitemaps";

// Rebuilt daily with the jobs it lists; the ingest drops the cache it reads (public-cache.ts).
export const revalidate = 86400;

export async function GET(): Promise<Response> {
  return xmlResponse(urlsetXml(await startupJobsSitemap(await loadStartupHub())));
}
