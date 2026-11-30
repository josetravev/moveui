"use client";

import Image from "next/image";
import { useState } from "react";
import { useWhistle, WhistleToasts } from "@/registry/whistle-toast/whistle-toast";
import { ScoreboardRoll } from "@/registry/scoreboard-roll/scoreboard-roll";
import { ZeroGCard } from "@/registry/zero-g-card/zero-g-card";
import { SpringTrail } from "@/registry/spring-trail/spring-trail";
import { AsciiField } from "@/registry/ascii-field/ascii-field";
import "./previews.css";

/** Site-only previews for the library grid. */

const EVENTS = [
  ["Goal", "No. 9 scores, 1-0"],
  ["Yellow card", "No. 4, late tackle"],
  ["Substitution", "No. 18 on for No. 11"],
  ["Half time", "Score saved"],
];

export function WhistleToastDemo() {
  const w = useWhistle();
  const [n, setN] = useState(0);
  return (
    <div className="ml-demo-toastzone">
      <WhistleToasts {...w} />
      <button
        type="button"
        className="ml-demo-btn ml-demo-btn--ink"
        onClick={() => { const [t, b] = EVENTS[n % EVENTS.length]; w.push(t, b); setN(n + 1); }}
      >
        Blow the whistle
      </button>
    </div>
  );
}

export function ScoreboardDemo() {
  const [home, setHome] = useState(2);
  const [away, setAway] = useState(1);
  const [crowd, setCrowd] = useState(61284);
  const score = (side: "home" | "away") => {
    (side === "home" ? setHome : setAway)((v) => (v + 1) % 100);
    setCrowd((c) => c + 37 + Math.floor(Math.random() * 900));
  };
  return (
    <div className="ml-demo-board">
      <p className="ml-demo-kicker">Home · Away</p>
      <p className="ml-demo-score">
        <ScoreboardRoll value={home} aria-label={`Home ${home}`} />
        <span aria-hidden="true">–</span>
        <ScoreboardRoll value={away} aria-label={`Away ${away}`} />
      </p>
      <p className="ml-demo-kicker">
        Crowd <ScoreboardRoll value={crowd} />
      </p>
      <div className="ml-demo-row" style={{ justifyContent: "center" }}>
        <button type="button" className="ml-demo-btn" onClick={() => score("home")}>Home goal</button>
        <button type="button" className="ml-demo-btn" onClick={() => score("away")}>Away goal</button>
      </div>
    </div>
  );
}

const FLOATERS = [
  { key: "mark", node: <Image src="/brand/move-mark-chrome.png" alt="Move UI chrome mark" width={160} height={85} /> },
  {
    key: "card",
    node: (
      <div className="ml-demo-floatcard">
        <span className="ml-demo-kicker">No. 10</span>
        <span className="ml-demo-big">Zero-g</span>
      </div>
    ),
  },
];

export function ZeroGDemo() {
  const [i, setI] = useState(0);
  return (
    <ZeroGCard label="Move UI mark" onTap={() => setI((v) => (v + 1) % FLOATERS.length)}>
      <div key={FLOATERS[i].key} className="ml-demo-swapin">{FLOATERS[i].node}</div>
    </ZeroGCard>
  );
}

export function SpringTrailDemo() {
  return (
    <SpringTrail rows="a" className="ml-demo-fixtures" aria-label="Fixtures">
      {[
        ["Sat", "North vs Harbour"],
        ["Sun", "Rovers vs City"],
        ["Tue", "Athletic vs United"],
        ["Wed", "Wanderers vs Town"],
        ["Sat", "County vs Albion"],
      ].map(([d, m], i) => (
        <a key={i} href="#spring-trail" onClick={(e) => e.preventDefault()}>
          <span className="ml-demo-kicker">{d}</span>
          <span>{m}</span>
        </a>
      ))}
    </SpringTrail>
  );
}

/** ASCII field on a small night stage, with the same on/off switch as the hero. */
export function AsciiDemo() {
  const [on, setOn] = useState(true);
  return (
    <div className="ml-demo-ascii">
      <AsciiField cell={10} className={on ? undefined : "is-off"} />
      <p className="ml-demo-ascii__title">Floodlights {on ? "on" : "off"}.<br />{on ? "Move over it." : "Switch them on."}</p>
      <button type="button" className="ml-hero__toggle" aria-pressed={on} onClick={() => setOn((v) => !v)}>
        ASCII {on ? "on" : "off"}
      </button>
    </div>
  );
}
