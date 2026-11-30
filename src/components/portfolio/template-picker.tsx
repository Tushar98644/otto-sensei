"use client";

import { Check } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { useMessages } from "@/i18n/client";
import { PORTFOLIO_TEMPLATE_INFO, templateGroups } from "@/lib/portfolio/templates";
import { PORTFOLIO_TEMPLATE_IDS, type PortfolioTemplateId } from "@/lib/portfolio/types";
import { cn } from "@/lib/utils";
import { EditorSection } from "./check-row";
import type { TemplateSample } from "./live-template";
import { PreviewSourceBar, usePreviewSource } from "./preview-source";
import { TemplatePreview } from "./template-preview";

type TemplatePickerProps = {
  value: PortfolioTemplateId;
  onChange: (id: PortfolioTemplateId) => void;
  own: TemplateSample;
  disabled?: boolean;
};

export function TemplatePicker({ value, onChange, own, disabled = false }: TemplatePickerProps) {
  const words = useMessages("portfolio");
  const picker = words.picker;
  const choice = usePreviewSource(own);
  return (
    <EditorSection title={picker.title} description={picker.intro}>
      <PreviewSourceBar choice={choice} />
      <fieldset disabled={disabled} className="flex min-w-0 flex-col gap-6">
        <legend className="sr-only">{picker.title}</legend>
        {templateGroups(PORTFOLIO_TEMPLATE_IDS).map((group) => (
          <div key={group.id} className="flex flex-col gap-3">
            <Eyebrow>{picker.groups[group.id]}</Eyebrow>
            <div className="grid grid-cols-2 gap-2.5 @xl:grid-cols-3">
              {group.ids.map((id) => {
                const { name } = PORTFOLIO_TEMPLATE_INFO[id];
                const selected = id === value;
                return (
                  <label
                    key={id}
                    className={cn(
                      "group/card relative flex cursor-pointer flex-col rounded-2xl border bg-surface p-1.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--accent) motion-safe:transition-[border-color,box-shadow]",
                      selected
                        ? "border-accent shadow-[0_0_0_1px_var(--accent),0_0_0_4px_var(--accent-soft)]"
                        : "border-border shadow-[var(--sh-1)] hover:border-border-control",
                    )}
                  >
                    <input
                      type="radio"
                      name="portfolio-template"
                      value={id}
                      checked={selected}
                      onChange={() => onChange(id)}
                      className="sr-only"
                    />
                    <span className="art-panel relative block overflow-hidden rounded-[11px] px-2.5 pt-2.5 tint-sky">
                      <TemplatePreview
                        id={id}
                        sample={choice.sample}
                        sizes="(min-width: 1024px) 200px, 45vw"
                        className="-mb-3 rounded-t-md rounded-b-none shadow-[0_0_0_1px_rgb(11_18_15/0.07),0_8px_16px_-10px_rgb(11_18_15/0.3)] ring-0 transition-[translate] duration-300 ease-out group-hover/card:-translate-y-0.5"
                      />
                    </span>
                    <span className="flex items-center justify-between gap-2 px-1.5 pt-2.5">
                      <span className="text-sm/5 font-semibold tracking-[-0.006em] text-ink">
                        {name}
                      </span>
                      {selected ? (
                        <span className="text-accent-ink flex items-center gap-1 text-xs/4 font-medium">
                          <Check aria-hidden className="size-3.5" />
                          {picker.inUse}
                        </span>
                      ) : null}
                    </span>
                    <span className="mx-1.5 mt-0.5 mb-1.5 line-clamp-2 text-xs/5 text-muted">
                      {words.templates[id]}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </fieldset>
    </EditorSection>
  );
}
