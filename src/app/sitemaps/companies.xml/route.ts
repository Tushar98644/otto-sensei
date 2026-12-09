import { loadCompanies } from "@/lib/job-feed/public-pages-load";
import { companiesSitemap, urlsetXml, xmlResponse } from "@/lib/seo/job-sitemaps";

// Rebuilt daily with the companies it lists; the ingest drops the cache it reads (public-cache.ts).
export const revalidate = 86400;

export async function GET(): Promise<Response> {
  const loaded = await loadCompanies();
  return xmlResponse(urlsetXml(await companiesSitemap(loaded?.companies ?? null, loaded?.builtAt)));
}
