import { ROUTES } from "@/components/site/routes";
import { TextLink } from "@/components/site/text-link";
import { rich } from "@/i18n/rich";
import type { HomeMessages, HomeProps } from "./home-copy";
import { Section, SectionHeader } from "./section";

const PLEDGES: readonly (keyof HomeMessages["wontDo"]["pledges"])[] = [
  "score",
  "numbers",
  "download",
  "file",
];

export function WontDo({ t, href }: Pick<HomeProps, "t" | "href">) {
  const words = t.wontDo;
  return (
    <Section
      labelledBy="wont-do-title"
      className="mt-12 bg-cream py-20 sm:mt-16 sm:py-28"
      lazySize="[contain-intrinsic-size:auto_800px] sm:[contain-intrinsic-size:auto_700px] lg:[contain-intrinsic-size:auto_635px]"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-24">
        <SectionHeader
          id="wont-do-title"
          title={words.title}
          className="lg:sticky lg:top-24 lg:self-start"
        />
        <ul role="list" className="divide-y divide-cream-line border-y border-cream-line">
          {PLEDGES.map((key) => {
            const { claim, reason } = words.pledges[key];
            return (
              <li key={key} className="grid gap-2 py-7 sm:grid-cols-2 sm:gap-8">
                <p className="font-display text-2xl/[1.875rem] text-ink sm:text-[1.75rem]/[2.125rem]">
                  {claim}
                </p>
                <p className="max-w-prose text-base/7 text-muted sm:pt-1">
                  {rich(reason, {
                    link: (chunk) => <TextLink href={href(ROUTES.privacy)}>{chunk}</TextLink>,
                  })}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
