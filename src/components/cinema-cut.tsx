"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "./cinema-cut.css";

type Phase = "idle" | "out" | "in";

/** A duration token in ms ("320ms" or "0.32s"). */
const ms = (name: string) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v.endsWith("ms") ? parseFloat(v) : parseFloat(v) * 1000 || 0;
};

/**
 * Cinema cut: moving to another page fades the screen to black, the page changes in the dark, then
 * the black lifts on the new page. Like a cut between two scenes in a film.
 * It catches clicks on any same-site link whose path differs from the current one, so links on the
 * same page (like #library on the home page) stay instant. New tab clicks and reduced motion are left alone.
 * Links marked data-cut="off" skip it too: the piece pages, where people move between pieces quickly.
 */
export function CinemaCut() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const pending = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.dataset.cut === "off") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      e.stopPropagation(); // Next's Link would navigate at once: the curtain owns this click now
      if (pending.current) return;
      pending.current = true;
      router.prefetch(url.pathname);
      setPhase("out");
      setTimeout(() => router.push(url.pathname + url.search + url.hash), ms("--ml-dur-base"));
      setTimeout(() => { if (pending.current) { pending.current = false; setPhase("in"); } }, 3000); // never stay black
    };
    // Capture on window runs before React's own listeners, so it sees the click first.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  // The new page is in: hold the black for a beat, then lift it.
  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    const t = setTimeout(() => setPhase("in"), 90);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (phase !== "in") return;
    const t = setTimeout(() => setPhase("idle"), ms("--ml-dur-travel"));
    return () => clearTimeout(t);
  }, [phase]);

  return <div className="ml-cinema" data-phase={phase} aria-hidden="true" />;
}
