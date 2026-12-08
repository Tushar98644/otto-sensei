import { eq } from "drizzle-orm";
import { beforeEach, describe, expect, it } from "vitest";
import { getDb } from "@/db/client";
import { notifications, resumes, shares } from "@/db/schema";
import { createUser, resetDb } from "@/lib/auth/test-helpers";
import { resetEnvForTests } from "@/lib/env";
import { sampleResume } from "@/lib/share/testing";
import { newSlug } from "@/lib/share/records";
import { DAY_MS } from "@/lib/time";
import { noteShareView, shareViewNotice, VIEW_ALERTS } from "./view-alerts";

const NOW = Date.UTC(2026, 10, 22, 13, 15);

async function share(userId: string, overrides: Partial<typeof shares.$inferInsert> = {}) {
  const db = await getDb();
  const id = crypto.randomUUID();
  await db.insert(shares).values({
    id,
    userId,
    resumeId: "resume-1",
    slug: newSlug(),
    snapshot: sampleResume(),
    views: 1,
    createdAt: NOW - 10 * DAY_MS,
    updatedAt: NOW - 10 * DAY_MS,
    ...overrides,
  });
  return id;
}

async function bell(userId: string) {
  const db = await getDb();
  return db
    .select({
      kind: notifications.kind,
      title: notifications.title,
      body: notifications.body,
      link: notifications.link,
    })
    .from(notifications)
    .where(eq(notifications.userId, userId));
}

beforeEach(async () => {
  await resetDb();
  process.env.CRON_SECRET = "test-cron-secret";
  process.env.NEXT_PUBLIC_APP_URL = "https://otto.test";
  resetEnvForTests();
});

describe("the notices", () => {
  it("say how many views, never who", () => {
    expect(shareViewNotice("Maya Chen, Stripe", 3, "en")).toEqual({
      title: "Someone opened your resume link",
      body: "Your link for “Maya Chen, Stripe” has 3 views so far.",
      link: "/dashboard/resumes",
    });
    expect(shareViewNotice("", 1, "en").body).toBe("Your resume link has 1 view so far.");
  });

  it("speak the owner's language", () => {
    expect(shareViewNotice("Maya Chen, Stripe", 1_204, "de")).toMatchObject({
      title: "Jemand hat deinen Lebenslauf-Link geöffnet",
      body: "Dein Link für „Maya Chen, Stripe“ hat bisher 1.204 Aufrufe.",
    });
  });
});

describe("noteShareView", () => {
  it("rings the bell once a day per link, named the way the owner named the resume", async () => {
    const maya = await createUser("maya@example.com");
    const db = await getDb();
    await db.insert(resumes).values({
      userId: maya.id,
      id: "resume-1",
      data: { ...sampleResume(), title: "Stripe, product design" },
      createdAt: NOW,
      updatedAt: NOW,
    });
    const id = await share(maya.id, { views: 2 });
    expect(await noteShareView(id, maya.id, NOW)).toBe(true);
    expect(await noteShareView(id, maya.id, NOW + 3 * 60 * 60 * 1000)).toBe(false);
    expect(await bell(maya.id)).toEqual([
      {
        kind: "share_viewed",
        title: "Someone opened your resume link",
        body: "Your link for “Stripe, product design” has 2 views so far.",
        link: "/dashboard/resumes",
      },
    ]);
    expect(await noteShareView(id, maya.id, NOW + VIEW_ALERTS.shareEveryMs)).toBe(true);
    expect(await bell(maya.id)).toHaveLength(2);
  });

  it("falls back to the name on the resume, and stays quiet for a link that was turned off", async () => {
    const maya = await createUser("maya@example.com");
    const open = await share(maya.id);
    const off = await share(maya.id, { revokedAt: NOW - DAY_MS });
    expect(await noteShareView(open, maya.id, NOW)).toBe(true);
    expect(await noteShareView(off, maya.id, NOW)).toBe(false);
    expect((await bell(maya.id)).map((row) => row.body)).toEqual([
      "Your link for “Maya Chen” has 1 view so far.",
    ]);
  });

  it("never alerts anyone but the link's owner", async () => {
    const maya = await createUser("maya@example.com");
    const ada = await createUser("ada@example.com");
    const id = await share(maya.id);
    expect(await noteShareView(id, ada.id, NOW)).toBe(false);
    expect(await bell(ada.id)).toEqual([]);
  });
});
