import "server-only";
import { findingLines, notEnoughText, waitingText } from "@/components/dashboard/applications/copy";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";
import { formatFor } from "@/i18n/intl";
import { loadMessages } from "@/i18n/messages";
import { ENGLISH_WORKING, type WorkingWords } from "./build";
import { ENGLISH, type RecapText } from "./summary";

// What the server writes and stores with a week, in the account's language: the bell note and the "what's working" lines.

export type StoredWords = { text: RecapText; working: WorkingWords };

export async function storedWords(locale: Locale): Promise<StoredWords> {
  if (locale === DEFAULT_LOCALE) return { text: ENGLISH, working: ENGLISH_WORKING };
  const format = formatFor(locale);
  // The finding reads as it does on the Applications page, so it uses that page's words.
  const [words, applications] = await Promise.all([
    loadMessages(locale, "recap"),
    loadMessages(locale, "applications"),
  ]);
  return {
    text: { words, format },
    working: {
      finding(comparison) {
        const { lead, rest } = findingLines(comparison, applications);
        // The page marks the number with <b>; the slide keeps it as its own part.
        const [before = "", mark = "", tail = ""] = lead.split(/<\/?b>/);
        return { lead: before, mark, tail, rest };
      },
      notEnough: (comparison) => notEnoughText(comparison, applications, format),
      waiting: (count) => waitingText(count, applications, format),
    },
  };
}
