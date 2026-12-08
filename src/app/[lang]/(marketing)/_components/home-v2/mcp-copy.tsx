"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import s from "./mcp.module.css";

const COPIED_MS = 2_000;

// The server URL in a code box with a Copy button; if the clipboard is blocked, the URL stays selectable.
export function McpCopy({ url, copy, copied }: { url: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    window.clearTimeout(timer.current);
    setDone(true);
    timer.current = window.setTimeout(() => setDone(false), COPIED_MS);
  }

  return (
    <div className={s.urlBox}>
      <code className={s.code}>{url}</code>
      <button type="button" className={s.copy} onClick={onCopy}>
        {done ? <Icon name="check" /> : null}
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
}
