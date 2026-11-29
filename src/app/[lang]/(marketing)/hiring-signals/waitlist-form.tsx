"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { SiteButton } from "@/components/site-v2/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { Messages } from "@/i18n/messages";
import {
  isWaitlistEmail,
  WAITLIST_FEATURES,
  WAITLIST_LIMITS,
  waitlistRequest,
  type WaitlistFeature,
} from "./waitlist";

type Words = Messages["hiringSignals"]["waitlist"];
type Status = "idle" | "sending" | "done" | "failed";

export function WaitlistForm({
  t,
  pagePath,
  privacy,
}: {
  t: Words;
  pagePath: string;
  privacy: ReactNode;
}) {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [features, setFeatures] = useState<WaitlistFeature[]>([]);
  const [badEmail, setBadEmail] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  function toggle(feature: WaitlistFeature, on: boolean) {
    setFeatures((current) =>
      on ? [...current, feature] : current.filter((picked) => picked !== feature),
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isWaitlistEmail(email)) {
      setBadEmail(true);
      return;
    }
    setBadEmail(false);
    setStatus("sending");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(waitlistRequest({ email, features, note, pagePath })),
      });
      setStatus(res.ok ? "done" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "done")
    return (
      <p role="status" className="text-lg/7 text-ink">
        {t.done}
      </p>
    );

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <fieldset className="flex flex-col gap-1">
        <legend className="mb-2 text-sm font-medium text-ink">{t.pick}</legend>
        {WAITLIST_FEATURES.map((feature) => (
          <label key={feature} className="flex min-h-11 cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="features"
              value={feature}
              checked={features.includes(feature)}
              onChange={(event) => toggle(feature, event.target.checked)}
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-ink"
            />
            <span className="text-sm text-ink">{t.features[feature]}</span>
          </label>
        ))}
      </fieldset>
      <Field label={t.email} hint={t.emailHint} error={badEmail ? t.invalidEmail : undefined}>
        <Input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={WAITLIST_LIMITS.emailChars}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </Field>
      <Field label={t.note} hint={t.noteHint}>
        <Input
          name="note"
          maxLength={WAITLIST_LIMITS.noteChars}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </Field>
      <div className="flex flex-col gap-3">
        <SiteButton
          type="submit"
          size="lg"
          loading={status === "sending"}
          className="sm:self-start"
        >
          {t.submit}
        </SiteButton>
        <p
          role="status"
          aria-live="polite"
          className="text-sm font-medium text-fail-ink empty:hidden"
        >
          {status === "failed" ? t.failed : ""}
        </p>
      </div>
      <p className="text-sm text-subtle">{privacy}</p>
    </form>
  );
}
