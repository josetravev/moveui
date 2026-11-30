import type { HTMLAttributes } from "react";
import "./scoreboard-roll.css";

/**
 * Scoreboard roll: a number that rolls digit by digit, like a stadium board.
 * Each digit is a strip of 0 to 9 that slides to its value; the digits start one after another
 * from the right (--ml-stagger-digit), so a 9 turning into 10 reads like a real board.
 * Columns are keyed from the right, so they keep their place when the number grows.
 * Screen readers get the plain value. No JS: it is just CSS transforms.
 */
type Props = HTMLAttributes<HTMLSpanElement> & {
  value: number;
  format?: (n: number) => string;
};

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function ScoreboardRoll({ value, format = (n) => n.toLocaleString("en-GB"), className, ...props }: Props) {
  const text = format(value);
  const chars = [...text];
  return (
    <span className={["ml-roll", className].filter(Boolean).join(" ")} {...props}>
      <span className="ml-roll__sr">{text}</span>
      <span className="ml-roll__board" aria-hidden="true">
        {chars.map((ch, i) => {
          const fromRight = chars.length - 1 - i;
          const d = Number(ch);
          if (Number.isNaN(d) || ch === " ") {
            return <span key={`s${fromRight}`} className="ml-roll__sep">{ch}</span>;
          }
          return (
            <span key={`d${fromRight}`} className="ml-roll__digit" style={{ ["--d" as string]: d, ["--n" as string]: fromRight }}>
              <span className="ml-roll__strip">
                {DIGITS.map((n) => <span key={n}>{n}</span>)}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
