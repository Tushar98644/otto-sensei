import { absoluteUrl } from "./urls";

export function sitemapUrls(base?: string): string[] {
  return ["/sitemap.xml"].map((path) => absoluteUrl(path, base));
}
