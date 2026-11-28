import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IntentLink } from "@/components/site/intent-link";
import { JsonLd } from "@/components/site/json-ld";
import { ROUTES } from "@/components/site/routes";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { BRAND } from "@/config/brand";
import { FREE_TEMPLATES, PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import type { Localize } from "@/i18n/pages";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { appUrl } from "@/lib/env";
import { CHROME_STORE_URL } from "@/lib/extension/store";
import { TEMPLATE_IDS } from "@/lib/resume/schema";
import { browserExtensionJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { absoluteUrl } from "@/lib/seo/urls";
import {
  HUB_ANCHORS,
  type HubTool,
  claudeCodeCommand,
  servedHubTools,
} from "@/lib/seo-pages/free-tools";
import { pageListJsonLd } from "@/lib/seo-pages/json-ld";
import { examplesIn } from "@/lib/seo-pages/locales/examples";
import { FREE_TOOLS_PAGE, freeToolsCopy } from "@/lib/seo-pages/pages";
import { OTTO_JOBS_MCP_PATH } from "@/lib/seo-pages/paths";
import { displayItalic } from "../_components/display-italic";
import { FaqList, faqEntries } from "../_components/faq-list";
import { freeFormats } from "../_components/product-copy";
import { Breadcrumbs, H2_CLASSES, PAGE_CLASSES, PageIntro } from "../ats/_components/guide-parts";
import { freeToolsFaq } from "./faq";

const PATH = FREE_TOOLS_PAGE.path;

type FreeToolsMessages = Messages["freeTools"];

const LEAD_CLASSES = "mt-4 max-w-prose text-lg/7 text-pretty text-muted";
const CODE_CLASSES =
  "block min-w-0 overflow-x-auto rounded-xl bg-surface-muted px-4 py-3 font-mono text-sm/6 whitespace-pre text-ink";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages("freeTools");
  const { description } = freeToolsCopy(t);
  return localizedMetadata({ title: t.meta.title, description, path: PATH });
}

export default async function FreeToolsPage() {
  await requirePublished(PATH);
  const t = await getMessages("freeTools");
  const product = await getMessages("product");
  const locale = await getLocale();
  const format = await getFormat();
  const href = await getLocalize();
  const examples = await examplesIn(locale);
  const base = appUrl();
  const tools = servedHubTools();
  const values = {
    pro: PLANS.pro.name,
    max: PLANS.max.name,
    brand: BRAND.name,
    freeFormats: freeFormats(format),
    proCount: format.number(TEMPLATE_IDS.length - FREE_TEMPLATES.length),
    count: format.number(examples.length),
  };
  const text = (template: string) => fmt(template, values);
  const faq = freeToolsFaq(t.faq);
  const seekers = tools.filter((tool) => tool.audience === "seekers");
  const hiring = tools.filter((tool) => tool.audience === "hiring");
  return (
    <div className={PAGE_CLASSES}>
      <JsonLd
        data={pageListJsonLd(
          t.crumb,
          href(PATH),
          tools
            .filter((tool) => !tool.pro)
            .map((tool) => ({ name: t.tools[tool.id].name, path: href(tool.page.path) })),
          base,
          locale,
        )}
      />
      {CHROME_STORE_URL ? (
        <JsonLd
          data={browserExtensionJsonLd(
            {
              name: t.chrome.title,
              description: text(t.chrome.summary),
              installUrl: CHROME_STORE_URL,
              path: href(PATH),
            },
            base,
            locale,
          )}
        />
      ) : null}
      <JsonLd data={faqJsonLd(faqEntries(faq), locale)} />
      <Breadcrumbs
        language={locale}
        label={product.common.breadcrumb}
        crumbs={[
          { name: product.common.home, path: href(ROUTES.home) },
          { name: t.crumb, path: href(PATH) },
        ]}
      />
      <PageIntro
        eyebrow={t.eyebrow}
        title={
          <>
            {t.title} <em className={displayItalic.className}>{t.titleEm}</em>
          </>
        }
      >
        <p>{freeToolsCopy(t).intro}</p>
      </PageIntro>

      <ToolSection id="seekers" title={t.seekersTitle}>
        <ToolCards tools={seekers} t={t} text={text} href={href} />
      </ToolSection>
      {hiring.length > 0 ? (
        <ToolSection id="hiring" title={t.hiringTitle}>
          <ToolCards tools={hiring} t={t} text={text} href={href} />
        </ToolSection>
      ) : null}

      <section
        id={HUB_ANCHORS.chrome}
        aria-labelledby="chrome-title"
        className="mt-24 scroll-mt-24 sm:mt-32"
      >
        <h2 id="chrome-title" className={H2_CLASSES}>
          {t.chrome.title}
        </h2>
        <p className={LEAD_CLASSES}>{t.chrome.intro}</p>
        <ul
          role="list"
          className="mt-6 flex max-w-prose list-disc flex-col gap-2 pl-5 text-base/7 text-pretty text-muted marker:text-subtle"
        >
          {[t.chrome.free, t.chrome.pro, t.chrome.submit, t.chrome.account].map((line) => (
            <li key={line}>{text(line)}</li>
          ))}
        </ul>
        {CHROME_STORE_URL ? (
          <a
            href={CHROME_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ size: "lg", className: "mt-8 w-full sm:w-auto" })}
          >
            {t.chrome.cta}
            <ArrowUpRight aria-hidden />
            <span className="sr-only">{` ${t.chrome.newTab}`}</span>
          </a>
        ) : (
          <p className="mt-8 text-sm/6 text-subtle">{t.chrome.soon}</p>
        )}
      </section>

      <McpSection t={t.mcp} serverUrl={absoluteUrl(OTTO_JOBS_MCP_PATH, base)} />

      <section
        aria-labelledby="free-tools-faq-title"
        className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-3"
      >
        <h2 id="free-tools-faq-title" className={H2_CLASSES}>
          {t.faqTitle}
        </h2>
        <FaqList items={faq} className="lg:col-span-2" />
      </section>
    </div>
  );
}

function ToolSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} className="mt-12 sm:mt-16">
      <h2 id={`${id}-title`} className={H2_CLASSES}>
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function ToolCards({
  tools,
  t,
  text,
  href,
}: {
  tools: readonly HubTool[];
  t: FreeToolsMessages;
  text: (template: string) => string;
  href: Localize;
}) {
  return (
    <Panel className="max-sm:rounded-none max-sm:bg-transparent max-sm:p-0">
      <ul
        role="list"
        className="divide-y divide-border border-y border-border sm:grid sm:grid-cols-2 sm:gap-3 sm:divide-y-0 sm:border-0 lg:grid-cols-3"
      >
        {tools.map((tool) => (
          <li key={tool.id}>
            <IntentLink
              href={href(tool.page.path)}
              className="group flex h-full flex-col gap-1 py-4 sm:gap-2 sm:rounded-2xl sm:bg-surface sm:p-6 sm:transition-colors sm:hover:bg-surface-hover"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="flex flex-wrap items-center gap-2 text-lg/7 font-medium tracking-tight text-ink">
                  {t.tools[tool.id].name}
                  {tool.pro ? (
                    <Badge>
                      <Lock aria-hidden />
                      <span aria-hidden>{PLANS.pro.name}</span>
                      <span className="sr-only">{text(t.comesWith)}</span>
                    </Badge>
                  ) : null}
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
                />
              </span>
              <span className="text-sm/6 text-pretty text-muted">
                {text(t.tools[tool.id].text)}
              </span>
            </IntentLink>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

// docs/mcp.md's steps for each client; the client names stay as written.
function McpSection({ t, serverUrl }: { t: FreeToolsMessages["mcp"]; serverUrl: string }) {
  return (
    <section
      id={HUB_ANCHORS.mcp}
      aria-labelledby="mcp-title"
      className="mt-24 scroll-mt-24 sm:mt-32"
    >
      <h2 id="mcp-title" className={H2_CLASSES}>
        {t.title}
      </h2>
      <p className={LEAD_CLASSES}>{t.intro}</p>
      <div className="mt-8 flex max-w-prose min-w-0 flex-col gap-2">
        <p className="text-sm/6 font-medium text-ink">{t.url}</p>
        <code className={CODE_CLASSES}>{serverUrl}</code>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ClientSteps
          name="Claude"
          steps={[t.claude.one, t.claude.two, t.claude.three]}
          note={t.claude.team}
        >
          <p className="mt-4 text-sm/6 text-muted">{t.claudeCode}</p>
          <code className={`mt-2 ${CODE_CLASSES}`}>{claudeCodeCommand(serverUrl)}</code>
        </ClientSteps>
        <ClientSteps
          name="ChatGPT"
          steps={[t.chatgpt.one, t.chatgpt.two, t.chatgpt.three]}
          note={t.chatgpt.plans}
        />
      </div>
      <p className="mt-6 max-w-prose text-sm/6 text-pretty text-subtle">{t.never}</p>
    </section>
  );
}

function ClientSteps({
  name,
  steps,
  note,
  children,
}: {
  name: string;
  steps: readonly string[];
  note: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col rounded-3xl border border-border bg-surface p-6">
      <h3 className="text-lg/7 font-medium tracking-tight text-ink">{name}</h3>
      <ol className="mt-4 flex list-decimal flex-col gap-2 pl-5 text-base/7 text-pretty text-muted marker:text-subtle">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="mt-4 text-sm/6 text-subtle">{note}</p>
      {children}
    </div>
  );
}
