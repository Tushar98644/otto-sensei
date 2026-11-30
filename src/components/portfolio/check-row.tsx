"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CheckRowProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
};

// A checkbox drawn as a switch: each one saves the moment it flips.
export function CheckRow({ checked, onChange, label, hint, disabled = false }: CheckRowProps) {
  const hintId = useId();
  return (
    <label className="group/row flex min-h-12 cursor-pointer items-center gap-4 py-3 has-disabled:cursor-default">
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm/5 font-medium text-ink group-has-disabled/row:text-muted">
          {label}
        </span>
        {hint ? (
          <span id={hintId} className="text-[13px]/5 text-pretty text-muted">
            {hint}
          </span>
        ) : null}
      </span>
      <span className="relative inline-flex shrink-0">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.currentTarget.checked)}
          aria-describedby={hint ? hintId : undefined}
          className="peer absolute inset-0 m-0 size-full cursor-pointer appearance-none rounded-full opacity-0 disabled:cursor-default"
        />
        <span
          aria-hidden
          className="pointer-events-none flex h-5 w-9 items-center rounded-full bg-border-control p-0.5 shadow-[inset_0_1px_2px_rgb(11_18_15/0.08)] peer-checked:bg-pass peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pass peer-disabled:opacity-50 motion-safe:transition-colors peer-checked:[&>span]:translate-x-4"
        >
          <span className="size-4 rounded-full bg-white shadow-[0_1px_2px_rgb(11_18_15/0.22),0_0_0_0.5px_rgb(11_18_15/0.06)] motion-safe:transition-transform" />
        </span>
      </span>
    </label>
  );
}

export function EditorSection({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "flex flex-col gap-3 rounded-[14px] border border-border bg-surface px-4 pt-4 pb-4 shadow-[var(--sh-1)] sm:px-5",
        className,
      )}
    >
      <div className="flex flex-col gap-0.5">
        <h2 className="font-sans text-[15px]/6 font-semibold tracking-[-0.01em] text-ink">
          {title}
        </h2>
        {description ? <p className="text-[13px]/5 text-pretty text-muted">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function RowList({ children }: { children: ReactNode }) {
  return <div className="-mb-2 divide-y divide-border border-t border-border">{children}</div>;
}
