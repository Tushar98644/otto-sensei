"use client";

import type { ReactNode } from "react";
import { IntentLink } from "@/components/site/intent-link";
import { ROUTES } from "@/components/site/routes";
import { Spinner } from "@/components/ui/spinner";
import { fmt } from "@/i18n/format";
import { useSavedResumeTitle } from "@/lib/store/saved-title";
import { pickResumeFile, preloadOpener, useHomeUpload } from "../home-picker";

export type CheckResumeCopy = { check: string; continueWith: string };

export type CheckResumeLinkProps = {
  copy: CheckResumeCopy;
  className?: string;
  id?: string;
  // Drawn after the words (the server passes the arrow icon); a spinner replaces it while the file opens.
  trailing?: ReactNode;
};

// PrimaryCta's flow with the home page's own look: HomeUpload must be on the page for the picker to open.
export function CheckResumeLink({ copy, className, id, trailing }: CheckResumeLinkProps) {
  const { opening } = useHomeUpload();
  const savedTitle = useSavedResumeTitle();
  const picks = !savedTitle;
  return (
    <IntentLink
      id={id}
      href={ROUTES.studio}
      aria-busy={opening ? true : undefined}
      onMouseEnter={picks ? preloadOpener : undefined}
      onTouchStart={picks ? preloadOpener : undefined}
      onFocus={picks ? preloadOpener : undefined}
      onNavigate={(event) => {
        if (picks && pickResumeFile()) event.preventDefault();
      }}
      className={className}
    >
      {savedTitle ? fmt(copy.continueWith, { title: savedTitle }) : copy.check}
      {opening ? <Spinner className="size-4" /> : trailing}
    </IntentLink>
  );
}
