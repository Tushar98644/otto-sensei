import type { ReactNode } from "react";
import { Icon } from "@/components/site-v2/icons";
import k from "@/components/site-v2/kit.module.css";
import type { FaqEntry } from "@/lib/seo/json-ld";
import { nodeText } from "@/lib/seo/node-text";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: ReactNode };

export function faqEntries(items: readonly FaqItem[]): FaqEntry[] {
  return items.map(({ question, answer }) => ({ question, answer: nodeText(answer) }));
}

export function FaqList({ items, className }: { items: readonly FaqItem[]; className?: string }) {
  return (
    <div className={cn(k.rows, className)}>
      {items.map((item) => (
        <details key={item.question}>
          <summary className={k.faqQ}>
            {item.question}
            <span aria-hidden className={k.faqIcon}>
              <Icon name="plus" className={k.iSm} />
            </span>
          </summary>
          <div className={k.faqA}>{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
