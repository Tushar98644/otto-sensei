import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FolderTone = "plain" | "lavender" | "forest";

export type FolderCardProps = ComponentProps<"div"> & {
  // Without a label (a section heading names the card), the body stands alone.
  tab?: ReactNode;
  tone?: FolderTone;
  tabEnd?: ReactNode;
  bodyClassName?: string;
};

// The home page's bezel card: a white shell with its small mono label inside, over the body.
const LABELS: Record<FolderTone, string> = {
  plain: "text-subtle",
  lavender: "text-pass-ink",
  forest: "text-pass-ink",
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
    <div
      {...props}
      className={cn(
        "flex flex-col rounded-[20px] border border-border bg-surface shadow-[var(--sh-1)]",
        className,
      )}
    >
      {tab ? (
        <div className="flex min-h-11 items-center justify-between gap-3 px-4 pt-1">
          <span
            className={cn(
              "flex min-w-0 items-center gap-2 font-mono text-[11px]/4 font-medium tracking-[0.08em] uppercase",
              LABELS[tone],
            )}
          >
            {tone === "plain" ? null : (
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
            )}
            <span className="truncate">{tab}</span>
          </span>
          {tabEnd ? <div className="flex shrink-0 items-center">{tabEnd}</div> : null}
        </div>
      ) : null}
      <div
        className={cn(
          "flex-1 p-5",
          tab ? "rounded-b-[19px] pt-1" : "rounded-[19px]",
          bodyClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
