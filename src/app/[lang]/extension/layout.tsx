import type { ReactNode } from "react";
import { SiteFrame } from "@/components/site-v2/site-frame";

// The public pages' frame (fonts, nav, rails, footer); it renders the page's <main>, so pages here add none.
export default function ExtensionLayout({ children }: { children: ReactNode }) {
  return <SiteFrame>{children}</SiteFrame>;
}
