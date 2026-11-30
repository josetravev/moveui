"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidTabs } from "@/registry/liquid-tabs/liquid-tabs";
import { Dribble } from "@/registry/dribble/dribble";
import { PlayByPlay, type Play } from "@/registry/play-by-play/play-by-play";
import { LineUp, type Task } from "@/registry/line-up/line-up";
import "./previews.css";

/** Site-only previews for the Agents category: each runs a small simulated agent. */

function Stage({ children, tabs }: { children: React.ReactNode; tabs: React.ReactNode }) {
  return (
    <div className="ml-demo-agent">
      <div className="ml-demo-agent__body">{children}</div>
      <div className="ml-demo-agent__tabs">{tabs}</div>
    </div>
  );
}

const LABELS = ["Warming up", "Reading the play", "Building the attack", "Checking the line-up"];

export function DribbleDemo() {
  const [variant, setVariant] = useState<"dribble" | "pass" | "rondo">("dribble");
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % LABELS.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <Stage
      tabs={
        <LiquidTabs
          aria-label="Loader style"
          value={variant}
          onValueChange={(v) => setVariant(v as typeof variant)}
          tabs={[{ id: "dribble", label: "Dribble" }, { id: "pass", label: "Pass" }, { id: "rondo", label: "Rondo" }]}
        />
      }
    >
      <Dribble label={LABELS[i]} variant={variant} />
    </Stage>
  );
}

const SCRIPTS: Record<string, Play[]> = {
  steps: [
    { at: 0.6, kind: "Read", text: "Brief: three sessions next week, one rest day." },
    { at: 1.7, kind: "Plan", text: "Split the week into speed, strength and recovery." },
    { at: 2.9, kind: "Check", text: "Saturday is a match. Strength moves to Tuesday." },
    { at: 3.8, kind: "Done", text: "Plan ready: Tue, Thu, Fri." },
  ],
  search: [
    { at: 0.5, kind: "Search", text: "Passing drills for under-14s", detail: "6 results · 3 kept" },
    { at: 1.6, kind: "Read", text: "Two drill guides and last season's notes." },
    { at: 2.8, kind: "Compare", text: "Rondos beat cone drills for decision speed." },
    { at: 3.6, kind: "Done", text: "Picked 3 drills, 20 minutes each." },
  ],
  code: [
    { at: 0.5, kind: "Read", text: "Opened schedule.ts" },
    { at: 1.6, kind: "Code", text: "Skip training on match days.", detail: "if (day.isMatch) return rest(day);" },
    { at: 2.9, kind: "Check", text: "Ran 12 tests. All passing." },
    { at: 3.7, kind: "Done", text: "One file changed." },
  ],
};

export function PlayByPlayDemo() {
  const [script, setScript] = useState("steps");
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(0);
  const plays = SCRIPTS[script];

  useEffect(() => {
    const timers = plays.map((p, i) => setTimeout(() => setShown(i + 1), p.at * 1000));
    return () => { timers.forEach(clearTimeout); setShown(0); };
  }, [plays, run]);

  const running = shown < plays.length;
  return (
    <Stage
      tabs={
        <LiquidTabs
          aria-label="Trace type"
          value={script}
          onValueChange={setScript}
          tabs={[{ id: "steps", label: "Steps" }, { id: "search", label: "Search" }, { id: "code", label: "Code" }]}
        />
      }
    >
      <div className="ml-demo-agent__col">
        <PlayByPlay key={`${script}-${run}`} plays={plays.slice(0, shown)} running={running} seconds={plays.at(-1)!.at} />
        {!running && (
          <button type="button" className="ml-demo-link" onClick={() => setRun((r) => r + 1)}>Run again</button>
        )}
      </div>
    </Stage>
  );
}

const TASKS: Omit<Task, "status">[] = [
  { id: "stats", title: "Pull last match stats", meta: "90 min", detail: <p>Possession, shots and distance run, from the match feed.</p> },
  { id: "plan", title: "Build the training plan", meta: "3 sessions", detail: <p>First try failed: the pitch calendar was locked. Retried after it opened.</p> },
  { id: "email", title: "Email the squad", meta: "18 players", detail: <p>One message per player with their sessions.</p> },
];

export function LineUpDemo() {
  const [variant, setVariant] = useState<"cards" | "list">("cards");
  const [status, setStatus] = useState<Task["status"][]>(["queued", "queued", "queued"]);
  const runner = useRef<{ retry: (i: number) => void; start: () => void } | null>(null);

  // A tiny scripted agent: task 1 runs and finishes, task 2 fails once (press Retry, or it retries
  // itself after 3s), then task 2 and 3 finish.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let failedOnce = false;
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const clear = () => { timers.forEach(clearTimeout); timers.length = 0; };
    const set = (i: number, s: Task["status"]) => setStatus((all) => all.map((v, j) => (j === i ? s : v)));

    function from(i: number) {
      if (i >= 3) return;
      set(i, "running");
      at(1500, () => {
        if (i === 1 && !failedOnce) {
          failedOnce = true;
          set(i, "failed");
          at(3000, () => retry(i));
          return;
        }
        set(i, "done");
        from(i + 1);
      });
    }
    function retry(i: number) { clear(); from(i); }
    function start() {
      clear();
      failedOnce = false;
      at(0, () => setStatus(["queued", "queued", "queued"]));
      at(600, () => from(0));
    }
    runner.current = { retry, start };
    start();
    return clear;
  }, []);

  const done = status.every((s) => s === "done");
  return (
    <Stage
      tabs={
        <LiquidTabs
          aria-label="Row style"
          value={variant}
          onValueChange={(v) => setVariant(v as typeof variant)}
          tabs={[{ id: "cards", label: "Cards" }, { id: "list", label: "List" }]}
        />
      }
    >
      <div className="ml-demo-agent__col ml-demo-agent__col--wide">
        <LineUp variant={variant} tasks={TASKS.map((t, i) => ({ ...t, status: status[i] }))} onRetry={(id) => runner.current?.retry(TASKS.findIndex((t) => t.id === id))} />
        <button type="button" className="ml-demo-link" style={{ visibility: done ? "visible" : "hidden" }} onClick={() => runner.current?.start()}>Run again</button>
      </div>
    </Stage>
  );
}
