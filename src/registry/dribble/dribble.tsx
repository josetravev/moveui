"use client";

import { useEffect, useState } from "react";
import "./dribble.css";

/**
 * Dribble: a loading state for agents and long tasks. A small ball keeps a rhythm, the label gets a
 * floodlight sweep, and the elapsed time counts up. It stays hidden for --ml-wait (400ms), so quick
 * work never flashes a loader. Three styles: "dribble" (a ball bouncing on the floor), "pass"
 * (a ball passed along a line of three) and "rondo" (passed around a circle).
 * It is a polite status region: screen readers hear the label, not every tick of the timer.
 * Reduced motion: the ball holds still and the sweep stops; the timer still counts.
 */
type Props = {
  label: string;
  variant?: "dribble" | "pass" | "rondo";
  /** When the work started (performance.now()). Defaults to mount time. */
  since?: number;
  showTime?: boolean;
  className?: string;
};

export function Dribble({ label, variant = "dribble", since, showTime = true, className }: Props) {
  const [start] = useState(() => since ?? performance.now());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!showTime) return;
    const t = setInterval(() => setElapsed((performance.now() - start) / 1000), 100);
    return () => clearInterval(t);
  }, [start, showTime]);

  return (
    <span className={["ml-dribble", className].filter(Boolean).join(" ")} data-variant={variant} role="status">
      <span className="ml-dribble__ball" aria-hidden="true">
        {variant === "rondo" ? [0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ ["--i" as string]: i }} />) : variant === "pass" ? <><i /><i /><i /><b /></> : <b />}
      </span>
      <span key={label} className="ml-dribble__label">{label}</span>
      {showTime && <span className="ml-dribble__time" aria-hidden="true">{elapsed.toFixed(1)}s</span>}
    </span>
  );
}
