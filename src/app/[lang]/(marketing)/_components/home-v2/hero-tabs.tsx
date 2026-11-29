"use client";

import {
  createContext,
  type KeyboardEvent,
  type ReactNode,
  use,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import s from "./hero.module.css";

type TabsState = { id: string; active: number; select: (index: number) => void };

const TabsContext = createContext<TabsState | null>(null);

function useTabs(): TabsState {
  const state = use(TabsContext);
  if (!state) throw new Error("Hero tabs must sit inside <HeroTabs>.");
  return state;
}

const STILL = "(prefers-reduced-motion: reduce)";

// One tab group: pauses on hover, on focus and off screen; the selected tab's 6 s bar moves it on.
export function HeroTabs({ className, children }: { className?: string; children: ReactNode }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [active, select] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setOff(!entry?.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <TabsContext value={{ id, active, select }}>
      <div
        ref={ref}
        data-tab={active}
        className={cn(className, (hover || focus) && s.paused, off && s.off)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setFocus(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false);
        }}
      >
        {children}
      </div>
    </TabsContext>
  );
}

export type HeroTab = { label: string; icon?: ReactNode };

const KEYS: Record<string, (active: number, last: number) => number> = {
  ArrowRight: (active) => active + 1,
  ArrowLeft: (active) => active - 1,
  Home: () => 0,
  End: (_, last) => last,
};

// The tab a key moves to, wrapping at both ends; null for keys the tab list leaves alone.
export function tabForKey(key: string, active: number, count: number): number | null {
  const move = KEYS[key];
  return move ? (move(active, count - 1) + count) % count : null;
}

// The tab after the one whose bar just filled, or null when motion is reduced (that bar ends at once).
export function tabAfterBar(active: number, count: number, still: boolean): number | null {
  return still ? null : (active + 1) % count;
}

export function HeroTabList({
  label,
  tabs,
  phone = false,
}: {
  label: string;
  tabs: readonly HeroTab[];
  phone?: boolean;
}) {
  const { id, active, select } = useTabs();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const count = tabs.length;
  const onKeyDown = (event: KeyboardEvent) => {
    const next = tabForKey(event.key, active, count);
    if (next === null) return;
    event.preventDefault();
    select(next);
    buttons.current[next]?.focus();
  };
  const advance = () => {
    const next = tabAfterBar(active, count, window.matchMedia(STILL).matches);
    if (next !== null) select(next);
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={phone ? s.ptabs : s.notch}
      onKeyDown={onKeyDown}
    >
      {tabs.map((tab, index) => {
        const selected = index === active;
        return (
          <button
            key={tab.label}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-t${index}`}
            aria-controls={`${id}-p${index}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={phone ? s.ptab : s.tab}
            onClick={() => select(index)}
          >
            {tab.icon}
            {tab.label}
            <span
              aria-hidden="true"
              className={s.prog}
              onAnimationEnd={selected ? advance : undefined}
            />
          </button>
        );
      })}
    </div>
  );
}

// Every panel stays in the page; only the selected one shows.
export function HeroTabPanel({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const { id, active } = useTabs();
  return (
    <div
      role="tabpanel"
      id={`${id}-p${index}`}
      aria-labelledby={`${id}-t${index}`}
      tabIndex={0}
      className={cn(s.pane, index === active && s.on, className)}
    >
      {children}
    </div>
  );
}
