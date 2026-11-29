import type { ReactNode } from "react";
import {
  HomeFonts,
  HOME_FONT_CLASSES,
} from "@/app/[lang]/(marketing)/_components/home-v2/home-fonts";
import c from "@/app/[lang]/(marketing)/_components/home-v2/chrome.module.css";
import { HomeFooter } from "@/app/[lang]/(marketing)/_components/home-v2/home-footer";
import { HomeNav } from "@/app/[lang]/(marketing)/_components/home-v2/home-nav";
import { IconSymbols } from "@/app/[lang]/(marketing)/_components/home-v2/icons";
import { SmoothScroll } from "@/app/[lang]/(marketing)/_components/smooth-scroll";
import { LanguageHintLoader } from "@/components/site/language-hint-loader";
import { languageHints } from "@/components/site/language-hints";
import { languageLinks } from "@/components/site/language-links";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { cn } from "@/lib/utils";

// The home page's own frame (c4 nav and footer); every other marketing page keeps (marketing)/layout.tsx.
export default async function HomeLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const links = await languageLinks();
  return (
    <div className={cn(HOME_FONT_CLASSES, "flex min-h-dvh flex-col home-v2")}>
      <HomeFonts />
      <IconSymbols />
      <SmoothScroll />
      <HomeNav locale={locale} />
      <main id="main" className={cn("flex-1", c.main)}>
        {children}
      </main>
      <HomeFooter locale={locale} languages={links} />
      {locale === DEFAULT_LOCALE ? (
        <LanguageHintLoader hints={await languageHints()} links={links} />
      ) : null}
    </div>
  );
}
