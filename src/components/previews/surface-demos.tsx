"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import "@/registry/surfaces/drop.css";
import "@/registry/surfaces/pop.css";
import "@/registry/surfaces/whistle.css";
import "@/registry/surfaces/header.css";
import "@/registry/surfaces/sideline.css";
import "@/registry/surfaces/huddle.css";
import "./previews.css";

/**
 * Site-only demos for the Surfaces transitions. The motion lives in the CSS recipes;
 * this file only opens native popovers and dialogs and places popovers under their trigger.
 */

/** Closes the popover or dialog that holds the clicked element. */
const closeFrom = (e: { currentTarget: Element }) => {
  const host = e.currentTarget.closest("[popover], dialog");
  if (host instanceof HTMLDialogElement) host.close();
  else (host as HTMLElement | null)?.hidePopover();
};
type Close = typeof closeFrom;

/** A native popover placed under its trigger. Esc and outside clicks close it (the platform does that). */
function Anchored({
  label,
  className,
  align = "start",
  children,
}: {
  label: ReactNode;
  className: string;
  align?: "start" | "end";
  children: (close: Close) => ReactNode;
}) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const surface = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = surface.current, btn = trigger.current;
    if (!el || !btn) return;
    const place = (e: Event) => {
      if ((e as ToggleEvent).newState !== "open") return;
      const r = btn.getBoundingClientRect();
      el.style.top = `${r.bottom + 6}px`;
      if (align === "end") { el.style.left = "auto"; el.style.right = `${innerWidth - r.right}px`; }
      else { el.style.right = "auto"; el.style.left = `${r.left}px`; }
    };
    // Fixed popovers don't follow the page, so they close when it scrolls.
    const onScroll = () => { if (el.matches(":popover-open")) el.hidePopover(); };
    el.addEventListener("beforetoggle", place);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("beforetoggle", place); removeEventListener("scroll", onScroll); };
  }, [align]);

  return (
    <>
      <button ref={trigger} type="button" popoverTarget={id} className="ml-demo-btn">
        {label}
      </button>
      <div
        ref={surface}
        id={id}
        popover="auto"
        className={`ml-demo-surface ${className}`}
        style={{ ["--ml-origin" as string]: align === "end" ? "top right" : "top left" }}
      >
        {children(closeFrom)}
      </div>
    </>
  );
}

const Caret = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3.5 5 7.5 9 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);

export function DropDemo() {
  const [pick, setPick] = useState("4-3-3");
  return (
    <Anchored className="ml-drop ml-demo-menu" label={<>Formation {pick} <Caret /></>}>
      {(close) =>
        ["4-4-2", "4-3-3", "3-5-2", "4-2-3-1"].map((f) => (
          <button key={f} type="button" aria-pressed={f === pick} onClick={(e) => { setPick(f); close(e); }}>
            {f}
          </button>
        ))
      }
    </Anchored>
  );
}

export function PopDemo() {
  return (
    <Anchored className="ml-pop ml-demo-card" label="No. 10">
      {() => (
        <>
          <p className="ml-demo-kicker">Midfield · No. 10</p>
          <p className="ml-demo-big">Playmaker</p>
          <dl>
            <div><dt>Passes</dt><dd>64</dd></div>
            <div><dt>Chances</dt><dd>5</dd></div>
            <div><dt>Km run</dt><dd>11.2</dd></div>
          </dl>
        </>
      )}
    </Anchored>
  );
}

export function WhistleDemo() {
  return (
    <div className="flex gap-2">
      {[
        { k: "VAR", tip: "Video check" },
        { k: "OFF", tip: "Offside" },
        { k: "SUB", tip: "Substitution" },
      ].map((t) => (
        <span key={t.k} className="ml-whistle-host ml-demo-tiphost">
          <button type="button" className="ml-demo-btn ml-demo-icon" aria-describedby={`tip-${t.k}`}>
            {t.k}
          </button>
          <span id={`tip-${t.k}`} role="tooltip" className="ml-whistle ml-demo-tip">
            {t.tip}
          </span>
        </span>
      ))}
    </div>
  );
}

/** Native modal dialog. Esc closes it; so does a click on the backdrop. */
function Modal({ className, label, children }: { className: string; label: string; children: (close: Close) => ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="ml-demo-btn" onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        className={`ml-demo-dialog ${className}`}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        {children(closeFrom)}
      </dialog>
    </>
  );
}

export function HeaderDemo() {
  return (
    <Modal className="ml-header ml-demo-modal" label="End match">
      {(close) => (
        <div className="ml-demo-modal__body">
          <p className="ml-demo-big">End the match?</p>
          <p className="text-muted">The score is saved and the table updates for everyone.</p>
          <div className="ml-demo-row">
            <button type="button" className="ml-demo-btn" onClick={close}>Keep playing</button>
            <button type="button" className="ml-demo-btn ml-demo-btn--ink" onClick={close} autoFocus>Full time</button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export function SidelineDemo() {
  return (
    <Modal className="ml-sideline ml-demo-sheet" label="Bench">
      {(close) => (
        <div className="ml-demo-sheet__body">
          <div className="ml-demo-row ml-demo-row--between">
            <p className="ml-demo-big">Bench</p>
            <button type="button" className="ml-demo-btn" onClick={close} autoFocus>Close</button>
          </div>
          <ul>
            {["12 Keeper", "14 Winger", "16 Defender", "18 Striker", "20 Midfield"].map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}
    </Modal>
  );
}

export function HuddleDemo() {
  return (
    <Anchored className="ml-huddle ml-demo-menu" label={<>Actions <Caret /></>}>
      {(close) =>
        ["Make a sub", "Change formation", "Add a note", "Share line-up", "End match"].map((a, i) => (
          <button key={a} type="button" style={{ ["--i" as string]: i }} onClick={close}>
            {a}
          </button>
        ))
      }
    </Anchored>
  );
}
