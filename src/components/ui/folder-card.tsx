import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FolderTone = "plain" | "lavender" | "forest";

export type FolderCardProps = ComponentProps<"div"> & {
  // Without a tab (a section heading names the card), the body stands alone.
  tab?: ReactNode;
  tone?: FolderTone;
  tabEnd?: ReactNode;
  bodyClassName?: string;
};

const TABS: Record<FolderTone, string> = {
  plain: "border-border bg-surface text-subtle",
  lavender: "border-border bg-surface text-pass-ink",
  forest: "border-primary bg-primary text-white",
};

export function FolderCard({
  tab,
  tone = "plain",
  tabEnd,
  className,
  bodyClassName,
  children,
  ...props
}: FolderCardProps) {
  return (
    <div {...props} className={cn("flex flex-col", className)}>
      {tab ? (
        <div className="flex items-end justify-between gap-3">
          <div
            className={cn(
              "relative z-1 -mb-px flex h-8 max-w-full min-w-0 items-center rounded-t-xl border border-b-0 px-3.5 font-mono text-[11px]/4 font-medium tracking-[0.08em] uppercase",
              TABS[tone],
            )}
          >
            <span className="truncate">{tab}</span>
          </div>
          {tabEnd ? <div className="flex shrink-0 items-center pb-1.5">{tabEnd}</div> : null}
        </div>
      ) : null}
      <div
        className={cn(
          "flex-1 rounded-[20px] border border-border bg-surface p-5 shadow-[var(--sh-1)]",
          tab && "rounded-tl-none",
          bodyClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
