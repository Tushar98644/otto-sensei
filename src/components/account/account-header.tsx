import { cn } from "@/lib/utils";

// The account's initial on a mint disc: the sidebar's account row, the phone bar and the menus' header.
export function AccountAvatar({ email, className }: { email: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#d6ecdf] to-[#9fd3b6] font-semibold text-primary uppercase shadow-[var(--ring)]",
        className,
      )}
    >
      {email.trim().charAt(0)}
    </span>
  );
}

// The top of the account menus: who is signed in and on which plan, over a hairline. Spans only, so it can sit in a role="menu".
export function AccountHeader({
  email,
  plan,
  label,
}: {
  email: string;
  plan: string;
  label?: string;
}) {
  return (
    <span className="-mx-1.5 -mt-1.5 mb-1.5 flex items-center gap-3 border-b border-border px-4 pt-3.5 pb-3">
      <AccountAvatar email={email} className="size-9 text-sm" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm/5 font-medium text-ink">
          {label ? <span className="sr-only">{label} </span> : null}
          {email}
        </span>
        <span className="mt-0.5 truncate font-mono text-[11px]/4 tracking-[0.02em] text-subtle">
          {plan}
        </span>
      </span>
    </span>
  );
}
