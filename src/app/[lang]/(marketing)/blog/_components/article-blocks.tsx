import { Fragment, type ReactNode } from "react";
import { IntentLink } from "@/components/site/intent-link";
import { Icon } from "@/components/site-v2/icons";
import k from "@/components/site-v2/kit.module.css";
import type { Messages } from "@/i18n/messages";
import { type BlogBlock, type BlogTop, type Inline, topText } from "@/lib/seo-pages/blog";
import { inlineParts } from "@/lib/seo-pages/blog/inline";
import { type BlogToolId, blogTool, toolPlan } from "@/lib/seo-pages/blog/tools";
import { cn } from "@/lib/utils";
import a from "./article.module.css";
import { CopyButton } from "./copy-button";

type ArticleWords = Messages["blog"]["article"];

export function InlineText({ text }: { text: Inline }) {
  return inlineParts(text).map((part, index) => {
    if (part.kind === "strong") return <strong key={index}>{part.text}</strong>;
    if (part.kind === "text") return <Fragment key={index}>{part.text}</Fragment>;
    return part.href.startsWith("/") ? (
      <IntentLink key={index} href={part.href}>
        {part.text}
      </IntentLink>
    ) : (
      <a key={index} href={part.href} target="_blank" rel="noopener noreferrer">
        {part.text}
      </a>
    );
  });
}

// A template's [blanks], marked so they stand out from the words around them.
function WithBlanks({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\])/).map((chunk, index) =>
    chunk.startsWith("[") ? (
      <span key={index} className={a.blank}>
        {chunk}
      </span>
    ) : (
      <Fragment key={index}>{chunk}</Fragment>
    ),
  );
}

function PlanTag({ id }: { id: BlogToolId }) {
  return <span className={cn(k.note, "rounded-full bg-(--bg-2) px-2 py-0.5")}>{toolPlan(id)}</span>;
}

// One of Otto's tools as a card in the flow of the text: its name, plan, what it does and a link.
export function ToolCard({
  id,
  text,
  className,
}: {
  id: BlogToolId;
  text?: Inline;
  className?: string;
}) {
  const tool = blogTool(id);
  return (
    <IntentLink
      href={tool.href}
      className={cn(
        "group flex items-start gap-4 rounded-2xl bg-surface p-5 no-underline! shadow-(--sh-1) ring-1 ring-(--line) transition-shadow hover:ring-(--line-2) sm:p-6",
        className,
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-[17px]/6 font-semibold tracking-[-0.015em] text-ink">
            {tool.title}
          </span>
          <PlanTag id={id} />
        </span>
        <span className="text-[15px]/[1.6] font-normal text-pretty text-muted">
          {text ? <InlineText text={text} /> : tool.text}
        </span>
      </span>
      <Icon
        name="arrow"
        className="mt-1 size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
      />
    </IntentLink>
  );
}

export function ArticleBlock({ block, t }: { block: BlogBlock; t: ArticleWords }): ReactNode {
  switch (block.type) {
    case "p":
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className={a.tableWrap}>
          <table className={a.table}>
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, index) => (
                    <td key={index}>
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "example":
      return (
        <figure className="mt-8! rounded-2xl bg-surface p-6 shadow-(--sh-1) ring-1 ring-(--line) sm:p-8">
          <p className={k.km}>{`${t.example} · ${block.title}`}</p>
          <p className="mt-2 text-[15px]/6 font-medium text-ink">{block.context}</p>
          <blockquote className={cn(a.quote, "mt-5")}>
            <p>{`“${block.text}”`}</p>
          </blockquote>
          <figcaption className="mt-6 border-t border-(--line) pt-4 text-[15px]/[1.6] text-muted">
            <span className="font-medium text-ink">{`${t.why}: `}</span>
            <InlineText text={block.why} />
          </figcaption>
        </figure>
      );
    case "note":
      return (
        <p className="rounded-xl bg-(--sand-2) px-5 py-4 text-[15px]/[1.6] text-muted ring-1 ring-(--line)">
          <InlineText text={block.text} />
        </p>
      );
    case "tool":
      return <ToolCard id={block.tool} text={block.text} />;
  }
}

// A glimpse of an article's top block on its card; the card's link already names the article.
export function TopPreview({ top, t }: { top: BlogTop; t: ArticleWords }) {
  const lines =
    top.kind === "template"
      ? top.parts.map((part) => ({ label: part.label, text: part.text }))
      : top.kind === "checklist"
        ? top.items.map((item, index) => ({ label: String(index + 1), text: item }))
        : [{ label: blogTool(top.tool).title, text: blogTool(top.tool).text }];
  return (
    <div aria-hidden="true" className={cn(k.pnl, k.tMint, "h-full p-3 sm:p-4")}>
      <p className={cn(k.eyebrow, "px-2 pt-2 pb-4")}>
        {top.kind === "checklist" ? t.checklist : t.top}
      </p>
      <ol className="divide-y divide-(--line) rounded-xl bg-surface shadow-(--sh-1) ring-1 ring-(--line)">
        {lines.slice(0, 3).map((line) => (
          <li key={line.label} className="flex flex-col gap-1 px-4 py-3.5 sm:px-5">
            <span className="text-sm/5 font-semibold text-ink">{line.label}</span>
            <span className="line-clamp-2 text-[13.5px]/[1.6] text-muted">
              <WithBlanks text={line.text} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// The useful thing at the top of an article: a template or checklist to copy, or a tool to open.
export function TopBlock({ top, t }: { top: BlogTop; t: ArticleWords }) {
  if (top.kind === "tool") {
    return (
      <section aria-labelledby="top-title" className={cn(k.pnl, k.tMint, "p-6 sm:p-8")}>
        <h2 id="top-title" className="text-xl/7 font-semibold tracking-[-0.02em] text-ink">
          {top.title}
        </h2>
        <p className="mt-2 text-[15px]/[1.6] text-pretty text-muted">
          <InlineText text={top.intro} />
        </p>
        <ToolCard id={top.tool} className="mt-6" />
      </section>
    );
  }
  return (
    <section aria-labelledby="top-title" className={cn(k.pnl, k.tMint, "p-3 sm:p-4")}>
      <div className="flex flex-col gap-4 px-3 pt-3 pb-5 sm:flex-row sm:items-start sm:justify-between sm:px-4 sm:pt-4">
        <div className="min-w-0">
          <p className={cn(k.eyebrow, "mb-3")}>{top.kind === "template" ? t.top : t.checklist}</p>
          <h2 id="top-title" className="text-[22px]/7 font-semibold tracking-[-0.02em] text-ink">
            {top.title}
          </h2>
          <p className="mt-2 max-w-[52ch] text-[15px]/[1.6] text-pretty text-muted">
            <InlineText text={top.intro} />
          </p>
        </div>
        <CopyButton
          text={topText(top)}
          label={t.copy}
          copiedLabel={t.copied}
          what={t.copyWhat}
          className="shrink-0 self-start bg-surface"
        />
      </div>
      {top.kind === "template" ? (
        <ol
          role="list"
          className="divide-y divide-(--line) rounded-xl bg-surface shadow-(--sh-1) ring-1 ring-(--line)"
        >
          {top.parts.map((part, index) => (
            <li
              key={part.label}
              className="grid gap-3 p-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6 sm:p-6"
            >
              <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1">
                <span className={cn(k.mono, "text-[12px] text-(--accent-ink)")}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[17px]/6 font-semibold tracking-[-0.015em] text-ink">
                  {part.label}
                </span>
                <span className="text-sm/5 text-subtle">{part.hint}</span>
              </div>
              <p className="text-[16px]/[1.75] text-pretty text-ink">
                <WithBlanks text={part.text} />
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <ul
          role="list"
          className="divide-y divide-(--line) rounded-xl bg-surface shadow-(--sh-1) ring-1 ring-(--line)"
        >
          {top.items.map((item) => (
            <li key={item} className="flex gap-3 px-5 py-4 text-[15px]/[1.6] text-ink sm:px-6">
              <Icon name="check" className="mt-1 size-4 shrink-0 text-(--accent)" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
