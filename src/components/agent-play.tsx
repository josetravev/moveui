"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LiquidTabs } from "@/registry/liquid-tabs/liquid-tabs";
import { RelayDemo } from "@/components/previews/sport-demos";
import { PlayByPlayDemo } from "@/components/previews/agent-demos";
import { SidelineDemo } from "@/components/previews/surface-demos";
import "./agent-play.css";

type Play = {
  id: string;
  label: string;
  ask: string;
  reply: string;
  used: string[];
  result: ReactNode;
};

const FIXES = [
  ["Modal animates height", "grid rows, no layout shift"],
  ["Toast has no reduced-motion fallback", "fades instead"],
  ["Drawer closes in 600ms", "--ml-dur-exit, no bounce"],
  ["Hardcoded 450ms on tabs", "--ml-dur-base"],
];

const PLAYS: Play[] = [
  {
    id: "build",
    label: "Build",
    ask: "Build the checkout steps for the club shop.",
    reply: "I'll check Move UI for how each step should move. Relay for the steps, Press for the buttons.",
    used: ["skill: moveui", "add relay", "add press"],
    result: <RelayDemo />,
  },
  {
    id: "find",
    label: "Find a piece",
    ask: "What should show while the AI is thinking?",
    reply: "Play-by-play. It lists each step as it happens, and Dribble keeps the beat while it waits.",
    used: ["skill: moveui", "add play-by-play"],
    result: <PlayByPlayDemo />,
  },
  {
    id: "tune",
    label: "Tune the feel",
    ask: "The drawer feels slow when it closes.",
    reply: "Closing should be faster than opening. I swapped the drawer for Sideline: it leaves on --ml-dur-exit, no bounce.",
    used: ["skill: moveui", "add sideline"],
    result: <SidelineDemo />,
  },
  {
    id: "check",
    label: "Check motion",
    ask: "Check my animations against the Move UI rules.",
    reply: "Four things break the rules. Here is each one with its fix. Want me to apply them?",
    used: ["skill: moveui", "motion rules"],
    result: (
      <ol className="ml-agent__fixes">
        {FIXES.map(([what, fix], i) => (
          <li key={what} style={{ "--i": i } as React.CSSProperties}>
            <span className="ml-agent__tick" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 5.2 4 7.5 8.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </span>
            <span>{what}</span>
            <code>{fix}</code>
          </li>
        ))}
      </ol>
    ),
  },
];

// Beats of one play, in ms: question, agent name, reply, tools, result.
const BEATS = [0, 500, 900, 1900, 2500];

/**
 * A short scripted chat: you ask, the agent reads the Move UI skill, and the answer is a real piece.
 * It plays when it scrolls into view and again on every tab. Reduced motion shows the end state.
 */
export function AgentPlay() {
  const [tab, setTab] = useState(PLAYS[0].id);
  const [beat, setBeat] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const play = PLAYS.find((p) => p.id === tab)!;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setBeat(BEATS.length); return; }
    setBeat(0);
    const timers = BEATS.map((ms, i) => setTimeout(() => setBeat(i + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, [tab, seen]);

  return (
    <div className="ml-agent" ref={ref}>
      <div className="ml-agent__tabs">
        <LiquidTabs aria-label="What your agent can do" tabs={PLAYS.map(({ id, label }) => ({ id, label }))} value={tab} onValueChange={setTab} />
      </div>

      <div className="ml-agent__window" data-beat={beat}>
        <div className="ml-agent__bar" aria-hidden="true"><i /><i /><i /><span>Claude Code</span></div>
        <div className="ml-agent__chat" key={tab} aria-live="polite">
          <p className="ml-agent__ask" data-on={beat >= 1 ? "" : undefined}>
            <span>You</span>{play.ask}
          </p>
          <div className="ml-agent__answer" data-on={beat >= 2 ? "" : undefined}>
            <span className="ml-agent__who"><span className="ml-agent__mark" aria-hidden="true">M.</span> Agent</span>
            {beat >= 3 && <p className="ml-agent__reply">{play.reply.split(" ").map((w, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{w} </span>)}</p>}
            <p className="ml-agent__used" data-on={beat >= 4 ? "" : undefined}>
              Used Move UI {play.used.map((u) => <code key={u}>{u}</code>)}
            </p>
          </div>
          <div className="ml-agent__result" data-on={beat >= 5 ? "" : undefined} inert={beat < 5}>
            {play.result}
          </div>
        </div>
      </div>
    </div>
  );
}
