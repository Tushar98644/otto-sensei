import { ROUTES } from "@/components/site/routes";
import type { Locale } from "@/i18n/config";
import { loadMessages } from "@/i18n/messages";
import { localizer } from "@/i18n/pages";
import { publishedPages } from "@/i18n/publish";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { publishedLink, SiteBrand } from "./brand";
import c from "./chrome.module.css";
import { Icon } from "./icons";
import k from "./kit.module.css";
import { SiteNavMenu } from "./site-nav-menu";

// The home page's nav (c4) on every other public page: its section links lead back to the home page.
export async function SiteNav({ locale }: { locale: Locale }) {
  const [site, words, published] = await Promise.all([
    loadMessages(locale, "site"),
    loadMessages(locale, "homeClose"),
    publishedPages(locale),
  ]);
  const href = localizer(locale, published);
  const { nav, footer } = site;
  const links = [
    { href: ROUTES.howItWorks, label: footer.groups.product },
    { href: SEO_PATHS.startupJobs, label: nav.jobs },
    { href: SEO_PATHS.freeTools, label: footer.links.freeTools },
    { href: ROUTES.pricing, label: nav.pricing },
  ].flatMap((link) => publishedLink(href, published, link));
  return (
    <SiteNavMenu
      brand={<SiteBrand href={href(ROUTES.home)} />}
      links={links}
      copy={{
        navLabel: nav.label,
        menu: nav.menu,
        signIn: { href: href(ROUTES.login), label: nav.signIn },
        dashboard: { href: ROUTES.dashboard, label: nav.dashboard },
        cta: words.cta,
      }}
      icons={{
        menu: <Icon name="menu" />,
        close: <Icon name="x" />,
        chev: <Icon name="chev" />,
        arrow: <Icon name="arrow" />,
      }}
      classes={{
        wrap: cn(k.wrap),
        barCta: cn(k.btn, k.btnSm, k.btnPri, c.navCta),
        menuCta: cn(k.btn, k.btnLg, k.btnPri, c.mCta),
      }}
    />
  );
}
