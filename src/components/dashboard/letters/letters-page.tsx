"use client";

import { PenLine } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { errorMessage } from "@/components/account/errors";
import { useProTools } from "@/components/account/pro-tools";
import { LazyUpgradeDialog } from "@/components/account/lazy-dialogs";
import { useMe } from "@/components/account/use-me";
import { saveLetterOnCopy } from "@/components/studio/tailor/copy-letter";
import { useOtto } from "@/components/mascot/use-otto";
import { useNow } from "@/components/studio/use-now";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { preload, useLazy } from "@/components/ui/lazy";
import { toast } from "@/components/ui/toast";
import { undoToast } from "@/components/ui/undo-toast";
import { useFormat, useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { api } from "@/lib/api/client";
import type { Application } from "@/lib/applications/schema";
import { sameJobUrl } from "@/lib/applications/thread";
import { resumeTitle } from "@/lib/resume/ops";
import { useResumeList, useStudioHydrated } from "@/lib/store/resume-store";
import type { WritingKind } from "@/lib/writings/schema";
import { outreachChange, type OutreachFields } from "../jobs/outreach-saved";
import { NewResumeMenu } from "../new-resume-menu";
import { letterCards, letterReader } from "../page-code";
import { offerLabel } from "../plan-slip";
import { useStudioActions } from "../use-studio-actions";
import { useTargetWords } from "./use-target-words";
import { useApplications } from "../applications/use-applications";
import {
  entryApplication,
  fieldsOfEntry,
  filterEntries,
  jobLine,
  kindCounts,
  kindsTally,
  letterEntries,
  letterResume,
  sourceTitle,
  studioTarget,
  withChange,
  type LetterEntry,
  type LetterFilter,
} from "./entries";
import { LETTER_FILTERS, LetterFilters } from "./letter-filters";
import { LettersFolder, OtherPaths } from "./letters-parts";
import { withRememberedPost } from "./post-memory";
import type { QuickState } from "./quick-actions";
import {
  emailSubject,
  hasKind,
  letterGroups,
  readyTargets,
  targetForGroup,
  type LetterGroup,
} from "./ready";
import { LazyWriteDialog } from "./lazy-write-dialog";
import { useLetterFiles } from "./use-letter-files";
import { useOpenLetter } from "./use-open-letter";
import { quickResume, useQuickWrite } from "./use-quick-write";
import { useSavedJobs } from "./use-saved-jobs";
import { useWritings } from "./use-writings";
import { usePostLink } from "./use-post-link";
import type { WriteStart, Written } from "./write-dialog";
import { writeTargets, type WriteTarget } from "./write-targets";

preload(letterCards);

const PAGE_GROUPS = 20;
const READY_SHOWN = 4;

// Kept mounted after closing, so focus returns before the next opening replaces it.
type Opening<T> = T & { key: number; open: boolean };
type Composer = { kind: WritingKind; fresh: boolean; start?: WriteStart; autoWrite?: boolean };

function groupApplication(
  group: LetterGroup,
  applications: readonly Application[],
  resumes: Parameters<typeof entryApplication>[2],
): Application | null {
  for (const entry of group.entries) {
    const found = entryApplication(entry, applications, resumes);
    if (found) return found;
  }
  return null;
}

export function LettersPage() {
  const dashboard = useMessages("dashboard");
  const t = useMessages("letters");
  const { page } = t;
  const format = useFormat();
  const targetWords = useTargetWords();
  const hydrated = useStudioHydrated();
  const resumes = useResumeList();
  const writings = useWritings();
  const applications = useApplications();
  const now = useNow();
  const actions = useStudioActions();
  const files = useLetterFiles(resumes);
  const pro = useProTools();
  const locked = pro === false;
  const { me, user, loading: planLoading } = useMe();
  const otto = useOtto();
  const tryPro = me?.billing.trial === false ? page.seePro : offerLabel(true, dashboard);
  const savedJobs = useSavedJobs(pro === true);
  const reader = useOpenLetter();
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [filter, setFilter] = useState<LetterFilter>("all");
  const [shownGroups, setShownGroups] = useState(PAGE_GROUPS);
  const [allReady, setAllReady] = useState(false);
  const [composer, setComposer] = useState<Opening<Composer> | null>(null);
  const [unsaved, setUnsaved] = useState<LetterEntry[]>([]);
  const [justWritten, setJustWritten] = useState<string | null>(null);
  const openings = useRef(0);
  const linkChecked = useRef(false);
  const writtenId = useId();
  const otherId = useId();
  const quick = useQuickWrite(resumes, written);

  const entries = useMemo(
    () => [...unsaved, ...letterEntries(writings.items, resumes)],
    [unsaved, writings.items, resumes],
  );
  const counts = useMemo(() => kindCounts(entries), [entries]);
  const groups = useMemo(() => letterGroups(filterEntries(entries, filter)), [entries, filter]);
  const targets = useMemo(
    () => writeTargets(applications.items, savedJobs, resumes, targetWords),
    [applications.items, savedJobs, resumes, targetWords],
  );
  // Read each render: a post pasted a moment ago makes its job one click from then on.
  const known = targets.map(withRememberedPost);
  const ready = readyTargets(known, entries);
  const viewing = reader.key ? entries.find((entry) => entry.key === reader.key) : undefined;
  const readerCode = useLazy(letterReader, viewing !== undefined);
  const cards = useLazy(letterCards, true);
  const loaded = hydrated && writings.status === "ready";
  // A letter opened before the reader's code is in waits under the list's loading state.
  const listed = loaded && cards !== null && (viewing === undefined || readerCode !== null);
  const kinds = LETTER_FILTERS.filter((item) => item !== "all" && counts[item] > 0).length;
  const allowance = planLoading
    ? null
    : otto.writing(user?.plan, me?.usage?.letter, me?.period, me?.billing.trial !== false);

  // A link to a letter that's gone opens the list instead.
  useEffect(() => {
    if (!loaded || linkChecked.current) return;
    linkChecked.current = true;
    if (reader.key && !entries.some((entry) => entry.key === reader.key)) reader.forget();
  }, [loaded, entries, reader]);

  // Letter pressed in Otto for Chrome: the saved post's copy, written at once only with start=1.
  usePostLink(loaded && pro !== null, ({ post, resumeId, start }) => {
    if (locked) {
      setUpgradeOpen(true);
      return;
    }
    openings.current += 1;
    const applicationId =
      applications.items.find((item) => sameJobUrl(item.jobUrl, post.url))?.id ?? null;
    setComposer({
      kind: "letter",
      fresh: false,
      key: openings.current,
      open: true,
      autoWrite: start,
      start: {
        applicationId,
        resumeId: resumeId && resumes.some((resume) => resume.id === resumeId) ? resumeId : null,
        draft: {
          title: post.title,
          company: post.company,
          link: post.url,
          text: post.text,
          paste: true,
        },
      },
    });
  });

  function compose(kind: WritingKind, fresh = false) {
    if (locked) {
      setUpgradeOpen(true);
      return;
    }
    openings.current += 1;
    setComposer({ kind, fresh, key: openings.current, open: true });
  }

  function written(result: Written) {
    setComposer((current) => current && { ...current, open: false });
    const key = result.kind === "saved" ? `writing:${result.writing.id}` : result.entry.key;
    if (result.kind === "saved") writings.add(result.writing);
    else setUnsaved((list) => [result.entry, ...list]);
    setFilter("all");
    setJustWritten(key);
    if (result.show) reader.open(key, { replace: true });
  }

  function quickState(target: WriteTarget): QuickState {
    const run = quick.run?.value === target.value ? quick.run : null;
    return {
      run,
      blocked: quick.run !== null && run === null,
      ask: quick.asks[target.value] ?? null,
      error: quick.error?.value === target.value ? quick.error.message : null,
    };
  }

  function outreachFor(target: WriteTarget): string | null {
    return (
      entries.find((entry) => entry.kind === "outreach" && hasKind([entry], target, "outreach"))
        ?.key ?? null
    );
  }

  // A message is about the job, not the resume, so it has no studio step to open.
  const studioFor = (entry: LetterEntry) =>
    entry.kind === "outreach" ? null : studioTarget(entry, resumes);

  function openInStudio(entry: LetterEntry) {
    const target = studioFor(entry);
    if (target) actions.open(target.id, target.step);
  }

  async function saveEdit(entry: LetterEntry, text: string): Promise<boolean> {
    const value = text.trim();
    if (!value || value === entry.text.trim()) return true;
    if (entry.writingId === null && entry.copyId === null) {
      setUnsaved((list) =>
        list.map((item) => (item.key === entry.key ? { ...item, text: value } : item)),
      );
      return true;
    }
    const before = writings.items.find((item) => item.id === entry.writingId);
    if (before) writings.replace({ ...before, text: value });
    saveLetterOnCopy(entry.copyId, value);
    if (!before) return true;
    try {
      const { writing } = await api.editWriting(before.id, { text: value });
      writings.replace(writing);
      saveLetterOnCopy(entry.copyId, writing.text);
      return true;
    } catch (error) {
      writings.replace(before);
      saveLetterOnCopy(entry.copyId, entry.text);
      toast({
        title: page.cantSave,
        description: errorMessage(error),
        variant: "error",
      });
      return false;
    }
  }

  async function saveOutreach(entry: LetterEntry, fields: OutreachFields): Promise<boolean> {
    const change = outreachChange(fields, fieldsOfEntry(entry));
    if (!change) return true;
    if (entry.writingId === null) {
      setUnsaved((list) =>
        list.map((item) =>
          item.key === entry.key && item.outreach
            ? {
                ...item,
                text: change.text ?? item.text,
                outreach: {
                  ...item.outreach,
                  subject: change.subject ?? item.outreach.subject,
                  note: change.note ?? item.outreach.note,
                },
              }
            : item,
        ),
      );
      return true;
    }
    const before = writings.items.find((item) => item.id === entry.writingId);
    if (!before?.outreach) return true;
    writings.replace(withChange(before, change));
    try {
      const { writing } = await api.editWriting(before.id, change);
      writings.replace(writing);
      return true;
    } catch (error) {
      writings.replace(before);
      toast({
        title: page.cantSave,
        description: errorMessage(error),
        variant: "error",
      });
      return false;
    }
  }

  function remove(entry: LetterEntry) {
    if (reader.key === entry.key) reader.close();
    const saved = writings.items.find((item) => item.id === entry.writingId);
    if (saved) writings.hide(saved.id);
    saveLetterOnCopy(entry.copyId, "");
    const local = !saved && entry.copyId === null;
    if (local) setUnsaved((list) => list.filter((item) => item.key !== entry.key));
    undoToast({
      title: fmt(page.deleted, { kind: t.labels[entry.kind] }),
      description: jobLine(entry) || undefined,
      onUndo: () => {
        if (saved) writings.restore(saved);
        saveLetterOnCopy(entry.copyId, entry.text);
        if (local) setUnsaved((list) => [entry, ...list]);
      },
      onCommit: saved
        ? ({ keepalive }) => {
            api.deleteWriting(saved.id, { keepalive }).catch((error: unknown) => {
              writings.restore(saved);
              toast({
                title: page.cantDelete,
                description: errorMessage(error),
                variant: "error",
              });
            });
          }
        : undefined,
    });
  }

  const sourceFor = (entry: LetterEntry) => sourceTitle(entry, resumes);
  const subjectFor = (entry: LetterEntry) =>
    emailSubject(entry.role, letterResume(entry, resumes).basics.name);
  const readyShown = allReady ? ready : ready.slice(0, READY_SHOWN);

  const dialogs = (
    <>
      {/* Free accounts can't write here, so they skip loading the dialog's code. */}
      {locked && composer === null ? null : (
        <LazyWriteDialog
          key={composer?.key}
          kind={composer?.kind ?? "letter"}
          fresh={composer?.fresh ?? false}
          open={composer?.open ?? false}
          resumes={resumes}
          applications={applications.items}
          savedJobs={savedJobs}
          start={composer?.start}
          autoWrite={composer?.autoWrite}
          onClose={() => setComposer((current) => current && { ...current, open: false })}
          onWritten={written}
        />
      )}
      {quick.dialogs}
      <LazyUpgradeDialog open={upgradeOpen} onOpenChange={setUpgradeOpen} feature="letter" />
    </>
  );

  if (loaded && viewing && readerCode) {
    const target = targetForGroup(
      {
        key: viewing.key,
        company: viewing.company,
        role: viewing.role,
        jobUrl: viewing.jobUrl,
        applicationId: viewing.applicationId,
        entries: [viewing],
        newest: viewing.createdAt,
      },
      known,
    );
    const state = quickState(withRememberedPost(target));
    return (
      <>
        <readerCode.LetterReader
          key={viewing.key}
          entry={viewing}
          resume={letterResume(viewing, resumes)}
          source={sourceFor(viewing)}
          application={entryApplication(viewing, applications.items, resumes)}
          rendering={files.rendering?.key === viewing.key ? files.rendering.file : null}
          canOpenInStudio={studioFor(viewing) !== null}
          again={locked ? { run: null, blocked: true, ask: null, error: null } : state}
          fresh={justWritten === viewing.key}
          onBack={reader.close}
          onSave={saveEdit}
          onSaveOutreach={saveOutreach}
          onPdf={(text) => files.download(viewing, "pdf", text)}
          onWord={(text) => files.download(viewing, "word", text)}
          onOpenInStudio={() => openInStudio(viewing)}
          onDelete={() => remove(viewing)}
          onWriteAgain={(post) =>
            locked
              ? setUpgradeOpen(true)
              : quick.start(withRememberedPost(target), viewing.kind, {
                  question: viewing.question,
                  post,
                })
          }
          onDismissAgain={() => quick.dismiss(target.value)}
        />
        {dialogs}
      </>
    );
  }

  const ownResume = resumes.length > 0;
  const showReady = pro === true && ownResume && ready.length > 0;
  const firstResume = ready[0] ? quickResume(ready[0], resumes) : null;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="font-display text-4xl/10 font-normal tracking-tight text-ink sm:text-5xl/13">
            {page.title}
          </h1>
          <p className="mt-2 max-w-prose text-base/7 text-pretty text-muted">
            {listed && entries.length > 0
              ? fmt(page.tally, { kinds: kindsTally(counts, t, format) })
              : page.intro}
          </p>
        </div>
        {pro === true && listed && ownResume && (entries.length > 0 || showReady) ? (
          <Button variant="secondary" onClick={() => compose("letter")}>
            <PenLine aria-hidden />
            {page.write}
          </Button>
        ) : null}
      </header>

      {(!listed || (entries.length === 0 && planLoading)) && writings.status !== "error" ? (
        <LoadingState />
      ) : writings.status === "error" ? (
        <Alert
          variant="error"
          title={page.didntLoad}
          action={
            <Button variant="secondary" size="sm" onClick={writings.retry}>
              {page.tryAgain}
            </Button>
          }
        >
          {page.checkConnection}
        </Alert>
      ) : !cards ? (
        <LoadingState />
      ) : (
        <>
          {locked ? (
            <LettersFolder
              tab={page.lockedTab}
              meta={page.lockedMeta}
              title={page.lockedTitle}
              detail={entries.length > 0 ? page.lockedKept : page.locked}
            >
              <Button size="lg" onClick={() => setUpgradeOpen(true)}>
                {tryPro}
              </Button>
            </LettersFolder>
          ) : !ownResume ? (
            <LettersFolder tab={page.startHere} title={page.needResume} detail={page.noResume}>
              <NewResumeMenu actions={actions} />
            </LettersFolder>
          ) : showReady ? (
            <section aria-labelledby="ready-heading" className="flex flex-col gap-4">
              <LettersFolder
                tab={page.readyTab}
                tabEnd={
                  <span className="text-xs text-subtle tabular-nums">
                    {format.plural(page.jobs, ready.length)}
                  </span>
                }
                meta={firstResume ? fmt(page.from, { title: resumeTitle(firstResume) }) : undefined}
                title={
                  <span id="ready-heading">
                    {ready.length === 1
                      ? page.oneReady
                      : fmt(page.manyReady, { count: format.number(ready.length) })}
                  </span>
                }
                detail={
                  <>
                    {page.oneClick}
                    {allowance ? <span className="mt-1 block text-subtle">{allowance}</span> : null}
                  </>
                }
              />
              <ul className="grid gap-3 sm:gap-4 lg:grid-cols-2">
                {readyShown.map((target, index) => (
                  <cards.ReadyCard
                    key={target.value}
                    target={target}
                    application={
                      target.applicationId
                        ? (applications.items.find((item) => item.id === target.applicationId) ??
                          null)
                        : null
                    }
                    source={(() => {
                      const resume = quickResume(target, resumes);
                      return resume ? resumeTitle(resume) : "";
                    })()}
                    now={now}
                    state={quickState(target)}
                    outreachKey={outreachFor(target)}
                    index={index}
                    onWrite={(kind, extra) => quick.start(target, kind, extra)}
                    onOpen={(key) => reader.open(key)}
                    onDismiss={() => quick.dismiss(target.value)}
                  />
                ))}
              </ul>
              {ready.length > READY_SHOWN ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="self-start"
                  onClick={() => setAllReady(!allReady)}
                >
                  {allReady
                    ? page.showFewer
                    : fmt(page.showAll, { count: format.number(ready.length) })}
                </Button>
              ) : null}
            </section>
          ) : entries.length === 0 ? (
            <LettersFolder tab={page.startHere} title={page.nothingYet} detail={page.empty}>
              <Button size="lg" onClick={() => compose("letter", true)}>
                <PenLine aria-hidden />
                {page.startWriting}
              </Button>
            </LettersFolder>
          ) : null}

          {locked && entries.length === 0 ? <cards.SampleLetter /> : null}

          {entries.length > 0 ? (
            <section aria-labelledby={writtenId} className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
                <h2
                  id={writtenId}
                  className="font-sans text-xs/4 font-medium tracking-widest text-subtle uppercase"
                >
                  {page.writtenSoFar}
                </h2>
                {kinds > 1 ? (
                  <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
                    <LetterFilters
                      filter={filter}
                      counts={counts}
                      onChange={(next) => {
                        setFilter(next);
                        setShownGroups(PAGE_GROUPS);
                      }}
                    />
                  </div>
                ) : null}
              </div>
              <ul className="flex flex-col gap-3 sm:gap-4">
                {groups.slice(0, shownGroups).map((group, index) => {
                  const target = withRememberedPost(targetForGroup(group, known));
                  return (
                    <cards.LetterGroupCard
                      key={group.key}
                      group={group}
                      application={groupApplication(group, applications.items, resumes)}
                      now={now}
                      index={index}
                      sourceFor={sourceFor}
                      canOpenInStudio={(entry) => studioFor(entry) !== null}
                      subjectFor={subjectFor}
                      quick={
                        pro === true && ownResume
                          ? {
                              state: quickState(target),
                              // Jobs in Ready to write keep their Write letter key up there.
                              letter:
                                !group.entries.some((entry) => entry.kind === "letter") &&
                                !ready.some((item) => item.value === target.value),
                              outreachKey:
                                group.entries.find((entry) => entry.kind === "outreach")?.key ??
                                null,
                            }
                          : null
                      }
                      onOpen={(key) => reader.open(key)}
                      onPdf={(entry) => files.download(entry, "pdf")}
                      onOpenInStudio={openInStudio}
                      onDelete={remove}
                      onWrite={(kind, extra) => quick.start(target, kind, extra)}
                      onDismiss={() => quick.dismiss(target.value)}
                    />
                  );
                })}
              </ul>
              {groups.length > shownGroups ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="self-start"
                  onClick={() => setShownGroups(shownGroups + PAGE_GROUPS)}
                >
                  {fmt(page.showMore, {
                    count: format.number(Math.min(PAGE_GROUPS, groups.length - shownGroups)),
                  })}
                </Button>
              ) : null}
              {writings.total > writings.items.length ? (
                <p className="px-1 text-sm/6 text-subtle">
                  {fmt(page.newest, {
                    shown: format.number(writings.items.length),
                    total: format.number(writings.total),
                  })}
                </p>
              ) : null}
            </section>
          ) : null}

          {pro === true && ownResume ? (
            <OtherPaths headingId={otherId} disabled={quick.run !== null} onPick={compose} />
          ) : null}
        </>
      )}
      {dialogs}
    </div>
  );
}

function LoadingState() {
  const { page } = useMessages("letters");
  return (
    <div aria-busy className="flex flex-col gap-4">
      <span className="sr-only" role="status">
        {page.loading}
      </span>
      <Skeleton aria-hidden className="h-52 rounded-2xl bg-surface app:border app:border-border" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Skeleton
          aria-hidden
          className="h-44 rounded-2xl bg-surface app:border app:border-border"
        />
        <Skeleton
          aria-hidden
          className="h-44 rounded-2xl bg-surface max-lg:hidden app:border app:border-border"
        />
      </div>
    </div>
  );
}
