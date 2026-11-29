import "@/components/site-v2/site-v2.css";
import Link from "next/link";
import type { ReactNode } from "react";
import { Otto } from "@/components/mascot/otto";
import { siteButton } from "@/components/site-v2/button";
import c from "@/components/site-v2/chrome.module.css";
import k from "@/components/site-v2/kit.module.css";
import { SiteFooter } from "@/components/site-v2/site-footer";
import { SiteNav } from "@/components/site-v2/site-nav";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";
import { loadMessages } from "@/i18n/messages";
import { localizer } from "@/i18n/pages";
import { publishedPages } from "@/i18n/publish";
import { cn } from "@/lib/utils";
import type { LanguageLinks } from "./page-languages";
import { ROUTES } from "./routes";

// A 404's address isn't a page in any language, so its footer lists none.
const NO_LANGUAGES: LanguageLinks = { languages: [], pages: {}, sections: [] };

// Its async parts are awaited here, so it renders in one pass (tests too). The 404 in a page's language (src/app/[lang]/not-found.tsx), and in English for URLs no route matches (src/app/global-not-found.tsx).
export async function NotFoundPage({
  locale = DEFAULT_LOCALE,
  fonts,
}: {
  locale?: Locale;
  // <NotFoundFonts />, drawn by each 404 screen itself (src/app/site-fonts.test.ts).
  fonts: ReactNode;
}) {
  const site = await loadMessages(locale, "site");
  const href = localizer(locale, await publishedPages(locale));
  return (
    <div className="site-v2 flex min-h-dvh flex-col">
      {fonts}
      {await SiteNav({ locale })}
      <main id="main" className={cn("flex flex-1 items-center", c.main, k.rail)}>
        <div className={cn("container-page", k.hero, k.heroCenter, "py-24 sm:py-32")}>
          <Otto
            pose="worried"
            size={160}
            title={site.notFound.otto}
            className="size-32 sm:size-40"
          />
          <h1 className={cn(k.h1, "mt-4")}>{site.notFound.title}</h1>
          <p className={cn(k.lead, "max-w-md")}>{site.notFound.text}</p>
          <div className={cn(k.ctas, "mt-4 justify-center")}>
            <Link href={ROUTES.studio} prefetch={false} className={siteButton({ size: "lg" })}>
              {site.checkMyResume}
            </Link>
            <Link href={href(ROUTES.home)} className={siteButton({ variant: "ghost", size: "lg" })}>
              {site.notFound.home}
            </Link>
          </div>
        </div>
      </main>
      {await SiteFooter({ locale, languages: NO_LANGUAGES })}
    </div>
  );
}
