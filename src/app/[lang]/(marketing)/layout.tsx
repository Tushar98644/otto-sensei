import type { ReactNode } from "react";
import { SiteFrame } from "@/components/site-v2/site-frame";

// Renders the page's <main> (the skip link targets #main): pages here must not add their own.
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <SiteFrame>{children}</SiteFrame>;
}
