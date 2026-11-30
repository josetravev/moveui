"use client";

import { useId, useState, type ReactNode } from "react";
import { Dribble } from "@/registry/dribble/dribble";
import "./play-by-play.css";

/**
 * Play-by-play: an agent's thinking trace, written like match commentary.
 * While it runs, the header shows a Dribble loader and each new step drops into the timeline.
 * When it is done, the header settles to "Thought for 4 seconds" and the trace folds away,
 * one click from being read again. The trace opens with the Half-time accordion motion (grid rows).
 * Steps are an ordered list; the header is a real button with aria-expanded.
 */
export type Play = {
  /** Seconds since the start, shown as the minute mark. */
  at: number;
  /** A short tag: Read, Search, Plan, Code, Check... */
  kind: string;
  text: ReactNode;
  /** Optional detail under the step: sources, a code line, a result. */
  detail?: ReactNode;
};

type Props = {
  plays: Play[];
  running: boolean;
  /** Total time, shown when done. */
  seconds?: number;
  runningLabel?: string;
  defaultOpen?: boolean;
};

export function PlayByPlay({ plays, running, seconds, runningLabel = "Thinking", defaultOpen = false }: Props) {
  const [openState, setOpen] = useState(defaultOpen);
  const open = running || openState; // the trace stays visible while it runs
  const id = useId();
  const total = seconds ?? plays.at(-1)?.at ?? 0;

  return (
    <div className="ml-pbp" data-open={open ? "" : undefined} data-running={running ? "" : undefined}>
      <button
        type="button"
        className="ml-pbp__head"
        aria-expanded={open}
        aria-controls={id}
        disabled={running}
        onClick={() => setOpen((o) => !o)}
      >
        {running ? (
          <Dribble label={plays.at(-1)?.kind ? `${runningLabel}: ${plays.at(-1)!.kind.toLowerCase()}` : runningLabel} variant="rondo" />
        ) : (
          <span className="ml-pbp__done">
            <svg className="ml-pbp__whistle" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" /><path d="M5 8.2 7.1 10.2 11 6" /></svg>
            Thought for {Math.max(1, Math.round(total))} second{Math.round(total) === 1 ? "" : "s"}
          </span>
        )}
        {!running && <span className="ml-pbp__chev" aria-hidden="true" />}
      </button>
      <div
        id={id}
        className="ml-pbp__panel"
        inert={!open}
        onClick={() => { if (!running && !getSelection()?.toString()) setOpen(false); }}
      >
        <ol className="ml-pbp__list">
          {plays.map((p, i) => (
            <li key={i} className="ml-pbp__play">
              <span className="ml-pbp__min">{p.at.toFixed(1)}s</span>
              <span className="ml-pbp__kind">{p.kind}</span>
              <span className="ml-pbp__text">{p.text}</span>
              {p.detail && <span className="ml-pbp__detail">{p.detail}</span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
