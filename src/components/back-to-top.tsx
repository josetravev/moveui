"use client";

import { useEffect, useState } from "react";
import "./back-to-top.css";

/**
 * Back to top: shows once you are more than one and a half screens down, bottom right.
 * It rises in on the settle spring and drops out quickly when you are back near the top.
 * On click the arrow is kicked up and out, the page scrolls home (instant with reduced motion)
 * and focus goes to the logo, so keyboard users start again from the top too.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const [kick, setKick] = useState(0);

  useEffect(() => {
    let raf = 0;
    const check = () => { raf = 0; setShow(scrollY > innerHeight * 1.5); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);

  const toTop = () => {
    setKick((k) => k + 1);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
    document.querySelector<HTMLElement>(".ml-bar a")?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className="ml-top" data-show={show ? "" : undefined} aria-label="Back to top" title="Back to top" onClick={toTop}>
      <svg key={kick} viewBox="0 0 16 16" aria-hidden="true" data-kick={kick ? "" : undefined}>
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
      </svg>
    </button>
  );
}
