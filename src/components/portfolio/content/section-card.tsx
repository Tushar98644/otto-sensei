"use client";

import { ChevronDown, EyeOff } from "lucide-react";
import type { ReactNode } from "react";
import { useMessages } from "@/i18n/client";
import type { ContentSection, PortfolioContent } from "@/lib/portfolio/content";
import { CheckRow } from "../check-row";
import { editContent } from "./content-store";

export function SectionCard({
  title,
  meta,
  hidden,
  children,
  defaultOpen = false,
}: {
  title: string;
  meta?: string;
  hidden?: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-[14px] border border-border bg-surface shadow-[var(--sh-1)] open:border-border-control"
    >
      <summary className="flex min-h-15 cursor-pointer list-none items-center gap-3 rounded-[13px] px-4 py-3.5 -outline-offset-2 group-open:rounded-b-none hover:bg-surface-hover motion-safe:transition-colors sm:px-5 [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-[15px]/6 font-semibold tracking-[-0.01em] text-ink">{title}</span>
          {meta ? <span className="truncate text-[13px]/5 text-subtle">{meta}</span> : null}
          {hidden ? <HiddenNote>{hidden}</HiddenNote> : null}
        </span>
        <span
          aria-hidden
          className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted shadow-[var(--sh-1)]"
        >
          <ChevronDown className="size-4 group-open:rotate-180 motion-safe:transition-transform" />
        </span>
      </summary>
      <div className="flex flex-col gap-5 border-t border-border px-4 pt-5 pb-6 sm:px-5">
        {children}
      </div>
    </details>
  );
}

export function HiddenNote({ children }: { children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 text-sm/5 text-warn-ink">
      <EyeOff className="size-3.5 shrink-0" aria-hidden />
      <span className="min-w-0">{children}</span>
    </span>
  );
}

export function ShowRow({
  content,
  section,
  label,
}: {
  content: PortfolioContent;
  section: ContentSection;
  label: string;
}) {
  const words = useMessages("portfolioContent").fields;
  const hidden = content.hidden.includes(section);
  return (
    <div className="border-y border-border">
      <CheckRow
        checked={!hidden}
        label={label}
        hint={hidden ? words.hiddenKept : undefined}
        onChange={(show) =>
          editContent((current) => ({
            ...current,
            hidden: show
              ? current.hidden.filter((key) => key !== section)
              : [...current.hidden, section],
          }))
        }
      />
    </div>
  );
}
