import Link from "next/link";
import { MERCHANT } from "@/app/[lang]/(marketing)/_components/merchant";
import { LanguagePicker } from "@/components/site/language-picker";
import type { LanguageLinks } from "@/components/site/page-languages";
import { ROUTES } from "@/components/site/routes";
import { BRAND } from "@/config/brand";
import type { Locale } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { loadMessages } from "@/i18n/messages";
import { localizer } from "@/i18n/pages";
import { publishedPages } from "@/i18n/publish";
import { hubAnchor } from "@/lib/seo-pages/free-tools";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { publishedLink, SiteBrand, type SiteLink } from "./brand";
import c from "./chrome.module.css";
import { Icon } from "./icons";
import k from "./kit.module.css";

const SHOW_SUPPORT_EMAIL = !BRAND.supportEmail.toLowerCase().endsWith("@example.com");

export type SiteFooterColumn = { id: string; title: string; links: SiteLink[] };

// The home page's footer columns (c4), with its in-page links pointed back at the home page.
export async function siteFooterColumns(locale: Locale): Promise<SiteFooterColumn[]> {
  const [site, words, published] = await Promise.all([
    loadMessages(locale, "site"),
    loadMessages(locale, "homeClose"),
    publishedPages(locale),
  ]);
  const href = localizer(locale, published);
  const { groups, links } = site.footer;
  const own = words.footer;
  const columns: SiteFooterColumn[] = [
    {
      id: "product",
      title: groups.product,
      links: [
        { href: ROUTES.howItWorks, label: own.links.resumeCheck },
        { href: ROUTES.jobsSection, label: own.links.jobs },
        { href: `${ROUTES.home}#chrome`, label: own.links.chrome },
        { href: ROUTES.pricing, label: links.pricing },
      ],
    },
    {
      id: "free-tools",
      title: links.freeTools,
      links: [
        { href: SEO_PATHS.resumeChecker, label: own.links.resumeChecker },
        { href: SEO_PATHS.resumeTemplates, label: links.resumeTemplates },
        { href: SEO_PATHS.resumeExamples, label: links.resumeExamples },
        { href: SEO_PATHS.jobMatch, label: links.jobMatch },
      ],
    },
    {
      id: "explore",
      title: own.groups.explore,
      links: [
        { href: SEO_PATHS.resumeBuilder, label: links.resumeBuilder },
        { href: SEO_PATHS.applicationTracker, label: links.applicationTracker },
        { href: SEO_PATHS.ats, label: links.atsGuides },
        { href: SEO_PATHS.compare, label: links.comparisons },
        { href: SEO_PATHS.blog, label: links.blog },
        { href: SEO_PATHS.startupJobs, label: links.startupJobs },
        { href: SEO_PATHS.companies, label: links.companies },
        { href: SEO_PATHS.hiringReport, label: links.hiringReport },
      ],
    },
    {
      id: "company",
      title: own.groups.company,
      links: [
        { href: hubAnchor("mcp"), label: own.links.connector },
        ...(SHOW_SUPPORT_EMAIL
          ? [{ href: `mailto:${BRAND.supportEmail}`, label: own.links.contact }]
          : []),
      ],
    },
    {
      id: "legal",
      title: groups.legal,
      links: [
        { href: ROUTES.privacy, label: links.privacy },
        { href: ROUTES.terms, label: links.terms },
        { href: ROUTES.refunds, label: links.refunds },
        { href: ROUTES.acceptableUse, label: links.acceptableUse },
      ],
    },
  ];
  return columns
    .map((column) => ({
      ...column,
      links: column.links.flatMap((link) => publishedLink(href, published, link)),
    }))
    .filter((column) => column.links.length > 0);
}

// The home page's footer (c4) on every other public page, with the payments line and the language links.
export async function SiteFooter({
  locale,
  languages,
}: {
  locale: Locale;
  languages: LanguageLinks;
}) {
  const [site, words, columns, published] = await Promise.all([
    loadMessages(locale, "site"),
    loadMessages(locale, "homeClose"),
    siteFooterColumns(locale),
    publishedPages(locale),
  ]);
  const { footer } = site;
  return (
    <footer id="footer" className={cn(c.foot, k.rail)}>
      <div className={k.wrap}>
        <div className={c.footGrid}>
          <div className={c.footBrand}>
            <SiteBrand href={localizer(locale, published)(ROUTES.home)} />
            <p>{words.footer.tagline}</p>
          </div>
          <nav aria-label={footer.label} className={c.footNav}>
            {columns.map((column) => (
              <div key={column.id} className={c.fcol}>
                <h2 id={`site-footer-${column.id}`}>{column.title}</h2>
                <ul aria-labelledby={`site-footer-${column.id}`}>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("/") ? (
                        <Link href={link.href} prefetch={false}>
                          {link.label}
                        </Link>
                      ) : (
                        <a href={link.href}>{link.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={c.footBot}>
          <span>
            © {new Date().getUTCFullYear()} {BRAND.name} ·{" "}
            {fmt(footer.payments, { merchant: MERCHANT.name })}
          </span>
          <LanguagePicker
            label={footer.language}
            current={locale}
            links={languages}
            icon={<Icon name="globe" />}
          />
        </div>
      </div>
      <div aria-hidden="true" className={c.wordmark}>
        {BRAND.name}
      </div>
    </footer>
  );
}
