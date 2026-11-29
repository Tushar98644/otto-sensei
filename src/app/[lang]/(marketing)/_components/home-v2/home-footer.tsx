import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/site-footer";
import type { Locale } from "@/i18n/config";

// Placeholder for builder C: the c4 footer, home page only; it keeps the payments line and the language links.
export function HomeFooter({ locale, languages }: { locale: Locale; languages: ReactNode }) {
  return <SiteFooter locale={locale} languages={languages} />;
}
