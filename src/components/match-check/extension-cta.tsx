import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/components/site/routes";
import { buttonClasses } from "@/components/ui/button";
import matchCheckEn from "@/i18n/messages/en/match-check";
import { CHROME_STORE_URL } from "@/lib/extension/store";
import type { MatchCheckMessages } from "@/lib/match-check/copy";

export function ExtensionCta({ t = matchCheckEn }: { t?: MatchCheckMessages }) {
  const words = t.extension;
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-surface-muted p-4 sm:p-6">
      <p className="text-base/6 font-semibold text-ink">{words.title}</p>
      <p className="max-w-prose text-sm/6 text-muted">{words.body}</p>
      <Link
        className={buttonClasses({ className: "self-start" })}
        href={CHROME_STORE_URL ?? ROUTES.dashboardJobs}
        {...(CHROME_STORE_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {words.cta}
        <ArrowRight />
      </Link>
    </div>
  );
}
