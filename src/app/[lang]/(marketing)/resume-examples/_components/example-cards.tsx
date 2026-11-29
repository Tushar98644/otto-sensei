import type { Localize } from "@/i18n/pages";
import type { RoleExample } from "@/lib/seo-pages/examples";
import { examplePath } from "@/lib/seo-pages/paths";
import { LinkCards } from "../../ats/_components/guide-parts";

export function ExampleCards({
  examples,
  href = (path) => path,
  className,
}: {
  examples: readonly RoleExample[];
  href?: Localize;
  className?: string;
}) {
  return (
    <LinkCards
      className={className}
      cards={examples.map((example) => ({
        href: href(examplePath(example.slug)),
        title: example.role,
        text: example.card,
      }))}
    />
  );
}
