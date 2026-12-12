"use client";

import { use } from "react";
import { MessagesContext } from "@/i18n/provider";
import { OttoFrame, type OttoFrameProps } from "./otto-frame";

// Otto with no title given: named in the page's language where the page sends the common words (the dashboard), else in English.
export function OttoNamed(props: OttoFrameProps) {
  const title = use(MessagesContext)?.messages.common?.otto ?? "Otto the otter";
  return <OttoFrame {...props} title={title} />;
}
