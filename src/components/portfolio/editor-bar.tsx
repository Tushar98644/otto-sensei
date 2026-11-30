"use client";

import {
  Check,
  Ellipsis,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Link2,
  LoaderCircle,
} from "lucide-react";
import { useId } from "react";
import { useMe } from "@/components/account/use-me";
import { useCopyLink } from "@/components/share/copy-link";
import { Button, buttonClasses } from "@/components/ui/button";
import { Menu } from "@/components/ui/menu";
import { useFormat, useMessages } from "@/i18n/client";
import { canPublishPortfolio } from "@/lib/portfolio/plan";
import { portfolioPath, type Portfolio } from "@/lib/portfolio/types";
import { cn } from "@/lib/utils";
import { useContentStore } from "./content/content-store";
import { saveLabel, viewsLabel } from "./lines";
import { setPublished, usePortfolioStore } from "./portfolio-store";
import { usePortfolioUrl } from "./use-portfolio-url";

type EditorBarProps = {
  portfolio: Portfolio;
  onPreview: () => void;
};

export function EditorBar({ portfolio, onPreview }: EditorBarProps) {
  const words = useMessages("portfolio");
  const format = useFormat();
  const bar = words.bar;
  const { user } = useMe();
  const saving = usePortfolioStore((state) => state.saving);
  const writing = useContentStore((state) => state.saving || state.dirty);
  const canPublish = user === null || canPublishPortfolio(user.plan);
  const url = usePortfolioUrl(portfolio.slug);
  const href = url || portfolioPath(portfolio.slug);
  const host = url ? new URL(url).host : "";
  const { copied, copy } = useCopyLink();
  const noteId = useId();
  const { published, views } = portfolio;
  const note = !published && !canPublish ? words.publishNote : null;
  const busy = saving || writing;
  const path = portfolioPath(portfolio.slug);

  const main = published ? (
    <Button variant="secondary" onClick={() => copy(url)} disabled={!url} className="min-w-32">
      {copied ? <Check aria-hidden /> : <Link2 aria-hidden />}
      {copied ? bar.copied : bar.copyLink}
    </Button>
  ) : (
    <Button
      onClick={() => void setPublished(true, words.store)}
      loading={saving}
      disabled={!canPublish}
      aria-describedby={note ? noteId : undefined}
      className="min-w-28"
    >
      <Globe aria-hidden />
      {bar.publish}
    </Button>
  );

  return (
    <header className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3 lg:flex-nowrap">
        <h1 className="order-1 text-[1.75rem]/9 font-semibold tracking-[-0.035em] text-ink lg:text-2xl/8">
          {words.title}
        </h1>
        <span className="order-2 flex shrink-0 items-center gap-2 text-[13px]/5 text-subtle">
          <span
            className={cn(
              "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium",
              published
                ? "bg-pass-soft text-pass-ink ring-1 ring-(--accent-line) ring-inset"
                : "bg-surface text-muted ring-1 ring-border-control ring-inset",
            )}
          >
            <span
              aria-hidden
              className={cn("size-1.5 rounded-full", published ? "bg-pass" : "bg-border-strong")}
            />
            {published ? bar.live : bar.draft}
          </span>
          {published ? (
            <span className="max-sm:hidden">{viewsLabel(words, format, views)}</span>
          ) : null}
        </span>

        <div className="order-5 flex h-10 min-w-0 basis-full items-center gap-2 rounded-xl border border-border bg-surface px-3 shadow-[var(--sh-1)] lg:order-3 lg:ml-3 lg:h-9 lg:max-w-sm lg:flex-1 lg:basis-auto lg:rounded-[10px]">
          <Globe aria-hidden className="size-3.5 shrink-0 text-subtle" />
          {published ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 truncate font-mono text-[13px]/5 text-ink decoration-border-strong underline-offset-4 hover:underline"
            >
              <span aria-hidden className="text-subtle">
                {host}
              </span>
              {path}
              <span className="sr-only"> {bar.newTab}</span>
            </a>
          ) : (
            <span className="min-w-0 truncate font-mono text-[13px]/5 text-muted">
              <span className="text-subtle">{host}</span>
              {path}
            </span>
          )}
        </div>

        <span className="order-3 ml-auto inline-flex shrink-0 items-center gap-1.5 text-[13px]/5 text-muted lg:order-4">
          {busy ? (
            <LoaderCircle aria-hidden className="size-3.5 animate-spin text-subtle" />
          ) : (
            <Check aria-hidden className="size-3.5 text-pass" />
          )}
          <span>{saveLabel(words, busy, published)}</span>
        </span>

        <div className="order-4 flex shrink-0 items-center gap-2 lg:order-5">
          <Button variant="secondary" onClick={onPreview} className="max-lg:hidden">
            <Eye aria-hidden />
            {bar.preview}
          </Button>
          {published ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "ghost", className: "max-xl:hidden" })}
            >
              {bar.openPage}
              <ExternalLink aria-hidden />
              <span className="sr-only">{bar.newTab}</span>
            </a>
          ) : null}
          {published ? (
            <Menu
              label={bar.pageActions}
              align="end"
              triggerLabel={bar.moreActions}
              triggerClassName={buttonClasses({ variant: "ghost", size: "icon" })}
              trigger={<Ellipsis aria-hidden />}
              items={[
                {
                  label: bar.openPage,
                  icon: ExternalLink,
                  onSelect: () => window.open(href, "_blank", "noopener,noreferrer"),
                },
                "separator",
                {
                  label: bar.takeDown,
                  icon: EyeOff,
                  description: bar.takeDownHint,
                  tone: "danger",
                  disabled: saving,
                  onSelect: () => void setPublished(false, words.store),
                },
              ]}
            />
          ) : null}
          <div className="max-lg:hidden">{main}</div>
        </div>
      </div>
      {note ? (
        <p id={noteId} className="max-w-prose text-sm/5 text-muted">
          {note}
        </p>
      ) : null}
      <span aria-live="polite" className="sr-only">
        {copied ? bar.linkCopied : ""}
      </span>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-surface/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgb(11_18_15/0.18)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl gap-2 [&>*]:flex-1">
          <Button variant="secondary" onClick={onPreview}>
            <Eye aria-hidden />
            {bar.preview}
          </Button>
          {main}
        </div>
      </div>
    </header>
  );
}
