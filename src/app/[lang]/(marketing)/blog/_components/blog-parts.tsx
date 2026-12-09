import type { Metadata } from "next";
import { IntentLink } from "@/components/site/intent-link";
import { OttoIcon } from "@/components/site-v2/brand";
import { Icon } from "@/components/site-v2/icons";
import k from "@/components/site-v2/kit.module.css";
import { fmt } from "@/i18n/format";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import { localizedMetadata } from "@/i18n/publish";
import { BLOG_ARTICLES, type BlogArticle, readingMinutes } from "@/lib/seo-pages/blog";
import { calendarDateIn, type SeoPage } from "@/lib/seo-pages/pages";
import { BLOG_FEED_PATH, SEO_PATHS, blogPath } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { LINK_CLASSES, type LinkCard } from "../../ats/_components/guide-parts";

type ArticleWords = Messages["blog"]["article"];

// The blog's pages link its feed; an article also says when it was written and by whom.
export function blogMetadata(page: SeoPage, article?: BlogArticle): Promise<Metadata> {
  return localizedMetadata({
    title: page.title,
    absoluteTitle: page.absoluteTitle,
    description: page.description,
    path: page.path,
    feeds: { "application/rss+xml": BLOG_FEED_PATH },
    ...(article
      ? {
          article: {
            publishedTime: article.published,
            modifiedTime: article.updated,
            authors: [article.author],
            section: article.topic,
          },
        }
      : {}),
  });
}

export function updatedLine(article: BlogArticle, words: ArticleWords, format: Format): string {
  return fmt(words.updated, { date: calendarDateIn(format, article.updated) });
}

export function readTime(article: BlogArticle, words: ArticleWords, format: Format): string {
  return fmt(words.readTime, { minutes: format.number(readingMinutes(article)) });
}

// The byline: who wrote it, when it last changed and how long it takes to read.
export function ArticleMeta({
  article,
  words,
  format,
  className,
}: {
  article: BlogArticle;
  words: ArticleWords;
  format: Format;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm/6 text-muted",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 font-medium text-ink">
        <OttoIcon size={24} />
        {fmt(words.byline, { author: article.author })}
      </span>
      {/* On a phone the byline takes its own line, so this dot would end it. */}
      <span aria-hidden="true" className="text-(--line-2) max-sm:hidden">
        ·
      </span>
      <time dateTime={article.updated}>{updatedLine(article, words, format)}</time>
      <span aria-hidden="true" className="text-(--line-2)">
        ·
      </span>
      <span>{readTime(article, words, format)}</span>
    </div>
  );
}

// The newest articles as hairline rows, for pages that point readers to the blog.
export function LatestArticles({
  t,
  format,
  count = 3,
}: {
  t: Messages["blog"];
  format: Format;
  count?: number;
}) {
  return (
    <>
      <ul role="list" className={cn(k.rows, "mt-8 max-w-3xl")}>
        {BLOG_ARTICLES.slice(0, count).map((article) => (
          <li key={article.slug}>
            <IntentLink
              href={blogPath(article.slug)}
              className="group flex min-h-16 items-center justify-between gap-6 rounded-lg py-5"
            >
              <span className="flex flex-col gap-1">
                <span className="text-[17px]/7 font-semibold tracking-[-0.015em] text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-(--line-2)">
                  {article.title}
                </span>
                <span className={k.note}>
                  {`${article.topic} · ${readTime(article, t.article, format)}`}
                </span>
              </span>
              <Icon
                name="arrow"
                className="size-5 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
              />
            </IntentLink>
          </li>
        ))}
      </ul>
      <IntentLink
        href={SEO_PATHS.blog}
        className={cn(LINK_CLASSES, "mt-8 inline-flex min-h-11 items-center self-start text-sm/6")}
      >
        {t.freeTools.all}
      </IntentLink>
    </>
  );
}

export function articleCard(article: BlogArticle, words: ArticleWords, format: Format): LinkCard {
  return {
    href: blogPath(article.slug),
    title: article.title,
    text: article.description,
    meta: `${article.topic} · ${readTime(article, words, format)}`,
  };
}
