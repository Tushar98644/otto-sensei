import { cn } from "@/lib/utils";
import { IntentLink, type IntentLinkProps } from "./intent-link";

// Public pages underline in their light hairline (site-v2 --line-2); the studio has none and keeps its own.
export function TextLink({ className, ...props }: IntentLinkProps) {
  return (
    <IntentLink
      {...props}
      className={cn(
        "rounded-sm font-medium text-ink underline decoration-[var(--line-2,var(--color-border-strong))] underline-offset-4 transition-colors hover:decoration-ink",
        className,
      )}
    />
  );
}
