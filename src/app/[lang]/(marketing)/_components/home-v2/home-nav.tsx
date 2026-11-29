import { getImageProps } from "next/image";
import Link from "next/link";
import { ROUTES } from "@/components/site/routes";
import { BRAND } from "@/config/brand";
import type { Locale } from "@/i18n/config";
import { loadMessages } from "@/i18n/messages";
import { localizer, pageKey, type Localize, type PageKey } from "@/i18n/pages";
import { publishedPages } from "@/i18n/publish";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import c from "./chrome.module.css";
import { HOME_ANCHORS } from "./context";
import { HomeNavMenu, type HomeNavLink } from "./home-nav-menu";
import { Icon } from "./icons";
import ui from "./ui.module.css";

export const OTTO_ICON_SRC = "/brand/otto-sensei-icon-512.png";

// The otter app icon at a fixed size, as a plain <img> (no image runtime on the page).
export function OttoIcon({
  size,
  alt = "",
  eager = false,
}: {
  size: number;
  alt?: string;
  eager?: boolean;
}) {
  const { props } = getImageProps({
    src: OTTO_ICON_SRC,
    alt,
    width: size,
    height: size,
    loading: eager ? "eager" : "lazy",
  });
  // eslint-disable-next-line @next/next/no-img-element -- next/image's own props, without its client runtime
  return <img {...props} alt={alt} />;
}

export function HomeBrand({ href }: { href: string }) {
  return (
    <Link href={href} prefetch={false} className={c.brand}>
      <OttoIcon size={28} eager />
      {BRAND.name}
    </Link>
  );
}

// A link only to a page published in this language; in-page targets and mail links always stay.
export function publishedLink(
  href: Localize,
  published: ReadonlySet<PageKey>,
  link: HomeNavLink,
): HomeNavLink[] {
  if (!link.href.startsWith("/")) return [link];
  const key = pageKey(link.href);
  return key !== null && published.has(key) ? [{ ...link, href: href(link.href) }] : [];
}

// The c4 nav, on the home page only: the shared SiteHeader stays as it is everywhere else.
export async function HomeNav({ locale }: { locale: Locale }) {
  const [site, words, published] = await Promise.all([
    loadMessages(locale, "site"),
    loadMessages(locale, "homeClose"),
    publishedPages(locale),
  ]);
  const href = localizer(locale, published);
  const { nav, footer } = site;
  const links = [
    { href: `#${HOME_ANCHORS.features}`, label: footer.groups.product },
    { href: `#${HOME_ANCHORS.jobs}`, label: nav.jobs },
    { href: SEO_PATHS.freeTools, label: footer.links.freeTools },
    { href: `#${HOME_ANCHORS.pricing}`, label: nav.pricing },
  ].flatMap((link) => publishedLink(href, published, link));
  return (
    <HomeNavMenu
      brand={<HomeBrand href={href(ROUTES.home)} />}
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
        wrap: cn(ui.wrap),
        barCta: cn(ui.btn, ui.btnSm, ui.btnPri, c.navCta),
        menuCta: cn(ui.btn, ui.btnLg, ui.btnPri, c.mCta),
      }}
    />
  );
}
