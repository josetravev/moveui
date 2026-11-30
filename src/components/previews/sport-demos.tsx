"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Relay, RelayBaton } from "@/registry/relay/relay";
import "@/registry/serve/serve.css";
import "@/registry/slam-dunk/slam-dunk.css";
import "@/registry/strike/strike.css";
import "@/registry/dive/dive.css";
import "@/registry/swing/swing.css";
import { spike } from "@/registry/spike/spike";
import "./previews.css";

/** Site-only previews for the sport transitions. */

export function ServeDemo() {
  const [n, setN] = useState(0);
  const NEWS = ["Match moved to Saturday, 18:00", "Season tickets are on sale", "New kit drops on Friday"];
  return (
    <div className="ml-demo-agent">
      <div className="ml-demo-serve">
        {n > 0 && (
          <div key={n} className="ml-serve ml-demo-banner" data-open="" role="status">
            <span className="ml-demo-kicker">Announcement</span>
            <span>{NEWS[(n - 1) % NEWS.length]}</span>
          </div>
        )}
      </div>
      <div className="ml-demo-agent__tabs">
        <button type="button" className="ml-demo-btn ml-demo-btn--ink" onClick={() => setN(n + 1)}>Serve it</button>
      </div>
    </div>
  );
}

export function SlamDunkDemo() {
  const [alerts, setAlerts] = useState<{ id: number; text: string }[]>([]);
  const [hit, setHit] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [count, setCount] = useState(0);
  const TEXTS = ["Payment failed: update your card", "Your plan ends in 2 days", "Someone signed in from a new device"];
  const send = () => {
    const n = count + 1;
    setCount(n);
    setAlerts((a) => [{ id: n, text: TEXTS[(n - 1) % TEXTS.length] }, ...a].slice(0, 2));
    clearTimeout(timer.current);
    // The rim shakes at the moment of impact: about 38% into the dunk.
    const raw = getComputedStyle(document.documentElement).getPropertyValue("--ml-dur-travel").trim();
    const travel = parseFloat(raw) * (/[^m]s$/.test(raw) ? 1000 : 1) || 560; // "560ms" or "0.56s"
    timer.current = setTimeout(() => setHit((h) => h + 1), travel * 0.38);
  };
  return (
    <div className="ml-demo-agent">
      <div className="ml-demo-dunk">
        <div className="ml-demo-dunk__bar">
          <span className="ml-demo-kicker">Inbox</span>
          <span key={hit} className="ml-dunk-rim ml-demo-bell" data-hit={hit ? "" : undefined} aria-label={`${count} alerts`}>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5a5 5 0 0 0-5 5v3.2L3.5 13.5h13L15 10.7V7.5a5 5 0 0 0-5-5ZM8 16a2 2 0 0 0 4 0" /></svg>
            {count > 0 && <b>{count}</b>}
          </span>
        </div>
        <ol className="ml-demo-dunk__list" aria-live="assertive">
          {alerts.map((a) => (
            <li key={a.id} className="ml-dunk ml-demo-alert" data-open="">
              <b>!</b>{a.text}
            </li>
          ))}
        </ol>
      </div>
      <div className="ml-demo-agent__tabs">
        <button type="button" className="ml-demo-btn ml-demo-btn--ink" onClick={send}>Send alert</button>
      </div>
    </div>
  );
}

const LEGS = [
  { title: "Pick your team", body: "North FC · Under-14s", cta: "Next" },
  { title: "Choose a kit", body: "Home · Navy and white", cta: "Next" },
  { title: "Confirm", body: "3 sessions a week, starting Tuesday.", cta: "Join" },
];

export function RelayDemo() {
  const [step, setStep] = useState(0);
  return (
    <div className="ml-demo-relay">
      <RelayBaton step={step} count={LEGS.length} />
      <p className="ml-demo-kicker" aria-live="polite">Step {step + 1} of {LEGS.length}</p>
      <Relay step={step}>
        {LEGS.map((l) => (
          <div key={l.title} className="ml-demo-relay__leg">
            <p className="ml-demo-big">{l.title}</p>
            <p className="text-muted">{l.body}</p>
          </div>
        ))}
      </Relay>
      <div className="ml-demo-row ml-demo-row--between">
        <button type="button" className="ml-demo-btn" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button type="button" className="ml-demo-btn ml-demo-btn--ink" onClick={() => setStep(step === LEGS.length - 1 ? 0 : step + 1)}>
          {step === LEGS.length - 1 ? "Start again" : LEGS[step].cta}
        </button>
      </div>
    </div>
  );
}

const PINS = ["Training moved to 19:00", "New message from Coach", "Kit order shipped", "Your stats are ready", "Match report is live"];

export function StrikeDemo() {
  const [struck, setStruck] = useState(false);
  const [rack, setRack] = useState(1); // re-rack = a fresh list
  const [cleared, setCleared] = useState(false);
  return (
    <div className="ml-demo-agent">
      <div className="ml-demo-strike">
        <div className="ml-demo-dunk__bar">
          <span className="ml-demo-kicker">Notifications</span>
          <span className="ml-demo-kicker">{cleared ? 0 : PINS.length}</span>
        </div>
        {cleared ? (
          <p className="ml-demo-strike__empty" role="status">Strike. All clear.</p>
        ) : (
          <ul
            key={rack}
            className="ml-strike ml-demo-strike__list"
            data-struck={struck ? "" : undefined}
            style={{ ["--n" as string]: PINS.length }}
            onAnimationEnd={(e) => {
              if ((e.target as HTMLElement).dataset.last !== undefined) { setCleared(true); setStruck(false); }
            }}
          >
            <span className="ml-strike-ball" aria-hidden="true" />
            {PINS.map((t, i) => (
              <li key={t} className="ml-strike-pin ml-demo-pin" style={{ ["--i" as string]: i }} data-last={i === PINS.length - 1 ? "" : undefined}>{t}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="ml-demo-agent__tabs">
        {cleared ? (
          <button type="button" className="ml-demo-btn" onClick={() => { setRack(rack + 1); setCleared(false); }}>Re-rack</button>
        ) : (
          <button type="button" className="ml-demo-btn ml-demo-btn--ink" disabled={struck} onClick={() => setStruck(true)}>Clear all</button>
        )}
      </div>
    </div>
  );
}

const STATS = [["Possession", "58%"], ["Shots on target", "7"], ["Passes", "412"], ["Distance", "108 km"]];

export function DiveDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="ml-demo-dive">
      <div className="ml-demo-dive__score">
        <span className="ml-demo-kicker">Full time</span>
        <p className="ml-demo-big">North 2–1 South</p>
      </div>
      <div className="ml-dive" data-open={open ? "" : undefined} id="dive-stats">
        <div className="ml-dive__pool" inert={!open}>
          {STATS.map(([k, v], i) => (
            <p key={k} className="ml-demo-dive__row" style={{ ["--i" as string]: i }}><span>{k}</span><b>{v}</b></p>
          ))}
        </div>
      </div>
      <button type="button" className="ml-demo-link" aria-expanded={open} aria-controls="dive-stats" onClick={() => setOpen(!open)}>
        {open ? "Come up" : "Dive into the stats"}
      </button>
    </div>
  );
}

export function SwingDemo() {
  const [sent, setSent] = useState<string[]>([]);
  const [swinging, setSwinging] = useState(false);
  const LINES = ["See you at training", "Bring the spare bibs", "Great game today"];
  return (
    <div className="ml-demo-swing">
      <ol className="ml-demo-swing__thread" aria-live="polite">
        {sent.slice(-2).map((m, i) => <li key={sent.length - 2 + i} className="ml-serve" data-open="">{m}</li>)}
      </ol>
      <div className="ml-demo-swing__compose">
        <span className="ml-demo-swing__field">{LINES[sent.length % LINES.length]}</span>
        <button
          type="button"
          className="ml-swing ml-demo-btn ml-demo-btn--ink ml-demo-swing__send"
          data-swing={swinging ? "" : undefined}
          onClick={() => setSwinging(true)}
          onAnimationEnd={(e) => {
            if (e.target !== e.currentTarget) return;
            setSwinging(false);
            setSent((s) => [...s, LINES[s.length % LINES.length]]);
          }}
        >
          Send
          <svg className="ml-swing__icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
        </button>
      </div>
    </div>
  );
}

const SQUAD = ["Alba", "Bruno", "Carla", "Dani", "Eva", "Fede"];

export function SpikeDemo() {
  const [onPitch, setOnPitch] = useState<string[]>(["Alba", "Carla"]);
  const box = useRef<HTMLDivElement>(null);
  const moving = useRef<{ name: string; from: DOMRect } | null>(null);
  const move = (name: string, el: HTMLElement) => {
    moving.current = { name, from: el.getBoundingClientRect() };
    setOnPitch((p) => (p.includes(name) ? p.filter((n) => n !== name) : [...p, name]));
  };
  useLayoutEffect(() => {
    const m = moving.current;
    if (!m) return;
    moving.current = null;
    const el = box.current?.querySelector<HTMLElement>(`[data-player="${m.name}"]`);
    if (el) { spike(el, m.from); el.focus({ preventScroll: true }); }
  }, [onPitch]);
  const col = (title: string, names: string[]) => (
    <div className="ml-demo-spike__col">
      <p className="ml-demo-kicker">{title} · {names.length}</p>
      <ul>
        {names.map((n) => (
          <li key={n}><button type="button" data-player={n} className="ml-demo-spike__player" onClick={(e) => move(n, e.currentTarget)}>{n}</button></li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="ml-demo-agent">
      <div ref={box} className="ml-demo-spike">
        {col("Bench", SQUAD.filter((n) => !onPitch.includes(n)))}
        {col("On court", onPitch)}
      </div>
      <p className="ml-demo-kicker ml-demo-spike__hint">Tap a player to move them</p>
    </div>
  );
}
