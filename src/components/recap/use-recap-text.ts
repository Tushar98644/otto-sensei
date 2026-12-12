"use client";

import { useMemo } from "react";
import { useFormat, useMessages } from "@/i18n/client";
import type { SlideText } from "./slides";

// The recap's words and formats in the page's language, with the Applications page's status names.
export function useRecapText(): SlideText {
  const words = useMessages("recap");
  const { statuses } = useMessages("applications");
  const format = useFormat();
  return useMemo(() => ({ words, format, statuses }), [words, format, statuses]);
}
