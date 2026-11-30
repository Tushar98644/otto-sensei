"use client";

import type { ReactNode } from "react";
import { useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { PORTFOLIO_TEMPLATE_INFO, templateOrder } from "@/lib/portfolio/templates";
import { PORTFOLIO_TEMPLATE_IDS, type PortfolioTemplateId } from "@/lib/portfolio/types";
import { cn } from "@/lib/utils";
import type { TemplateSample } from "./live-template";
import { TemplatePreview } from "./template-preview";

export function TemplateGallery({
  sample,
  onPreview,
  action,
  className,
}: {
  sample: TemplateSample | null;
  onPreview: (id: PortfolioTemplateId) => void;
  action: (id: PortfolioTemplateId, name: string) => ReactNode;
  className?: string;
}) {
  const words = useMessages("portfolio");
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {templateOrder(PORTFOLIO_TEMPLATE_IDS).map((id) => {
        const { name } = PORTFOLIO_TEMPLATE_INFO[id];
        return (
          <li
            key={id}
            className="group/card flex flex-col rounded-[20px] border border-border bg-surface p-2 shadow-[var(--sh-1)] transition-colors duration-200 hover:border-border-control"
          >
            <button
              type="button"
              onClick={() => onPreview(id)}
              aria-label={fmt(words.previewFull, { name })}
              className="art-panel relative block overflow-hidden rounded-[14px] px-4 pt-4 text-left tint-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
            >
              <TemplatePreview
                id={id}
                sample={sample}
                sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
                className="-mb-5 rounded-t-[10px] rounded-b-none shadow-[0_0_0_1px_rgb(11_18_15/0.07),0_1px_2px_rgb(11_18_15/0.05),0_14px_28px_-14px_rgb(11_18_15/0.28)] ring-0 transition-[translate,box-shadow] duration-300 ease-out group-hover/card:-translate-y-1"
              />
            </button>
            <div className="flex flex-col gap-1 px-2.5 pt-3 pb-2.5">
              <div className="flex min-h-9 items-center justify-between gap-3">
                <p className="min-w-0 truncate text-[15px]/6 font-semibold tracking-[-0.01em] text-ink">
                  {name}
                </p>
                {action(id, name)}
              </div>
              <p className="text-sm/5 text-pretty text-muted">{words.templates[id]}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
