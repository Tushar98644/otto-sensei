"use client";

import {
  lazy,
  Suspense,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { OttoNote } from "@/components/mascot/otto-note";
import { resumeLabel } from "@/components/studio/resume-label";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Tab, TabList, TabPanel, Tabs } from "@/components/ui/tabs";
import { fmt } from "@/i18n/format";
import { useFormat, useMessages } from "@/i18n/client";
import type { Portfolio, PortfolioTemplateId } from "@/lib/portfolio/types";
import { sectionsWithContent } from "@/lib/portfolio/view";
import type { Resume } from "@/lib/resume/schema";
import { ContentEditor } from "./content/content-editor";
import { usePortfolioContent } from "./content/use-content";
import { EditorBar } from "./editor-bar";
import { liveLine, portfolioFacts } from "./lines";
import { PortfolioPreview } from "./portfolio-preview";
import { savePortfolio, usePortfolioStore } from "./portfolio-store";
import { SettingsCard } from "./settings-card";
import { TemplatePicker } from "./template-picker";
import { useResumeLink } from "./use-resume-link";
import { VisibilityCard } from "./visibility-card";

const FullPortfolioPreview = lazy(() =>
  import("./full-preview").then((module) => ({ default: module.FullPortfolioPreview })),
);

const TABS = ["design", "content", "sections", "settings"] as const;
type EditorTab = (typeof TABS)[number];

const SIDE_BY_SIDE = "(min-width: 64rem)";

function Lead({ children }: { children: ReactNode }) {
  return <p className="px-1 text-sm/5 text-pretty text-muted">{children}</p>;
}

type PortfolioEditorProps = {
  portfolio: Portfolio;
  resumes: readonly Resume[];
  offer: Resume | null;
  onOfferDone: () => void;
};

export function PortfolioEditor({ portfolio, resumes, offer, onOfferDone }: PortfolioEditorProps) {
  const words = useMessages("portfolio");
  const format = useFormat();
  const saving = usePortfolioStore((state) => state.saving);
  const source = resumes.find((resume) => resume.id === portfolio.resumeId) ?? null;
  const behind = source !== null && source.updatedAt > portfolio.versionAt;
  const shown = portfolio.sync && source ? source : portfolio.snapshot;
  const rich = usePortfolioContent(portfolio, shown);
  const view = rich.page.view;
  const own = useMemo(() => ({ view, content: rich.page.content }), [view, rich.page.content]);
  // A keystroke commits first; the previews redraw the page in the background after it.
  const preview = useDeferredValue(own);
  const sections = useMemo(() => sectionsWithContent(shown), [shown]);
  const resumeLink = useResumeLink(portfolio, shown);
  const [tab, setTab] = useState<EditorTab>("design");
  const [full, setFull] = useState<PortfolioTemplateId | null>(null);
  const expand = useCallback(() => setFull(portfolio.template), [portfolio.template]);
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const scrolled = useRef(new Map<EditorTab, number>());

  const pushed = useRef<number | null>(null);
  useEffect(() => {
    if (!portfolio.sync || !source || !behind || saving) return;
    if (pushed.current === source.updatedAt) return;
    pushed.current = source.updatedAt;
    void savePortfolio({ resume: source }, words.store);
  }, [portfolio.sync, source, behind, saving, words.store]);

  function changeTab(value: string) {
    const next = TABS.find((item) => item === value) ?? "design";
    const body = bodyRef.current;
    const sideBySide = window.matchMedia(SIDE_BY_SIDE).matches;
    if (body && sideBySide) scrolled.current.set(tab, body.scrollTop);
    setTab(next);
    requestAnimationFrame(() => {
      if (body && sideBySide) body.scrollTop = scrolled.current.get(next) ?? 0;
      else if (panelRef.current && panelRef.current.getBoundingClientRect().top < 0)
        panelRef.current.scrollIntoView({ block: "start" });
    });
  }

  const message = !source
    ? words.otto.noResume
    : behind && !portfolio.sync
      ? words.otto.behind
      : portfolio.published
        ? liveLine(words, format, portfolio.views)
        : words.otto.draft;
  const facts = portfolioFacts(words, format, {
    projects: view.projects.length,
    jobs: view.experience.length,
    skills: view.skills.reduce((total, group) => total + group.items.length, 0),
  });

  return (
    <div
      data-workspace
      className="flex flex-col gap-5 max-lg:pb-28 lg:h-dvh lg:gap-5 lg:pt-6 lg:pr-7.5 lg:pb-7.5 lg:pl-5"
    >
      <EditorBar portfolio={portfolio} onPreview={expand} />

      <div className="flex flex-col gap-6 lg:min-h-0 lg:flex-1 lg:flex-row lg:gap-5">
        <div
          ref={panelRef}
          className="flex scroll-mt-29 flex-col rounded-2xl border border-border bg-surface-muted shadow-[var(--sh-2)] lg:min-h-0 lg:w-92 lg:shrink-0 xl:w-108 2xl:w-120"
        >
          <Tabs value={tab} onValueChange={changeTab} className="gap-0 lg:min-h-0 lg:flex-1">
            {/* Pinned under the phone's app bar (h-14 plus its section strip, 116px). */}
            <div className="sticky top-29 z-10 rounded-t-2xl border-b border-border bg-surface px-2 sm:px-3 lg:static">
              <TabList
                aria-label={words.editLabel}
                className="flex w-full gap-0 self-stretch overflow-visible rounded-none bg-transparent p-0"
              >
                {TABS.map((item, index) => (
                  <Tab
                    key={item}
                    value={item}
                    className="group/step relative h-auto min-w-0 flex-1 flex-col gap-1.5 rounded-xl px-1 pt-3 pb-3 text-[13px] text-muted not-last:after:absolute not-last:after:top-[1.4375rem] not-last:after:right-[calc(0.875rem-50%)] not-last:after:left-[calc(50%+0.875rem)] not-last:after:h-px not-last:after:bg-border-control aria-selected:bg-transparent aria-selected:text-ink aria-selected:shadow-none aria-selected:ring-0"
                  >
                    <span
                      aria-hidden
                      className="flex size-5.5 items-center justify-center rounded-full bg-surface font-mono text-[11px] font-medium text-subtle ring-1 ring-border-control group-hover/step:text-ink group-aria-selected/step:bg-pass group-aria-selected/step:text-white group-aria-selected/step:shadow-[0_0_0_4px_var(--accent-soft)] group-aria-selected/step:ring-pass motion-safe:transition-colors"
                    >
                      {index + 1}
                    </span>
                    <span className="max-w-full truncate">{words.tabs[item]}</span>
                    <span
                      aria-hidden
                      className="absolute inset-x-4 -bottom-px h-0.5 rounded-full group-aria-selected/step:bg-ink"
                    />
                  </Tab>
                ))}
              </TabList>
            </div>
            <div
              ref={bodyRef}
              className="@container rounded-b-2xl px-3 pt-4 pb-6 sm:px-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain"
            >
              {offer ? (
                <Alert
                  className="mb-4"
                  title={fmt(words.offer.title, { name: resumeLabel(offer) })}
                  action={
                    <div className="flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        loading={saving}
                        onClick={async () => {
                          if (await savePortfolio({ resume: offer }, words.store)) onOfferDone();
                        }}
                      >
                        {words.offer.use}
                      </Button>
                      <Button size="sm" variant="ghost" onClick={onOfferDone}>
                        {words.offer.keep}
                      </Button>
                    </div>
                  }
                >
                  {fmt(words.offer.shows, {
                    current: source
                      ? fmt(words.offer.quoted, { name: resumeLabel(source) })
                      : words.offer.another,
                  })}
                </Alert>
              ) : null}
              <TabPanel value="design" keepMounted className="flex flex-col gap-4">
                <Lead>{words.picker.intro}</Lead>
                <div className="rounded-[14px] border border-border bg-surface px-4 py-3.5 shadow-[var(--sh-1)]">
                  <OttoNote size="sm" message={message} meta={facts || undefined} />
                </div>
                <TemplatePicker
                  value={portfolio.template}
                  onChange={(template) => void savePortfolio({ template }, words.store)}
                  own={preview}
                />
              </TabPanel>
              <TabPanel value="content" keepMounted className="flex flex-col gap-4">
                <Lead>{words.steps.content}</Lead>
                <ContentEditor
                  template={portfolio.template}
                  content={rich.content}
                  auto={rich.editor.auto}
                  view={rich.editor.content}
                  github={rich.github}
                  pageHidden={portfolio.hiddenSections}
                  showEmail={portfolio.showEmail}
                  resume={source}
                  onResumeChange={(next) => {
                    if (!portfolio.sync) void savePortfolio({ resume: next }, words.store);
                  }}
                />
              </TabPanel>
              <TabPanel value="sections" keepMounted className="flex flex-col gap-4">
                <Lead>{words.steps.sections}</Lead>
                <VisibilityCard
                  portfolio={portfolio}
                  sections={sections}
                  email={shown.basics.email.trim()}
                  phone={shown.basics.phone.trim()}
                  resumeLink={resumeLink}
                  source={source}
                  disabled={false}
                />
              </TabPanel>
              <TabPanel value="settings" keepMounted className="flex flex-col gap-4">
                <Lead>{words.steps.settings}</Lead>
                <SettingsCard
                  portfolio={portfolio}
                  resumes={resumes}
                  source={source}
                  behind={behind}
                  disabled={saving}
                />
              </TabPanel>
            </div>
          </Tabs>
        </div>

        <div className="hidden lg:flex lg:min-h-0 lg:min-w-0 lg:flex-1 lg:flex-col">
          <PortfolioPreview
            view={preview.view}
            content={preview.content}
            template={portfolio.template}
            slug={portfolio.slug}
            resumeHref={resumeLink.href}
            onExpand={expand}
          />
        </div>
      </div>

      {full ? (
        <Suspense fallback={null}>
          <FullPortfolioPreview
            id={full}
            own={own}
            note={full === portfolio.template ? words.inUseNote : words.notYetNote}
            resumeHref={resumeLink.href}
            ownFirst
            action={
              full === portfolio.template
                ? null
                : {
                    label: words.useDesign,
                    onSelect: () => void savePortfolio({ template: full }, words.store),
                  }
            }
            onChange={setFull}
            onClose={() => setFull(null)}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
