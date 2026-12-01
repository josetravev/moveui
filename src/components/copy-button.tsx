"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copy button. Both labels sit in the same grid cell, so swapping "Copy" for "Copied" never changes
 * its width. The new label rises in on --ml-dur-quick; a polite live region tells screen readers.
 */
export function CopyButton({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // no clipboard access (old browser, insecure page): leave the label as it is
    }
    setDone(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 1800);
  };

  return (
    <button type="button" className={["ml-copy", className].filter(Boolean).join(" ")} data-done={done ? "" : undefined} onClick={copy}>
      <span className="ml-copy__label" aria-hidden={done}>{label}</span>
      <span className="ml-copy__done" aria-hidden={!done}>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 5.2 4 7.5 8.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        Copied
      </span>
      <span className="sr-only" aria-live="polite">{done ? "Copied to the clipboard" : ""}</span>
    </button>
  );
}
