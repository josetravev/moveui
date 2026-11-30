"use client";

import { useState } from "react";
import { AsciiField } from "@/registry/ascii-field/ascii-field";
import "./hero.css";

export function Hero() {
  const [ascii, setAscii] = useState(true);

  return (
    <header className="ml-hero">
      <AsciiField className={ascii ? undefined : "is-off"} />
      <div>
        <p className="ml-hero__eyebrow">Now in preview · 25.11.2026</p>
        <h1 className="ml-hero__title">Motion with weight. Copy it, paste it, ship it.</h1>
        <a href="#library" className="ml-hero__cta">Browse</a>
      </div>
      <button type="button" className="ml-hero__toggle" aria-pressed={ascii} onClick={() => setAscii((v) => !v)}>
        ASCII {ascii ? "on" : "off"}
      </button>
    </header>
  );
}
