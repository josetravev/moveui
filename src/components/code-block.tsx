import { CopyButton } from "./copy-button";
import "./code-block.css";

/**
 * A titled block of code or text with a copy button. `tall` caps long files and lets them scroll;
 * `wrap` wraps long lines (for prose, like an agent prompt).
 */
export function CodeBlock({ title, code, copyLabel, tall = false, wrap = false }: { title: string; code: string; copyLabel?: string; tall?: boolean; wrap?: boolean }) {
  return (
    <figure className="ml-code" data-tall={tall ? "" : undefined} data-wrap={wrap ? "" : undefined}>
      <figcaption className="ml-code__bar">
        <span className="ml-code__title">{title}</span>
        <CopyButton text={code} label={copyLabel} />
      </figcaption>
      <pre className="ml-code__pre" tabIndex={tall ? 0 : undefined}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
