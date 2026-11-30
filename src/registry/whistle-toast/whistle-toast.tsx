"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./whistle-toast.css";

/**
 * Whistle toast: a short message that drops in, lands with a small squash and leaves quickly.
 * useWhistle() gives you the list and a push(); <WhistleToasts> renders it.
 * Announced to screen readers through a polite live region. Pauses its timer while hovered or focused.
 */
export type Toast = { id: number; title: string; body?: string; leaving?: boolean };

export function useWhistle({ duration = 3200, max = 3 } = {}) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((all) => all.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
  }, []);

  const arm = useCallback((id: number) => {
    clearTimeout(timers.current.get(id));
    timers.current.set(id, setTimeout(() => dismiss(id), duration));
  }, [dismiss, duration]);

  const push = useCallback((title: string, body?: string) => {
    const id = nextId.current++;
    setToasts((all) => [{ id, title, body }, ...all].slice(0, max));
    arm(id);
    return id;
  }, [arm, max]);

  const remove = useCallback((id: number) => setToasts((all) => all.filter((t) => t.id !== id)), []);
  const hold = useCallback((id: number) => clearTimeout(timers.current.get(id)), []);

  useEffect(() => {
    const all = timers.current;
    return () => all.forEach(clearTimeout);
  }, []);

  return { toasts, push, dismiss, remove, hold, arm };
}

type StackProps = Pick<ReturnType<typeof useWhistle>, "toasts" | "dismiss" | "remove" | "hold" | "arm"> & {
  className?: string;
};

export function WhistleToasts({ toasts, dismiss, remove, hold, arm, className }: StackProps) {
  return (
    <ol className={["ml-toasts", className].filter(Boolean).join(" ")} aria-live="polite" aria-relevant="additions">
      {toasts.map((t) => (
        <li
          key={t.id}
          className="ml-toast"
          data-leaving={t.leaving ? "" : undefined}
          onAnimationEnd={(e) => { if (t.leaving && e.animationName === "ml-toast-out") remove(t.id); }}
          onPointerEnter={() => hold(t.id)}
          onPointerLeave={() => !t.leaving && arm(t.id)}
          onFocus={() => hold(t.id)}
          onBlur={() => !t.leaving && arm(t.id)}
        >
          <div>
            <p className="ml-toast__title">{t.title}</p>
            {t.body && <p className="ml-toast__body">{t.body}</p>}
          </div>
          <button type="button" className="ml-toast__close" aria-label="Dismiss" onClick={() => dismiss(t.id)}>
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </li>
      ))}
    </ol>
  );
}
