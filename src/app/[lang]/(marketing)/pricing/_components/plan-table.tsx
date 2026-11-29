import { Icon } from "@/components/site-v2/icons";
import k from "@/components/site-v2/kit.module.css";
import { PLANS, type PlanId } from "@/config/plans";
import type { Format } from "@/i18n/intl";
import { cn } from "@/lib/utils";
import { SECTION_TITLE_CLASSES } from "../../_components/section";
import { planRows, type PlanCell, type TableMessages } from "./plan-rows";

const LABEL_CELL =
  "sticky left-0 z-10 w-36 bg-(--surface) py-4 pr-3 text-left align-top sm:w-2/5 sm:pr-4";

const VALUE_CELL = "px-2 py-4 text-center sm:px-4";

function Cell({ value, t }: { value: PlanCell; t: TableMessages }) {
  if (value === true) {
    return (
      <>
        <Icon name="check" className="mx-auto my-1 block [stroke-width:2.2] text-(--accent)" />
        <span className="sr-only">{t.included}</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="mx-auto my-3 block h-px w-3 bg-(--line-2)" />
        <span className="sr-only">{t.notIncluded}</span>
      </>
    );
  }
  return (
    <span className="text-sm text-(--ink) lining-nums tabular-nums sm:text-[15px]">{value}</span>
  );
}

export function PlanTable({
  t,
  format,
  plans,
  className,
}: {
  t: TableMessages;
  format: Format;
  plans: readonly PlanId[];
  className?: string;
}) {
  const groups = planRows(t, format);
  return (
    <section aria-labelledby="compare-plans-title" className={className}>
      <h2 id="compare-plans-title" className={SECTION_TITLE_CLASSES}>
        {t.title}
      </h2>
      <p className={cn(k.lead, "mt-5 max-w-prose")}>{t.intro}</p>
      <div
        role="region"
        aria-labelledby="compare-plans-title"
        tabIndex={0}
        className="mt-12 overflow-x-auto overscroll-x-contain rounded-[20px] bg-(--surface) px-4 pb-4 shadow-[var(--ring),var(--sh-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) sm:mt-14 sm:px-8 sm:pb-6"
      >
        <table className="w-full min-w-sm border-collapse">
          <thead>
            <tr className="border-b border-(--line)">
              <th scope="col" className={cn(LABEL_CELL, "py-5")}>
                <span className="sr-only">{t.whatYouGet}</span>
              </th>
              {plans.map((plan) => (
                <th
                  key={plan}
                  scope="col"
                  className={cn(
                    VALUE_CELL,
                    "py-5 text-base/6 font-semibold tracking-[-0.02em] text-(--ink)",
                  )}
                >
                  {PLANS[plan].name}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.title}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={plans.length + 1}
                  className={cn(k.eyebrow, "table-cell pt-10 pb-3 text-left")}
                >
                  <span className="sticky left-0 inline-block">{group.title}</span>
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-(--line)">
                  <th scope="row" className={LABEL_CELL}>
                    <span className="block text-sm/5 font-normal text-(--ink) sm:text-[15px]/6">
                      {row.label}
                    </span>
                    {row.detail ? (
                      <span className="mt-1 block text-sm/5 font-normal text-(--ink-3)">
                        {row.detail}
                      </span>
                    ) : null}
                  </th>
                  {plans.map((plan) => (
                    <td key={plan} className={cn(VALUE_CELL, "align-top")}>
                      <Cell value={row.cells[plan]} t={t} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
