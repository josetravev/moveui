"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import "./relay.css";

/**
 * Relay (athletics): one step hands the baton to the next. The outgoing step runs off leaning forward;
 * the incoming one starts before it has gone (the handover zone), leans in and straightens as it
 * settles. Going back runs the other way. Both sit in the same grid cell, so nothing jumps.
 * Pass the steps as children and the current index as `step`. Focus moves to the new step.
 * <RelayBaton> is the progress track whose baton slides to the current step.
 * Reduced motion: a quick cross-fade.
 */
type Props = { step: number; children: ReactNode; label?: (i: number, n: number) => string; className?: string };

export function Relay({ step, children, label = (i, n) => `Step ${i + 1} of ${n}`, className }: Props) {
  const steps = Children.toArray(children);
  const [run, setRun] = useState({ cur: step, prev: null as number | null, dir: 1, leg: 0 });
  // A new step: the current runner becomes the outgoing one (derived during render, no extra paint).
  if (step !== run.cur) setRun({ cur: step, prev: run.cur, dir: step > run.cur ? 1 : -1, leg: run.leg + 1 });

  const incoming = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (run.leg > 0) incoming.current?.focus({ preventScroll: true });
  }, [run.leg]);

  return (
    <div className={["ml-relay", className].filter(Boolean).join(" ")} style={{ ["--dir" as string]: run.dir }}>
      {run.prev !== null && run.prev !== run.cur && (
        <div
          key={`out-${run.leg}`}
          className="ml-relay__leg"
          data-leaving=""
          aria-hidden="true"
          inert
          onAnimationEnd={(e) => { if (e.target === e.currentTarget) setRun((r) => (r.leg === run.leg ? { ...r, prev: null } : r)); }}
        >
          {steps[run.prev]}
        </div>
      )}
      <div
        key={`in-${run.leg}`}
        ref={incoming}
        className="ml-relay__leg"
        data-entering={run.leg > 0 ? "" : undefined}
        role="group"
        aria-label={label(run.cur, steps.length)}
        tabIndex={-1}
      >
        {steps[run.cur]}
      </div>
    </div>
  );
}

/** The track: n legs, the baton slides to the current one. Decorative; pair it with real step text. */
export function RelayBaton({ step, count, className }: { step: number; count: number; className?: string }) {
  return (
    <div className={["ml-baton", className].filter(Boolean).join(" ")} style={{ ["--n" as string]: count, ["--i" as string]: step }} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <span key={i} data-done={i < step ? "" : undefined} />)}
      <b />
    </div>
  );
}
