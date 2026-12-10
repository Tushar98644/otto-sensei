import type { ReactNode } from "react";
import type { Format } from "@/i18n/intl";
import { cn } from "@/lib/utils";
import r from "./report.module.css";

export type ReportRow = {
  key: string | number;
  label: ReactNode;
  // Small mono text after the label, such as a YC batch.
  note?: string;
  values: readonly string[];
  // Percent of the table's base, drawn as a bar scaled to the table's largest share.
  share?: number;
};

export const percentText = (format: Format, value: number) =>
  `${format.number(value, { maximumFractionDigits: 1 })}%`;

// A hairline table: the label, its counts right-aligned, then the share as a bar with its number beside it.
export function ReportTable({
  caption,
  head,
  rows,
  format,
  ranked = false,
  shareHead,
}: {
  caption: string;
  head: readonly string[];
  rows: readonly ReportRow[];
  format: Format;
  ranked?: boolean;
  shareHead?: string;
}) {
  const top = Math.max(0, ...rows.map((row) => row.share ?? 0));
  const [labelHead, ...valueHeads] = head;
  return (
    <div className={r.wrap}>
      <table className={r.table}>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {ranked ? (
              <th scope="col" className={r.rank}>
                #
              </th>
            ) : null}
            <th scope="col">{labelHead}</th>
            {valueHeads.map((name) => (
              <th key={name} scope="col" className={r.num}>
                {name}
              </th>
            ))}
            {shareHead ? (
              <th scope="col" className={r.share}>
                {shareHead}
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.key}>
              {ranked ? <td className={r.rank}>{index + 1}</td> : null}
              <th scope="row" className={cn(r.label, "font-medium")}>
                {row.label}
                {row.note ? <span className={r.note}>{row.note}</span> : null}
              </th>
              {row.values.map((value, column) => (
                <td key={column} className={r.num}>
                  {value}
                </td>
              ))}
              {shareHead ? (
                <td>
                  <span className={r.bar}>
                    <span className={r.track} aria-hidden="true">
                      <span
                        className={r.fill}
                        style={{ width: `${top > 0 ? ((row.share ?? 0) / top) * 100 : 0}%` }}
                      />
                    </span>
                    <span className={r.pct}>{percentText(format, row.share ?? 0)}</span>
                  </span>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Findings({ items }: { items: readonly string[] }) {
  return (
    <ol role="list" className={r.findings}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

export function MethodList({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <dl className={r.method}>
      {items.map((item) => (
        <div key={item.title}>
          <dt>{item.title}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export const citationClass = r.citation;
