"use client";

import { forwardRef, type ButtonHTMLAttributes, type KeyboardEvent } from "react";
import "./press.css";

/**
 * Press: a button with weight. Sinks on press, springs back on release.
 * CSS does the motion. The only JS: Enter gets the same press feel that Space gets natively.
 */
export const Press = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  function Press({ className, onKeyDown, onKeyUp, onBlur, ...props }, ref) {
    const release = (el: HTMLElement) => el.removeAttribute("data-pressed");
    return (
      <button
        ref={ref}
        className={["ml-press", className].filter(Boolean).join(" ")}
        onKeyDown={(e: KeyboardEvent<HTMLButtonElement>) => {
          if (e.key === "Enter" && !e.repeat) e.currentTarget.setAttribute("data-pressed", "");
          onKeyDown?.(e);
        }}
        onKeyUp={(e) => {
          if (e.key === "Enter") release(e.currentTarget);
          onKeyUp?.(e);
        }}
        onBlur={(e) => {
          release(e.currentTarget);
          onBlur?.(e);
        }}
        {...props}
      />
    );
  },
);
