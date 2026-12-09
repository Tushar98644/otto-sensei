"use client";

import { useEffect, useState } from "react";
import { siteButton } from "@/components/site-v2/button";
import { Icon } from "@/components/site-v2/icons";
import { copyText } from "@/components/ui/copy-text";

export function CopyButton({
  text,
  label,
  copiedLabel,
  what,
  className,
}: {
  text: string;
  label: string;
  copiedLabel: string;
  what: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <button
      type="button"
      onClick={async () => setCopied(await copyText(text, what, { quiet: true }))}
      className={siteButton({ variant: "ghost", size: "sm", className })}
    >
      {copied ? <Icon name="check" /> : null}
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
