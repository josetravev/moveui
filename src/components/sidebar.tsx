"use client";

import { useEffect, useState } from "react";
import "./sidebar.css";
import { GROUPS } from "@/content/playbook";

export type NavItem = { slug: string; name: string; category: string; soon?: boolean };


/**
 * Library sidebar. Items grouped by category; live items link to their card, planned ones show "Soon".
 * The item in view gets aria-current. Desktop: sticky column. Mobile: a "Browse" disclosure.
 */
export function Sidebar({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const cards = items
      .filter((i) => !i.soon)
      .map((i) => document.getElementById(i.slug))
      .filter((el): el is HTMLElement => !!el);
    if (!cards.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [items]);

  const groups = GROUPS.map((g) => ({ c: g.name, short: g.short, list: items.filter((i) => i.category === g.name) })).filter((g) => g.list.length);

  const list = (
    <div className="ml-side__groups">
      {groups.map(({ c, short, list }) => (
        <div key={c}>
          <h3 className="ml-side__head">
            {c} <span>{list.filter((i) => !i.soon).length}</span>
          </h3>
          <p className="ml-side__about">{short}</p>
          <ul>
            {list.map((i) =>
              i.soon ? (
                <li key={i.slug} className="ml-side__soon">
                  {i.name} <span>Soon</span>
                </li>
              ) : (
                <li key={i.slug}>
                  <a href={`#${i.slug}`} aria-current={active === i.slug ? "true" : undefined}>
                    {i.name}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <nav aria-label="Library" className="ml-side">
      <details className="ml-side__mobile">
        <summary>Browse</summary>
        {list}
      </details>
      <div className="ml-side__desktop">{list}</div>
    </nav>
  );
}
