import Link from "next/link";
import { localizer } from "@/i18n/pages";
import { publishedPages } from "@/i18n/publish";
import { rich } from "@/i18n/rich";
import { getLocale, getMessages } from "@/i18n/server";
import { absoluteUrl } from "@/lib/seo/urls";
import { hubAnchor } from "@/lib/seo-pages/free-tools";
import { OTTO_JOBS_MCP_PATH } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { type Brand, BRANDS } from "./brand-glyphs";
import { BOLD } from "./feature-visuals";
import { publishedLink } from "./home-nav";
import { Icon } from "./icons";
import { McpCopy } from "./mcp-copy";
import s from "./mcp.module.css";
import ui from "./ui.module.css";

const TITLE_ID = "home-mcp-title";

function brand(name: string): Brand | undefined {
  return BRANDS.find((b) => b.name === name);
}

function Client({ name, title, steps }: { name: string; title: string; steps: readonly string[] }) {
  const glyph = brand(name);
  return (
    <div className={s.client}>
      <h3 className={s.cH}>
        {glyph?.path ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={s.glyph}>
            <path d={glyph.path} fill={glyph.color ?? "currentColor"} />
          </svg>
        ) : null}
        {title}
      </h3>
      <ol className={s.steps}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

// The Otto Jobs MCP connector after the Chrome band: the server URL to copy and short steps for Claude and ChatGPT.
export async function McpBand() {
  const locale = await getLocale();
  const [{ mcp }, tools, published] = await Promise.all([
    getMessages("homeTour"),
    getMessages("freeTools"),
    publishedPages(locale),
  ]);
  const href = localizer(locale, published);
  const [more] = publishedLink(href, published, { href: hubAnchor("mcp"), label: mcp.steps });
  const { claude, chatgpt } = tools.mcp;
  return (
    <section className={ui.row} aria-labelledby={TITLE_ID}>
      <div className={cn(ui.fr, s.split)}>
        <div className={cn(ui.gc, s.words)}>
          <span className={ui.eyebrow}>{mcp.eyebrow}</span>
          <h2 id={TITLE_ID} className={cn(ui.h2, s.title)}>
            {mcp.title}
          </h2>
          <p className={cn(ui.lead, s.lead)}>{rich(mcp.lead, BOLD)}</p>
          <p className={s.label}>{mcp.url}</p>
          <McpCopy url={absoluteUrl(OTTO_JOBS_MCP_PATH)} copy={mcp.copy} copied={mcp.copied} />
        </div>
        <div className={cn(ui.gc, s.how)}>
          <div className={s.clients}>
            <Client name="Claude" title={mcp.claude} steps={[claude.one, claude.two, claude.three]} />
            <Client
              name="ChatGPT"
              title={mcp.chatgpt}
              steps={[chatgpt.one, chatgpt.two, chatgpt.three]}
            />
          </div>
          {more ? (
            <Link href={more.href} className={s.more}>
              {more.label}
              <Icon name="arrow" className={ui.iSm} />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
