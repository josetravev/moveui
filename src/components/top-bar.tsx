"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeSwitch } from "@/components/theme-switch";
import { GitHubStars } from "@/components/github-stars";
import "./top-bar.css";

const LINKS = [
  { href: "/#library", label: "Library", path: "/" },
  { href: "/manifesto", label: "Manifesto", path: "/manifesto" },
  // Docs and Pro come back once they are real pages. Pro waits until real usage shows what people need.
];

const current = (path: string | null, pathname: string) =>
  path === pathname && path !== "/" ? ("page" as const) : undefined;

/**
 * Top bar. Wide screens: inline links. Narrow screens (under 40rem): a burger that opens a
 * full-screen menu, revealed from the top down, links arriving one after another.
 * Esc, a link, or growing the window past the breakpoint closes it; focus goes back to the burger.
 */
export function TopBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden"; // the page behind stays put
    menu.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const close = () => { setOpen(false); burger.current?.focus(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const wide = matchMedia("(min-width: 40rem)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="ml-bar" data-menu={open ? "open" : undefined}>
      <Logo />
      <div className="ml-bar__end">
      <nav aria-label="Main" className="ml-bar__links">
        {LINKS.map((l) => (
          <Link key={l.label} href={l.href} aria-current={current(l.path, pathname)}>
            {l.label}
          </Link>
        ))}
      </nav>
      <GitHubStars />
      <ThemeSwitch />

      <button
        ref={burger}
        type="button"
        className="ml-burger"
        aria-expanded={open}
        aria-controls="ml-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      </div>

      <div ref={menu} id="ml-menu" className="ml-menu" inert={!open}>
        <nav aria-label="Main">
          {LINKS.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={current(l.path, pathname)}
              style={{ ["--i" as string]: i }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="ml-menu__foot" style={{ ["--i" as string]: LINKS.length }}>Miss. Train. Move.</p>
      </div>
    </div>
  );
}
