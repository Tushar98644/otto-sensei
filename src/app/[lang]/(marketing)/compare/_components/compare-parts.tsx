import { OttoMark } from "@/components/site/otto-mark";
import k from "@/components/site-v2/kit.module.css";
import { BRAND } from "@/config/brand";
import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { CompareCell, CompareNote, Competitor } from "@/lib/seo-pages/compare";
import { cn } from "@/lib/utils";
import type { CompareMessages } from "../../_components/seo-copy";
import { H2_CLASSES, INTRO_CLASSES } from "../../ats/_components/guide-parts";

type Step = { key: keyof PipelineWords["steps"]; pro?: boolean };

type PipelineWords = CompareMessages["pipeline"];

// The whole hunt in one account; facts about Otto only, so they hold on every comparison.
const PIPELINE: readonly Step[] = [
  { key: "check" },
  { key: "jobs" },
  { key: "tailor", pro: true },
  { key: "track", pro: true },
  { key: "prep", pro: true },
  { key: "share", pro: true },
];

export function PipelineStrip({ t, className }: { t: PipelineWords; className?: string }) {
  return (
    <section aria-labelledby="pipeline-title" className={className}>
      <div className="flex max-w-2xl flex-col">
        <h2 id="pipeline-title" className={H2_CLASSES}>
          {t.title}
        </h2>
        <p className={INTRO_CLASSES}>{fmt(t.intro, { brand: BRAND.name })}</p>
      </div>
      <ol role="list" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PIPELINE.map((step) => (
          <li key={step.key} className={k.card}>
            <div className={cn(k.cb, "gap-2")}>
              <span className={cn(k.ct, "block")}>{t.steps[step.key].title}</span>
              <span className={cn(k.cbd, "block")}>{t.steps[step.key].text}</span>
              {step.pro ? (
                <span className={cn(k.km, "mt-auto block pt-4")}>{PLANS.pro.name}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Cell({ cell, name, ours }: { cell: CompareCell; name: string; ours: boolean }) {
  return (
    <td
      data-name={name}
      className={cn(
        "px-5 py-5 align-top text-sm/6 text-pretty text-muted sm:px-6",
        "max-md:block max-md:px-0 max-md:py-2 max-md:before:mb-1 max-md:before:block max-md:before:font-(family-name:--mono) max-md:before:text-[11.5px]/4 max-md:before:font-medium max-md:before:tracking-[0.08em] max-md:before:text-subtle max-md:before:uppercase max-md:before:content-[attr(data-name)]",
        ours && "md:bg-(--mint-2)",
      )}
    >
      <span className="block text-[15px]/6 font-medium text-ink">{cell.answer}</span>
      {cell.detail ? <span className="mt-1 block">{cell.detail}</span> : null}
    </td>
  );
}

export function CompareTable({ competitor, caption }: { competitor: Competitor; caption: string }) {
  return (
    <div className="mt-10 overflow-hidden rounded-[20px] border border-border bg-surface shadow-(--sh-1)">
      <table className="w-full border-collapse text-left md:table-fixed">
        <caption className="sr-only">{caption}</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-border">
            <td className="w-[22%] px-6 py-4" />
            <th scope="col" className="bg-(--mint-2) px-6 py-4 text-sm/6 font-semibold text-ink">
              <span className="flex items-center gap-2">
                <OttoMark className="size-5" />
                {BRAND.name}
              </span>
            </th>
            <th scope="col" className="px-6 py-4 text-sm/6 font-semibold text-ink">
              {competitor.name}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {competitor.rows.map((row) => (
            <tr key={row.label} className="max-md:block max-md:px-5 max-md:py-4">
              <th
                scope="row"
                className="px-5 py-5 align-top text-[15px]/6 font-semibold tracking-[-0.01em] text-ink max-md:block max-md:px-0 max-md:pt-0 max-md:pb-1 sm:px-6"
              >
                {row.label}
              </th>
              <Cell cell={row.otto} name={BRAND.name} ours />
              <Cell cell={row.them} name={competitor.name} ours={false} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ReasonCards({ notes }: { notes: readonly CompareNote[] }) {
  return (
    <ul role="list" className="mt-10 grid gap-4 sm:grid-cols-2">
      {notes.map((note) => (
        <li key={note.title} className={k.card}>
          <div className={cn(k.cb, "gap-2 sm:px-6 sm:pt-6 sm:pb-5")}>
            <h3 className={k.ct}>{note.title}</h3>
            <p className={k.cbd}>{note.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
