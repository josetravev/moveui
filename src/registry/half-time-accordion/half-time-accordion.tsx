"use client";

import { useId, useState, type ReactNode } from "react";
import "./half-time-accordion.css";

/**
 * Half-time accordion: sections open with a small settle and close straight away.
 * The height animates with grid rows (0fr to 1fr), so nothing is measured in JS and nothing jumps.
 * Each header is a real button with aria-expanded; closed panels are inert so Tab skips them.
 */
type Item = { title: ReactNode; body: ReactNode };

export function HalfTimeAccordion({ items, multiple = false, defaultOpen = [] as number[] }: { items: Item[]; multiple?: boolean; defaultOpen?: number[] }) {
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const base = useId();
  const toggle = (i: number) =>
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));

  return (
    <div className="ml-accordion">
      {items.map((item, i) => {
        const isOpen = open.includes(i);
        return (
          <div key={i} className="ml-accordion__item" data-open={isOpen ? "" : undefined}>
            <h3>
              <button
                type="button"
                id={`${base}-h${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                className="ml-accordion__head"
                onClick={() => toggle(i)}
              >
                <span>{item.title}</span>
                <span className="ml-accordion__mark" aria-hidden="true" />
              </button>
            </h3>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-h${i}`} className="ml-accordion__panel" inert={!isOpen}>
              <div className="ml-accordion__inner"><div className="ml-accordion__pad">{item.body}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
