"use client";

import { useSyncExternalStore } from "react";
import "./theme-switch.css";

/**
 * Light, dark or system. A three-way switch in the top bar; the chip slides to the choice
 * on the settle spring. The choice is kept in localStorage ("ml-theme") and written to
 * <html data-theme>. The new theme is revealed with a circle that opens from the switch
 * (View Transitions). Reduced motion or no support: it just changes.
 */
export type Theme = "light" | "dark" | "system";
const KEY = "ml-theme";
const OPTIONS: { value: Theme; label: string; icon: React.ReactNode }[] = [
  { value: "light", label: "Light", icon: <><circle cx="8" cy="8" r="3" /><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" /></> },
  { value: "dark", label: "Dark", icon: <path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6Z" /> },
  { value: "system", label: "System", icon: <><rect x="2" y="3" width="12" height="8.5" rx="1" /><path d="M6 14h4M8 11.5V14" /></> },
];

const listeners = new Set<() => void>();
const read = (): Theme => {
  const v = document.documentElement.dataset.theme;
  return v === "light" || v === "dark" ? v : "system";
};
const subscribe = (fn: () => void) => { listeners.add(fn); return () => listeners.delete(fn); };

function apply(theme: Theme, from?: HTMLElement) {
  const root = document.documentElement;
  const set = () => {
    root.dataset.theme = theme;
    try { localStorage.setItem(KEY, theme); } catch {}
    listeners.forEach((fn) => fn());
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce || !from) return set();
  const r = from.getBoundingClientRect();
  root.style.setProperty("--ml-theme-x", `${r.left + r.width / 2}px`);
  root.style.setProperty("--ml-theme-y", `${r.top + r.height / 2}px`);
  document.startViewTransition(set);
}

export function ThemeSwitch({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme);
  const index = OPTIONS.findIndex((o) => o.value === theme);
  return (
    <div role="radiogroup" aria-label="Theme" className={["ml-theme", className].filter(Boolean).join(" ")} style={{ ["--i" as string]: index }}>
      <span className="ml-theme__chip" aria-hidden="true" />
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={theme === o.value}
          aria-label={o.label}
          title={o.label}
          tabIndex={theme === o.value ? 0 : -1}
          onClick={(e) => apply(o.value, e.currentTarget)}
          onKeyDown={(e) => {
            const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
            if (!step) return;
            e.preventDefault();
            const next = (index + step + OPTIONS.length) % OPTIONS.length;
            const btn = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[next];
            apply(OPTIONS[next].value, btn);
            btn?.focus();
          }}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">{o.icon}</svg>
        </button>
      ))}
    </div>
  );
}
