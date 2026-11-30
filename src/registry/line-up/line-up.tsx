"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import "./line-up.css";

/**
 * Line-up: live status rows for an agent's tasks: queued, running, done, failed.
 * Running: the shirt number sits inside a stopwatch sweep. Done: the mark fills green and the
 * tick draws on like a chalk line, with a small Kick. Failed: the row makes a Miss: it lunges
 * toward the problem, falls short, settles, and offers a retry. Each row can open its details.
 * Status is always written too ("Running", "Done", "Failed"), never shown by motion or colour alone.
 * Details: a click anywhere on the row opens or closes them, and they close on their own when you click
 * outside the row or press Escape. The chevron button is the keyboard way in.
 */
export type TaskStatus = "queued" | "running" | "done" | "failed";
export type Task = { id: string; title: ReactNode; meta?: ReactNode; status: TaskStatus; detail?: ReactNode };

type Props = {
  tasks: Task[];
  variant?: "cards" | "list";
  onRetry?: (id: string) => void;
  className?: string;
};

const LABEL: Record<TaskStatus, string> = { queued: "Queued", running: "Running", done: "Done", failed: "Failed" };

export function LineUp({ tasks, variant = "cards", onRetry, className }: Props) {
  return (
    <ol className={["ml-lineup", className].filter(Boolean).join(" ")} data-variant={variant}>
      {tasks.map((t, i) => (
        <Row key={t.id} task={t} n={i + 1} onRetry={onRetry} />
      ))}
    </ol>
  );
}

function Row({ task, n, onRetry }: { task: Task; n: number; onRetry?: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const row = useRef<HTMLLIElement>(null);
  const s = task.status;

  // Open details close by themselves: a click outside this row, or Escape.
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!row.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", esc); };
  }, [open]);

  // A click anywhere on the row toggles it, except on its own buttons (Retry, the chevron) or a text selection.
  const onRowClick = (e: MouseEvent) => {
    if (!task.detail || (e.target as Element).closest("button, a") || getSelection()?.toString()) return;
    setOpen((o) => !o);
  };

  return (
    <li ref={row} className="ml-lineup__row" data-status={s} data-open={open ? "" : undefined} onClick={onRowClick}>
      <div className="ml-lineup__main">
        <span key={s} className="ml-lineup__mark" aria-hidden="true">
          {s === "done" ? (
            <svg viewBox="0 0 16 16"><path d="M4 8.4 6.8 11 12 5.5" /></svg>
          ) : s === "failed" ? (
            <svg viewBox="0 0 16 16"><path d="M8 4.2v4.6M8 11.4v.4" /></svg>
          ) : (
            <>
              <span>{n}</span>
              {s === "running" && <svg className="ml-lineup__watch" viewBox="0 0 28 28"><circle cx="14" cy="14" r="12.5" /></svg>}
            </>
          )}
        </span>
        <span className="ml-lineup__title">{task.title}</span>
        {task.meta && <span className="ml-lineup__meta">{task.meta}</span>}
        <span key={`b${s}`} className="ml-lineup__badge" role="status">{LABEL[s]}</span>
        {s === "failed" && onRetry && (
          <button type="button" className="ml-lineup__retry" onClick={() => onRetry(task.id)}>Retry</button>
        )}
        {task.detail && (
          <button
            type="button"
            className="ml-lineup__more"
            aria-expanded={open}
            aria-controls={id}
            aria-label={open ? "Hide details" : "Show details"}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" />
          </button>
        )}
      </div>
      {task.detail && (
        <div id={id} className="ml-lineup__panel" inert={!open}>
          <div className="ml-lineup__detail">{task.detail}</div>
        </div>
      )}
    </li>
  );
}
