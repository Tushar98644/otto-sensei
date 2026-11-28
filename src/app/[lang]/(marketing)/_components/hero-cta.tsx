"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HERO_CTA_ID } from "@/components/site/hero-cta-in-view";
import { ROUTES } from "@/components/site/routes";
import { TextLink } from "@/components/site/text-link";
import { rich } from "@/i18n/rich";
import { useSavedResumeTitle } from "@/lib/store/saved-title";
import { pickResumeFile, preloadOpener } from "./home-picker";
import { PrimaryCta, type PrimaryCtaCopy } from "./primary-cta";

export type HeroCtaCopy = {
  cta: PrimaryCtaCopy;
  noSignup: string;
  another: string;
  jobPost: string;
  // The job match page in this page's language.
  jobMatch: string;
};

export function HeroCta({ copy }: { copy: HeroCtaCopy }) {
  const savedTitle = useSavedResumeTitle();
  return (
    <div className="mt-7 sm:mt-9">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <PrimaryCta copy={copy.cta} id={HERO_CTA_ID} savedTitle={savedTitle} />
        <p className="text-[0.9375rem]/[1.375rem] text-muted sm:text-base/6">
          {rich(copy.jobPost, {
            link: (chunk) => (
              <Link
                href={copy.jobMatch}
                className="group inline-flex items-center gap-1.5 font-medium text-primary decoration-1 underline-offset-4 hover:underline"
              >
                {chunk}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
            ),
          })}
        </p>
      </div>
      <p className="mt-3 text-[0.8125rem]/[1.125rem] text-subtle sm:mt-4 sm:text-sm">
        {savedTitle
          ? rich(copy.another, {
              link: (chunk) => (
                <TextLink
                  href={ROUTES.studio}
                  onMouseEnter={preloadOpener}
                  onFocus={preloadOpener}
                  onNavigate={(event) => {
                    if (pickResumeFile()) event.preventDefault();
                  }}
                >
                  {chunk}
                </TextLink>
              ),
            })
          : copy.noSignup}
      </p>
    </div>
  );
}
