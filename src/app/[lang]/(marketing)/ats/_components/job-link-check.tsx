"use client";

import Form from "next/form";
import { useId, useState } from "react";
import { OttoNote } from "@/components/mascot/otto-note";
import { TextLink } from "@/components/site/text-link";
import { siteButton } from "@/components/site-v2/button";
import { Icon } from "@/components/site-v2/icons";
import k from "@/components/site-v2/kit.module.css";
import { fmt } from "@/i18n/format";
import type { HiringSystemId } from "@/lib/ats/types";
import {
  type JobLinkWords,
  type SystemNames,
  jobLinkLine,
  readJobLink,
} from "@/lib/seo-pages/job-link";
import { JOB_MATCH_PARAM } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";

export type JobLinkCheckProps = {
  system: HiringSystemId;
  names: SystemNames;
  // The page's words, and where the match check and each guide live in its language.
  t: JobLinkWords;
  action: string;
  guidePaths: Readonly<Record<HiringSystemId, string>>;
  className?: string;
};

export function JobLinkCheck({
  system,
  names,
  t,
  action,
  guidePaths,
  className,
}: JobLinkCheckProps) {
  const id = useId();
  const [link, setLink] = useState("");
  const read = readJobLink(link);
  const other = read.kind === "system" && read.id !== system ? read.id : null;
  return (
    <div className={className}>
      <Form action={action} prefetch={false} className={k.field}>
        <label htmlFor={id} className={k.label}>
          {t.label}
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id={id}
            type="text"
            name={JOB_MATCH_PARAM}
            value={link}
            onChange={(event) => setLink(event.target.value)}
            required
            inputMode="url"
            enterKeyHint="go"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={2048}
            placeholder="https://…"
            className={cn(k.input, "max-sm:text-base")}
          />
          <button type="submit" className={siteButton({ className: "w-full shrink-0 sm:w-auto" })}>
            {t.submit}
            <Icon name="arrow" />
          </button>
        </div>
      </Form>
      <OttoNote size="sm" className="mt-6" message={jobLinkLine(read, system, names, t)}>
        {other ? (
          <TextLink href={guidePaths[other]}>{fmt(t.readGuide, { name: names[other] })}</TextLink>
        ) : null}
      </OttoNote>
    </div>
  );
}
