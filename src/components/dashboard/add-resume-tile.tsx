"use client";

import { ChevronDown, Plus } from "lucide-react";
import { useMessages } from "@/i18n/client";
import { AddArt } from "./library/add-art";
import { NewResumeMenu } from "./new-resume-menu";
import type { StudioActions } from "./use-studio-actions";

// The folder card's body and tab, dashed because a file can be dropped here.
const EDGE =
  "border border-dashed border-border-control bg-surface transition-colors duration-200 group-hover/otto:border-border-control-hover group-aria-expanded/otto:border-border-control-hover";

// A file dropped on it goes to the studio through the dashboard's drop-anywhere overlay.
export function AddResumeTile({ actions }: { actions: StudioActions }) {
  const { library } = useMessages("dashboard");
  return (
    <div className="flex flex-1 flex-col">
      <NewResumeMenu
        actions={actions}
        triggerClassName="group/otto flex w-full flex-1 flex-col rounded-2xl text-left"
        trigger={
          <>
            <span
              aria-hidden
              className={`relative z-1 -mb-px flex h-8 w-fit items-center gap-1.5 rounded-t-xl border-b-0 px-3.5 font-mono text-[11px]/4 font-medium tracking-[0.08em] text-subtle uppercase ${EDGE}`}
            >
              <Plus className="size-3.5" strokeWidth={2} />
              {library.newTab}
            </span>
            <span
              className={`flex flex-1 flex-col rounded-[20px] rounded-tl-none p-2 shadow-[var(--sh-1)] ${EDGE}`}
            >
              <AddArt />
              <span className="flex flex-col px-2 pt-4 pb-2">
                <span className="inline-flex items-center gap-1.5 text-lg/6 font-medium tracking-tight text-ink">
                  {library.addTitle}
                  <ChevronDown
                    aria-hidden
                    className="size-4 text-muted transition-transform duration-200 ease-out group-hover/otto:translate-y-0.5 group-hover/otto:text-ink"
                  />
                </span>
                <span aria-hidden className="mt-1.5 max-w-72 text-sm/6 text-muted">
                  <span className="pointer-coarse:hidden">{library.addDrop}</span>
                  <span className="hidden pointer-coarse:inline">{library.addTouch}</span>
                </span>
              </span>
            </span>
          </>
        }
      />
    </div>
  );
}
