"use client";

import { useEffect, useState } from "react";
import "./github-stars.css";

const REPO = "josetravev/moveui";
const KEY = "ml-gh-stars";

/**
 * GitHub widget for the top bar: the mark, and the star count once it arrives.
 * The count slot keeps its width from the first paint ("Star" until there is a number), so nothing shifts.
 * One request per session (sessionStorage), and a failed request just leaves "Star".
 */
export function GitHubStars() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem(KEY);
    if (cached !== null) { setStars(Number(cached)); return; }
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${REPO}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (typeof d?.stargazers_count !== "number") return;
        sessionStorage.setItem(KEY, String(d.stargazers_count));
        setStars(d.stargazers_count);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  const count = stars ? new Intl.NumberFormat("en", { notation: "compact" }).format(stars) : null;

  return (
    <a
      className="ml-gh"
      href={`https://github.com/${REPO}`}
      target="_blank"
      rel="noreferrer"
      aria-label={count ? `Move UI on GitHub, ${stars} stars` : "Move UI on GitHub"}
    >
      <svg className="ml-gh__mark" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
        />
      </svg>
      <span className="ml-gh__count" data-ready={count ? "" : undefined} aria-hidden="true">
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path fill="currentColor" d="M8 .8l2.2 4.6 5 .7-3.6 3.5.9 5L8 12.2l-4.5 2.4.9-5L.8 6.1l5-.7z" />
        </svg>
        <span>{count ?? "Star"}</span>
      </span>
    </a>
  );
}
