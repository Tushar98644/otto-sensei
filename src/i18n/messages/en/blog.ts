// The blog's words. English only (docs/blog.md): translating this namespace would publish the blog in that language.
export default {
  crumb: "Blog",
  index: {
    eyebrow: "Blog",
    title: "Job search guides",
    titleEm: "with something to use today.",
    intro:
      "Plain, practical guides to resumes, applications and interviews. Each one starts with a template, checklist or tool you can put to work right away.",
    latest: "Latest",
    read: "Read the guide",
    allTitle: "All articles",
    moreTitle: "More guides",
    feed: "RSS feed",
  },
  article: {
    byline: "By the {author}",
    updated: "Updated {date}",
    readTime: "{minutes} min read",
    contents: "On this page",
    top: "Template",
    checklist: "Checklist",
    copy: "Copy template",
    copied: "Copied",
    copyWhat: "template",
    example: "Example",
    why: "Why it works",
    toolsTitle: "Try it with Otto",
    faqTitle: "Questions people ask",
    relatedTitle: "Keep reading",
  },
  freeTools: {
    title: "From the blog",
    text: "Practical guides from the {brand} team, each with a template or checklist you can copy.",
    all: "All articles",
  },
} as const;
