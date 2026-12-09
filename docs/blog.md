# Blog

The blog lives at `/blog` (index) and `/blog/<slug>` (article). It is **English only**: other languages don't list it, don't link it, and `/es/blog` is a 404. Each page has its own canonical and no hreflang alternates, so there is no duplicate content.

## Where things are

| What                                                     | Where                                                                                         |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Articles (typed TS, one file each)                       | `src/lib/seo-pages/blog/articles/`                                                            |
| Article list, related articles, plain text, reading time | `src/lib/seo-pages/blog/index.ts`                                                             |
| Article shape                                            | `src/lib/seo-pages/blog/types.ts`                                                             |
| Otto tools an article can link, with their plan          | `src/lib/seo-pages/blog/tools.ts`                                                             |
| RSS feed                                                 | `src/lib/seo-pages/blog/rss.ts`, served by `src/app/blog/rss.xml/route.ts` at `/blog/rss.xml` |
| Pages                                                    | `src/app/[lang]/(marketing)/blog/` (`page.tsx`, `[slug]/page.tsx`, `_components/`)            |
| Page words (eyebrow, byline, "Copy template")            | `src/i18n/messages/en/blog.ts`                                                                |
| Tests                                                    | `src/lib/seo-pages/blog/blog.test.ts`, `src/app/[lang]/(marketing)/blog/blog-pages.test.tsx`  |

No MDX: articles are typed objects like the resume examples and ATS guides, so the tests can check every word, and there's no new dependency.

## Add an article

1. Copy `articles/tell-me-about-yourself.ts` to `articles/<slug>.ts` and rename the export.
2. Fill in:
   - `slug`: lowercase words joined by `-`. Never change it once published.
   - `title`: under 60 characters. It's the H1 and the search title.
   - `crumb`: a short name for the breadcrumb (32 characters at most), so it fits a phone.
   - `description`: 140 to 155 characters.
   - `topic`: one or two words, such as `Interviews` or `Resumes`.
   - `published` and `updated`: `YYYY-MM-DD`. Bump `updated` when the article changes in substance.
   - `author`: `BLOG_AUTHOR` ("Otto Sensei team").
   - `lead`: one or two sentences under the title.
   - `top`: the useful thing at the top: a `template` (parts with `[blanks]`; the page adds a copy button), a `checklist`, or a `tool`.
   - `sections`: each with a stable `id` (its anchor) and blocks: `p`, `ul`, `ol`, `table`, `example`, `note`, `tool`.
   - `faq`: three or more questions. They become FAQPage JSON-LD word for word.
   - `tools`: the Otto tools to show at the end (keys of `BLOG_TOOLS`).
   - `related`: other article slugs, most related first; the newest others fill the rest.
3. Add the import to the `ARTICLES` list in `src/lib/seo-pages/blog/index.ts`.
4. Run `bunx vitest run src/lib/seo-pages/blog "src/app/[lang]/(marketing)/blog"` and `bun run typecheck`.

Inline text supports only `**bold**` and `[label](/path)` links. Internal links must be pages the site serves; external links must be `https://`.

That's all: the sitemap, `llms.txt`, `llms-full.txt`, the RSS feed, the index page, the free tools page's "From the blog" list and the JSON-LD all read the article list.

## Writing rules (the tests check most of them)

- US English for readers anywhere. No India-only terms (lakh, CTC, fresher and so on).
- No statistics without a source shown on the page: no percentages, "studies show" or "1 in 5".
- No promises: nothing like "guaranteed", "beat the ATS" or "you will get the job".
- Name Pro features as Pro. A `tool` block about a Pro tool must say `PLANS.pro.name` in its text; tool cards show Free or Pro from `src/config/plans.ts`.
- Made-up examples say they're made up.

## SEO

- Metadata: title, description, canonical, `og:type` `article` with published and modified times, and an RSS `<link rel="alternate">`.
- Share image: the site's `/opengraph-image`.
- JSON-LD: `Article`, `BreadcrumbList` and `FAQPage`, all from the same data the page shows.
- Sitemap: every article with its `updated` day; the index takes the newest one.

## Translating later

The blog publishes in a language once the `blog` namespace exists there (`src/i18n/pages.ts`). Don't translate that namespace until the articles themselves have translations, or the language would publish English articles under its prefix.
