import type { ReactNode } from "react";
import { requirePublished } from "@/i18n/publish";
import { SEO_PATHS } from "@/lib/seo-pages/paths";

// English only until the blog namespace and its articles are translated (src/i18n/pages.ts); elsewhere /blog is a 404.
export default async function BlogLayout({ children }: { children: ReactNode }) {
  await requirePublished(SEO_PATHS.blog);
  return children;
}
