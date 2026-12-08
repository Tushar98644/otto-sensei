import { and, eq, isNull, lte, or, sql } from "drizzle-orm";
import { ROUTES } from "@/components/site/routes";
import { getDb } from "@/db/client";
import { lockUser } from "@/db/locks";
import { resumes, shares } from "@/db/schema";
import type { Locale } from "@/i18n/config";
import { fmt } from "@/i18n/format";
import { formatFor } from "@/i18n/intl";
import { savedLocale } from "@/lib/account/language";
import { DAY_MS } from "@/lib/time";
import { emailMessages } from "./locale";
import { insertNotification } from "./records";

// Bell alerts when someone opens a share link, in the bell only: counts and when, never who.

export const VIEW_ALERTS = {
  // At most one bell alert per link per day.
  shareEveryMs: DAY_MS,
} as const;

export type ViewNotice = { title: string; body: string; link: string };

function viewCount(total: number, locale: Locale): string {
  return formatFor(locale).plural(emailMessages(locale).views.count, total);
}

export function shareViewNotice(name: string, total: number, locale: Locale): ViewNotice {
  const t = emailMessages(locale).views;
  const link = name.trim() ? fmt(t.namedLink, { name: name.trim() }) : t.resumeLink;
  return {
    title: t.shareTitle,
    body: fmt(t.shareBody, { link, views: viewCount(total, locale) }),
    link: ROUTES.dashboardResumes,
  };
}

// The owner's own name for the resume: its title in Otto, else the name on it.
const linkName = sql<string>`coalesce(
  nullif(trim((select ${resumes.data} ->> 'title' from ${resumes} where ${resumes.userId} = ${shares.userId} and ${resumes.id} = ${shares.resumeId})), ''),
  ${shares.snapshot} -> 'basics' ->> 'name',
  ''
)`;

// Called after a counted view; true when it made a bell alert.
export async function noteShareView(
  shareId: string,
  ownerId: string,
  now = Date.now(),
): Promise<boolean> {
  const db = await getDb();
  return db.transaction(async (tx) => {
    if (!(await lockUser(tx, ownerId))) return false;
    const [share] = await tx
      .update(shares)
      .set({ viewAlertedAt: now })
      .where(
        and(
          eq(shares.id, shareId),
          eq(shares.userId, ownerId),
          isNull(shares.revokedAt),
          or(
            isNull(shares.viewAlertedAt),
            lte(shares.viewAlertedAt, now - VIEW_ALERTS.shareEveryMs),
          ),
        ),
      )
      .returning({ views: shares.views, name: linkName });
    if (!share) return false;
    const notice = shareViewNotice(share.name, share.views, await savedLocale(tx, ownerId));
    await insertNotification(tx, { userId: ownerId, kind: "share_viewed", ...notice }, now);
    return true;
  });
}
