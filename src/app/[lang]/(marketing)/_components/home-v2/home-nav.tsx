import { SiteHeader } from "@/components/site/site-header";
import type { Locale } from "@/i18n/config";

// Placeholder for builder C: the c4 nav, home page only (the shared SiteHeader stays as is elsewhere).
export function HomeNav({ locale }: { locale: Locale }) {
  return <SiteHeader locale={locale} />;
}
